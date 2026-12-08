import fs from 'fs';
import path from 'path';

export const SITE_URL = 'https://glclaw.ge';
export const HREFLANG_CODES = ['ka', 'en', 'ru', 'tr', 'x-default'] as const;

export interface SitemapUrlEntry {
  path: string;
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

export interface DiscoveredBlogSitemapMeta {
  slug: string;
  publishedDate?: string;
  updatedDate?: string;
  noIndex?: boolean;
}

const KNOWN_PRACTICE_ORDER = [
  '/practice-areas/criminal-defense',
  '/practice-areas/family-law',
  '/practice-areas/real-estate-law',
  '/practice-areas/corporate-law',
];

function formatIsoDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function getFileIsoDate(filePaths: string[], fallbackDate: string): string {
  let latestMs = 0;
  for (const fp of filePaths) {
    try {
      if (fs.existsSync(fp)) {
        const mtimeMs = fs.statSync(fp).mtimeMs;
        if (mtimeMs > latestMs) latestMs = mtimeMs;
      }
    } catch {
      // Ignore transient stat failures and keep fallback
    }
  }
  return latestMs > 0 ? formatIsoDate(new Date(latestMs)) : fallbackDate;
}

function isIsoDateString(value?: string): value is string {
  return Boolean(value && /^\d{4}-\d{2}-\d{2}$/.test(value));
}

export function normalizeCanonicalPath(rawPath: string): string {
  const trimmed = rawPath.trim().split('?')[0].split('#')[0];
  if (!trimmed || trimmed === '/') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const collapsed = withLeading.replace(/\/{2,}/g, '/');
  const withoutHtml = collapsed.endsWith('.html') ? collapsed.slice(0, -5) : collapsed;
  const withoutTrailing = withoutHtml.length > 1 ? withoutHtml.replace(/\/+$/, '') : withoutHtml;
  return withoutTrailing || '/';
}

export function buildCanonicalUrl(routePath: string): string {
  const normalized = normalizeCanonicalPath(routePath);
  const fullUrl = normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
  if (fullUrl.includes('www.')) {
    throw new Error(`Invalid non-canonical host detected in sitemap URL: ${fullUrl}`);
  }
  return fullUrl;
}

function resolveImportToFile(rootDir: string, importSpec: string): string | null {
  let base: string;
  if (importSpec.startsWith('@/')) {
    base = path.resolve(rootDir, importSpec.slice(2));
  } else if (importSpec.startsWith('./') || importSpec.startsWith('../')) {
    base = path.resolve(rootDir, 'src', importSpec);
  } else {
    return null;
  }

  const candidates = [base, `${base}.tsx`, `${base}.ts`, path.join(base, 'index.tsx'), path.join(base, 'index.ts')];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function componentFileHasNoIndex(filePath: string | null): boolean {
  if (!filePath || !fs.existsSync(filePath)) return false;
  const content = fs.readFileSync(filePath, 'utf-8');
  return /<SeoHead\b[^>]*\bnoIndex\b/.test(content);
}

export function discoverStaticAppRoutes(rootDir: string): Array<{ path: string; componentFile: string | null }> {
  const appPath = path.resolve(rootDir, 'src/App.tsx');
  if (!fs.existsSync(appPath)) return [{ path: '/', componentFile: null }];

  const content = fs.readFileSync(appPath, 'utf-8');
  const componentFiles = new Map<string, string>();

  // Match static imports: import Component from '...'
  for (const m of content.matchAll(/import\s+([A-Za-z0-9_]+)\s+from\s+['"]([^'"]+)['"]/g)) {
    const resolved = resolveImportToFile(rootDir, m[2]);
    if (resolved) componentFiles.set(m[1], resolved);
  }

  // Match lazy imports: const Component = lazy(() => import('...'))
  for (const m of content.matchAll(
    /const\s+([A-Za-z0-9_]+)\s*=\s*lazy\(\s*\(\)\s*=>\s*import\(\s*['"]([^'"]+)['"]\s*\)\s*\)/g
  )) {
    const resolved = resolveImportToFile(rootDir, m[2]);
    if (resolved) componentFiles.set(m[1], resolved);
  }

  const discovered: Array<{ path: string; componentFile: string | null }> = [];
  const seenPaths = new Set<string>();

  for (const m of content.matchAll(/<Route\b([^>]*)\/?>/g)) {
    const attrs = m[1];
    const pathMatch = attrs.match(/\bpath\s*=\s*['"]([^'"]+)['"]/);
    if (!pathMatch) continue;

    const rawRoutePath = pathMatch[1].trim();
    // Skip wildcard routes and dynamic parameter routes (handled by blog/post discovery or 404)
    if (!rawRoutePath || rawRoutePath === '*' || rawRoutePath.includes(':')) {
      continue;
    }

    const elementMatch = attrs.match(/\belement\s*=\s*\{([^}]+)\}/);
    const elementExpr = elementMatch ? elementMatch[1] : '';

    // Skip redirect-only and 404 routes
    if (/<(Navigate|Redirect|NotFoundPage)\b/.test(elementExpr)) {
      continue;
    }

    const normalized = normalizeCanonicalPath(rawRoutePath);
    if (normalized === '/404' || normalized === '/not-found') {
      continue;
    }

    const compMatch = elementExpr.match(/<([A-Za-z0-9_]+)/);
    const compFile = compMatch ? (componentFiles.get(compMatch[1]) ?? null) : null;

    if (componentFileHasNoIndex(compFile)) {
      continue;
    }

    if (!seenPaths.has(normalized)) {
      seenPaths.add(normalized);
      discovered.push({ path: normalized, componentFile: compFile });
    }
  }

  return discovered;
}

export function discoverBlogEntries(rootDir: string): DiscoveredBlogSitemapMeta[] {
  const blogsPath = path.resolve(rootDir, 'src/data/blogsData.ts');
  if (!fs.existsSync(blogsPath)) return [];

  const content = fs.readFileSync(blogsPath, 'utf-8');
  const slugMatches = [...content.matchAll(/slug:\s*['"]([^'"]+)['"]/g)];
  const entries: DiscoveredBlogSitemapMeta[] = [];
  const seenSlugs = new Set<string>();

  for (let i = 0; i < slugMatches.length; i++) {
    const start = slugMatches[i].index ?? 0;
    const end = i + 1 < slugMatches.length ? (slugMatches[i + 1].index ?? content.length) : content.length;
    const block = content.slice(start, end);
    const rawSlug = slugMatches[i][1].trim();
    if (!rawSlug || seenSlugs.has(rawSlug)) continue;

    const noIndexMatch = block.match(/noIndex:\s*(true|false)/);
    if (noIndexMatch?.[1] === 'true') continue;

    const publishedMatch = block.match(/publishedDate:\s*['"]([^'"]+)['"]/);
    const updatedMatch = block.match(/(?:updatedDate|modifiedDate):\s*['"]([^'"]+)['"]/);

    seenSlugs.add(rawSlug);
    entries.push({
      slug: rawSlug,
      publishedDate: publishedMatch?.[1],
      updatedDate: updatedMatch?.[1],
      noIndex: false,
    });
  }

  return entries;
}

export function getSitemapEntries(rootDir: string): SitemapUrlEntry[] {
  const today = formatIsoDate(new Date());
  const blogsPath = path.resolve(rootDir, 'src/data/blogsData.ts');
  const blogsFileDate = getFileIsoDate([blogsPath], today);

  const staticRoutes = discoverStaticAppRoutes(rootDir);
  const practiceRoutes: Array<{ path: string; componentFile: string | null }> = [];
  const otherStaticRoutes: Array<{ path: string; componentFile: string | null }> = [];
  let homeRoute: { path: string; componentFile: string | null } | undefined;
  let blogsIndexRoute: { path: string; componentFile: string | null } | undefined;

  for (const r of staticRoutes) {
    if (r.path === '/') {
      homeRoute = r;
    } else if (r.path === '/blogs') {
      blogsIndexRoute = r;
    } else if (r.path.startsWith('/practice-areas/')) {
      practiceRoutes.push(r);
    } else {
      otherStaticRoutes.push(r);
    }
  }

  practiceRoutes.sort((a, b) => {
    const idxA = KNOWN_PRACTICE_ORDER.indexOf(a.path);
    const idxB = KNOWN_PRACTICE_ORDER.indexOf(b.path);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.path.localeCompare(b.path);
  });

  otherStaticRoutes.sort((a, b) => a.path.localeCompare(b.path));

  const orderedStatic = [
    ...(homeRoute ? [homeRoute] : []),
    ...practiceRoutes,
    ...(blogsIndexRoute ? [blogsIndexRoute] : []),
    ...otherStaticRoutes,
  ];

  const entries: SitemapUrlEntry[] = [];
  const seenLocs = new Set<string>();

  for (const r of orderedStatic) {
    const loc = buildCanonicalUrl(r.path);
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);

    const isHome = r.path === '/';
    const isBlogsIndex = r.path === '/blogs';
    const isPractice = r.path.startsWith('/practice-areas/');

    const depFiles = [r.componentFile, ...(isHome || isBlogsIndex ? [blogsPath] : [])].filter(
      (f): f is string => Boolean(f)
    );

    entries.push({
      path: r.path,
      loc,
      lastmod: getFileIsoDate(depFiles, today),
      changefreq: isHome || isBlogsIndex ? 'weekly' : 'monthly',
      priority: isHome ? '1.0' : isPractice ? '0.9' : '0.8',
    });
  }

  const blogEntries = discoverBlogEntries(rootDir);
  for (const blog of blogEntries) {
    const routePath = normalizeCanonicalPath(`/blogs/${blog.slug}`);
    const loc = buildCanonicalUrl(routePath);
    if (seenLocs.has(loc)) continue;
    seenLocs.add(loc);

    const lastmod = isIsoDateString(blog.updatedDate)
      ? blog.updatedDate
      : isIsoDateString(blog.publishedDate)
        ? blog.publishedDate
        : blogsFileDate;

    entries.push({
      path: routePath,
      loc,
      lastmod,
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  return entries;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(rootDir: string): string {
  const entries = getSitemapEntries(rootDir);

  if (entries.length === 0) {
    throw new Error('Sitemap generation produced zero indexable URLs.');
  }

  const urlBlocks = entries
    .map((entry) => {
      const safeLoc = escapeXml(entry.loc);
      const alternates = HREFLANG_CODES.map(
        (lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${safeLoc}" />`
      ).join('\n');

      return `  <url>\n    <loc>${safeLoc}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n${alternates}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlBlocks}\n</urlset>\n`;
}

export interface SyncSitemapOptions {
  writePublic?: boolean;
  writeDist?: boolean;
  syncVercel?: boolean;
}

function syncVercelRewriteExclusions(rootDir: string, entries: SitemapUrlEntry[]) {
  const vercelPath = path.resolve(rootDir, 'vercel.json');
  if (!fs.existsSync(vercelPath)) return;

  try {
    const raw = fs.readFileSync(vercelPath, 'utf-8');
    const parsed = JSON.parse(raw) as {
      rewrites?: Array<{ source?: string; destination?: string }>;
    };
    if (!Array.isArray(parsed.rewrites) || parsed.rewrites.length === 0) return;

    const prerenderedBranches = entries
      .map((e) => e.path)
      .filter((p) => p !== '/')
      .map((p) => p.replace(/^\//, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$');

    const expectedSource = `/((?!assets/|api/|${prerenderedBranches.join('|')}|.*\\..*).*)`;
    const spaRewrite = parsed.rewrites.find((r) => r.destination === '/index' || r.destination === '/index.html');
    if (spaRewrite && spaRewrite.source !== expectedSource) {
      spaRewrite.source = expectedSource;
      fs.writeFileSync(vercelPath, JSON.stringify(parsed, null, 2) + '\n', 'utf-8');
    }
  } catch {
    // Keep existing vercel.json untouched if malformed
  }
}

export function syncSitemaps(rootDir: string, options: SyncSitemapOptions = {}): {
  xml: string;
  entries: SitemapUrlEntry[];
  writtenFiles: string[];
} {
  const { writePublic = true, writeDist = true, syncVercel = true } = options;
  const entries = getSitemapEntries(rootDir);
  const xml = buildSitemapXml(rootDir);
  const writtenFiles: string[] = [];

  if (syncVercel) {
    syncVercelRewriteExclusions(rootDir, entries);
  }

  if (writePublic) {
    const publicDir = path.resolve(rootDir, 'public');
    fs.mkdirSync(publicDir, { recursive: true });
    const publicSitemap = path.join(publicDir, 'sitemap.xml');
    const existing = fs.existsSync(publicSitemap) ? fs.readFileSync(publicSitemap, 'utf-8') : null;
    if (existing !== xml) {
      fs.writeFileSync(publicSitemap, xml, 'utf-8');
    }
    writtenFiles.push(publicSitemap);
  }

  if (writeDist) {
    const distDir = path.resolve(rootDir, 'dist');
    if (fs.existsSync(distDir)) {
      const distSitemap = path.join(distDir, 'sitemap.xml');
      fs.writeFileSync(distSitemap, xml, 'utf-8');
      writtenFiles.push(distSitemap);
    }
  }

  return { xml, entries, writtenFiles };
}
