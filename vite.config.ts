import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig, type Plugin } from 'vite';

const SITE_URL = 'https://glclaw.ge';

function serveTempMediaPlugin(): Plugin {
  return {
    name: 'serve-tempmedia',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url && req.url.startsWith('/.tempmediaStorage/')) {
          const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
          const fileName = path.basename(cleanUrl);
          const candidatePaths = [
            path.resolve(import.meta.dirname, 'public/.tempmediaStorage', fileName),
            path.resolve(import.meta.dirname, '.tempmediaStorage', fileName),
            path.resolve(import.meta.dirname, 'public', fileName),
          ];
          for (const filePath of candidatePaths) {
            if (fs.existsSync(filePath)) {
              const ext = path.extname(filePath).toLowerCase();
              const contentType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
              res.setHeader('Content-Type', contentType);
              return fs.createReadStream(filePath).pipe(res);
            }
          }
        }
        next();
      });
    },
  };
}

interface ParsedBlogFaq {
  question: string;
  answer: string;
}

interface ParsedBlogSection {
  heading: string;
  statuteRef?: string;
  body: string[];
  listItems: string[];
  bodyAfterList: string[];
}

interface ParsedBlogMeta {
  slug: string;
  category: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  image: string;
  alt?: string;
  publishedDate?: string;
  schemaType: 'BlogPosting' | 'NewsArticle';
  intro: string;
  sections: ParsedBlogSection[];
  faqTitle?: string;
  faqs: ParsedBlogFaq[];
  closingTitle?: string;
  closingNote?: string;
  statutorySummary?: string;
}

function stripMarkdownPlain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)(?:[^()\s]+|\([^()\s]*\))+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractDelimitedBlock(source: string, openIndex: number, openChar: string, closeChar: string): string {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let escaped = false;

  for (let i = openIndex; i < source.length; i++) {
    const ch = source[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (!inDouble && ch === "'") {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle && ch === '"') {
      inDouble = !inDouble;
      continue;
    }
    if (inSingle || inDouble) continue;

    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) {
        return source.slice(openIndex + 1, i);
      }
    }
  }
  return '';
}

function extractBracketBlock(source: string, openBracketIndex: number): string {
  return extractDelimitedBlock(source, openBracketIndex, '[', ']');
}

function extractObjectBlock(source: string, openBraceIndex: number): string {
  return extractDelimitedBlock(source, openBraceIndex, '{', '}');
}

function splitTopLevelObjects(arrayBody: string): string[] {
  const objects: string[] = [];
  let inSingle = false;
  let inDouble = false;
  let escaped = false;
  let depth = 0;
  let start = -1;

  for (let i = 0; i < arrayBody.length; i++) {
    const ch = arrayBody[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (!inDouble && ch === "'") {
      inSingle = !inSingle;
      continue;
    }
    if (!inSingle && ch === '"') {
      inDouble = !inDouble;
      continue;
    }
    if (inSingle || inDouble) continue;

    if (ch === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && start !== -1) {
        objects.push(arrayBody.slice(start + 1, i));
        start = -1;
      }
    }
  }

  return objects;
}

function decodeJsStringLiteral(raw: string): string {
  return raw
    .replace(/\\n/g, '\n')
    .replace(/\\(['"\\])/g, '$1');
}

function extractStringField(block: string, fieldName: string): string | undefined {
  const regex = new RegExp(`${fieldName}:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`);
  const match = block.match(regex);
  return match ? decodeJsStringLiteral(match[2]) : undefined;
}

function extractStringArray(block: string, fieldName: string): string[] {
  const regex = new RegExp(`${fieldName}:\\s*\\[`);
  const match = block.match(regex);
  if (!match || match.index === undefined) return [];
  const openIdx = match.index + match[0].length - 1;
  const arrContent = extractBracketBlock(block, openIdx);
  const items: string[] = [];
  const strRegex = /(['"])((?:\\.|(?!\1).)*)\1/g;
  for (const m of arrContent.matchAll(strRegex)) {
    items.push(decodeJsStringLiteral(m[2]));
  }
  return items;
}

function parseBlogsFromSource(rootDir: string): ParsedBlogMeta[] {
  const blogsPath = path.resolve(rootDir, 'src/data/blogsData.ts');
  if (!fs.existsSync(blogsPath)) return [];

  const content = fs.readFileSync(blogsPath, 'utf-8');
  const results: ParsedBlogMeta[] = [];

  const slugRegex = /slug:\s*['"]([^'"]+)['"]/g;
  const matches = [...content.matchAll(slugRegex)];

  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].index ?? 0;
    const end = i + 1 < matches.length ? (matches[i + 1].index ?? content.length) : content.length;
    const block = content.slice(start, end);
    const slug = matches[i][1];

    const categoryMatch = block.match(/category:\s*['"]([^'"]+)['"]/);
    const publishedDateMatch = block.match(/publishedDate:\s*['"]([^'"]+)['"]/);
    const schemaTypeMatch = block.match(/schemaType:\s*['"](BlogPosting|NewsArticle)['"]/);
    const geoTitleMatch = block.match(/title:\s*\{[\s\S]*?GEO:\s*(['"])((?:\\.|(?!\1).)*)\1/);
    const geoSeoTitleMatch = block.match(/seoTitle:\s*\{[\s\S]*?GEO:\s*(['"])((?:\\.|(?!\1).)*)\1/);
    const geoExcerptMatch = block.match(/excerpt:\s*\{[\s\S]*?GEO:\s*(['"])((?:\\.|(?!\1).)*)\1/);
    const ogImageMatch = block.match(/ogImage:\s*['"]([^'"]+)['"]/);
    const imageMatch = ogImageMatch || block.match(/image:\s*['"]([^'"]+)['"]/);
    const altMatch = extractStringField(block, 'alt');

    let geoBlock = '';
    const contentGeoMatch = block.match(/content:\s*\{[\s\S]*?GEO:\s*\{/);
    if (contentGeoMatch && contentGeoMatch.index !== undefined) {
      const geoOpenIdx = contentGeoMatch.index + contentGeoMatch[0].length - 1;
      geoBlock = extractObjectBlock(block, geoOpenIdx);
    }

    const intro = (geoBlock && extractStringField(geoBlock, 'intro')) || '';

    const sections: ParsedBlogSection[] = [];
    const sectionsMatch = geoBlock.match(/sections:\s*\[/);
    if (sectionsMatch && sectionsMatch.index !== undefined) {
      const secOpenIdx = sectionsMatch.index + sectionsMatch[0].length - 1;
      const sectionsArrayBody = extractBracketBlock(geoBlock, secOpenIdx);
      for (const secObj of splitTopLevelObjects(sectionsArrayBody)) {
        const heading = extractStringField(secObj, 'heading') || '';
        const statuteRef = extractStringField(secObj, 'statuteRef');
        const body = extractStringArray(secObj, 'body');
        const listItems = extractStringArray(secObj, 'listItems');
        const bodyAfterList = extractStringArray(secObj, 'bodyAfterList');
        if (heading || body.length > 0) {
          sections.push({ heading, statuteRef, body, listItems, bodyAfterList });
        }
      }
    }

    let faqTitle: string | undefined;
    const faqs: ParsedBlogFaq[] = [];
    const faqMatch = geoBlock.match(/faq:\s*\{/);
    if (faqMatch && faqMatch.index !== undefined) {
      const faqOpenIdx = faqMatch.index + faqMatch[0].length - 1;
      const faqObjBlock = extractObjectBlock(geoBlock, faqOpenIdx);
      faqTitle = extractStringField(faqObjBlock, 'title');
      const itemsMatch = faqObjBlock.match(/items:\s*\[/);
      if (itemsMatch && itemsMatch.index !== undefined) {
        const itemsOpenIdx = itemsMatch.index + itemsMatch[0].length - 1;
        const faqItemsBlock = extractBracketBlock(faqObjBlock, itemsOpenIdx);
        for (const faqObj of splitTopLevelObjects(faqItemsBlock)) {
          const rawQ = extractStringField(faqObj, 'question');
          const rawAns = extractStringArray(faqObj, 'answer');
          if (rawQ && rawAns.length > 0) {
            faqs.push({
              question: stripMarkdownPlain(rawQ),
              answer: rawAns.map((a) => stripMarkdownPlain(a)).join(' '),
            });
          }
        }
      }
    }

    const closingTitle = geoBlock ? extractStringField(geoBlock, 'closingTitle') : undefined;
    const closingNote = geoBlock ? extractStringField(geoBlock, 'closingNote') : undefined;
    const statutorySummary = geoBlock ? extractStringField(geoBlock, 'statutorySummary') : undefined;

    results.push({
      slug,
      category: categoryMatch?.[1] || 'სამართალი',
      title: geoTitleMatch ? decodeJsStringLiteral(geoTitleMatch[2]) : 'GLC Law Company - სამართლებრივი პუბლიკაცია',
      seoTitle: geoSeoTitleMatch ? decodeJsStringLiteral(geoSeoTitleMatch[2]) : undefined,
      excerpt: geoExcerptMatch
        ? decodeJsStringLiteral(geoExcerptMatch[2])
        : 'პრაქტიკული სამართლებრივი ანალიზი და საკანონმდებლო განმარტებები GLC Law Company-ისგან.',
      image: imageMatch?.[1] || '/GM7.webp',
      alt: altMatch,
      publishedDate: publishedDateMatch?.[1],
      schemaType: (schemaTypeMatch?.[1] as 'BlogPosting' | 'NewsArticle' | undefined) || 'BlogPosting',
      intro,
      sections,
      faqTitle,
      faqs,
      closingTitle,
      closingNote,
      statutorySummary,
    });
  }

  return results;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHreflangTags(fullUrl: string): string {
  return [
    `<link rel="alternate" hreflang="ka" href="${fullUrl}" />`,
    `<link rel="alternate" hreflang="en" href="${fullUrl}" />`,
    `<link rel="alternate" hreflang="ru" href="${fullUrl}" />`,
    `<link rel="alternate" hreflang="tr" href="${fullUrl}" />`,
    `<link rel="alternate" hreflang="x-default" href="${fullUrl}" />`,
  ].join('\n    ');
}

function dynamicSitemapPlugin(): Plugin {
  return {
    name: 'dynamic-sitemap',
    writeBundle() {
      const today = new Date().toISOString().split('T')[0];
      const baseRoutes = [
        { path: '/', changefreq: 'weekly', priority: '1.0' },
        { path: '/practice-areas/criminal-defense', changefreq: 'monthly', priority: '0.9' },
        { path: '/practice-areas/family-law', changefreq: 'monthly', priority: '0.9' },
        { path: '/practice-areas/real-estate-law', changefreq: 'monthly', priority: '0.9' },
        { path: '/practice-areas/corporate-law', changefreq: 'monthly', priority: '0.9' },
        { path: '/blogs', changefreq: 'weekly', priority: '0.8' },
      ];

      const blogs = parseBlogsFromSource(import.meta.dirname);
      const urls = [
        ...baseRoutes,
        ...blogs.map((b) => ({
          path: `/blogs/${b.slug}`,
          changefreq: 'monthly',
          priority: '0.7',
        })),
      ];

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls
        .map((u) => {
          const fullUrl = `${SITE_URL}${u.path}`;
          const alternates = ['ka', 'en', 'ru', 'tr', 'x-default']
            .map((lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${fullUrl}" />`)
            .join('\n');
          return `  <url>\n    <loc>${fullUrl}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n${alternates}\n  </url>`;
        })
        .join('\n')}\n</urlset>\n`;

      const distDir = path.resolve(import.meta.dirname, 'dist');
      if (fs.existsSync(distDir)) {
        fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
      }
    },
  };
}

interface StaticRouteSpec {
  outFile: string;
  canonicalPath: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  ogImage: string;
  preloadImage?: string;
  noIndex?: boolean;
  schema?: Array<Record<string, unknown>>;
  ssrHtml: string;
}

const PUBLIC_WEBP_ASSET_MAP: Record<string, string> = {
  '/HERO_GUBE.jpeg': '/HERO_GUBE.webp',
  '/CRIM.jpg': '/CRIM.webp',
  '/F.jpg': '/F.webp',
  '/criminalhero.png': '/criminalhero.webp',
  '/family.png': '/family.webp',
  '/realestate0.png': '/realestate0.webp',
  '/corporate.png': '/corporate.webp',
  '/GUBE1.jpeg': '/GUBE1.webp',
};

function resolvePublicWebpPath(imgPath: string): string {
  const normalized = imgPath.startsWith('/.tempmediaStorage/')
    ? `/${path.basename(imgPath)}`
    : imgPath;
  return PUBLIC_WEBP_ASSET_MAP[normalized] || normalized;
}

function buildStaticNavbarShell(activeRoute: 'home' | 'practice' | 'blogs'): string {
  const isHome = activeRoute === 'home';
  const isPractice = activeRoute === 'practice';
  const isBlogs = activeRoute === 'blogs';

  return `<header data-global-navbar="true" class="fixed top-0 left-0 right-0 w-full z-[80] backdrop-blur-xl bg-[#030508]/85 border-b border-[#D3AF37]/20 shadow-[0_10px_35px_rgba(0,0,0,0.85),0_1px_15px_rgba(211,175,55,0.08)] py-3 sm:py-4" style="position:fixed;top:0;left:0;right:0;z-index:80;background-color:rgba(3,5,8,0.88);border-bottom:1px solid rgba(211,175,55,0.2)">
    <div class="w-full max-w-[1440px] mx-auto px-3 sm:px-6 md:px-8 lg:px-10 flex items-center justify-between gap-2 sm:gap-4">
      <a href="/" class="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 xl:flex-initial select-none group" aria-label="GLC Law Company Home">
        <div class="w-9 h-9 sm:w-10 sm:h-10 relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#1C1C1E] to-[#0B0B0C] border border-[#D3AF37]/50 shadow-[0_0_15px_rgba(211,175,55,0.15)] shrink-0">
          <svg viewBox="0 0 24 24" fill="none" class="w-5 h-5 sm:w-6 sm:h-6 text-[#D3AF37]" stroke="currentColor" aria-hidden="true">
            <path d="M12 3v17M5 7h14M5 7l-2.5 5.5a2.5 2.5 0 0 0 5 0L5 7Zm14 0l-2.5 5.5a2.5 2.5 0 0 0 5 0L19 7ZM8 20h8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="flex flex-col min-w-0 flex-1">
          <span class="font-antonio font-bold text-sm sm:text-lg lg:text-xl tracking-wider uppercase text-white leading-none truncate">GLC LAW COMPANY</span>
          <span class="text-[9.5px] sm:text-[11px] text-[#D3AF37]/80 tracking-wider sm:tracking-widest uppercase font-inter-tight font-medium mt-0.5 truncate">ადვოკატი გიორგი გუბელაძე</span>
        </div>
      </a>
      <nav aria-label="Primary Navigation" class="hidden xl:flex items-center gap-3 2xl:gap-5 shrink-0 whitespace-nowrap">
        <a href="/" class="text-xs 2xl:text-sm font-medium tracking-wide py-1.5 px-1 relative ${isHome ? 'text-[#D3AF37] font-semibold' : 'text-gray-300 hover:text-white'}">
          <span>მთავარი</span>
          ${isHome ? '<span class="absolute bottom-0 left-1 right-1 h-[2px] bg-[#D3AF37] rounded-full shadow-[0_0_8px_#D3AF37]"></span>' : ''}
        </a>
        <a href="/#metrics" class="text-xs 2xl:text-sm font-medium tracking-wide text-gray-300 hover:text-white py-1.5 px-1">ჩვენ შესახებ</a>
        <a href="/#services" class="text-xs 2xl:text-sm font-medium tracking-wide py-1.5 px-1 inline-flex items-center gap-1 ${isPractice ? 'text-[#D3AF37] font-semibold' : 'text-gray-300 hover:text-white'}">
          <span>სამართლის სფეროები</span>
          <svg viewBox="0 0 24 24" fill="none" class="w-3.5 h-3.5 opacity-75" stroke="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
        <a href="/#team" class="text-xs 2xl:text-sm font-medium tracking-wide text-gray-300 hover:text-white py-1.5 px-1">ჩვენი გუნდი</a>
        <a href="/blogs" class="text-xs 2xl:text-sm font-medium tracking-wide py-1.5 px-1 relative ${isBlogs ? 'text-[#D3AF37] font-semibold' : 'text-gray-300 hover:text-white'}">
          <span>ბლოგები &amp; სიახლეები</span>
          ${isBlogs ? '<span class="absolute bottom-0 left-1 right-1 h-[2px] bg-[#D3AF37] rounded-full shadow-[0_0_8px_#D3AF37]"></span>' : ''}
        </a>
      </nav>
      <div class="flex items-center gap-2 sm:gap-3 shrink-0">
        <span class="px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#D3AF37]/45 bg-[#121214]/90 text-[#D3AF37] text-xs font-bold inline-flex items-center gap-1.5 sm:gap-2 shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
          <svg viewBox="0 0 24 24" fill="none" class="w-3.5 h-3.5 text-[#D3AF37] shrink-0" stroke="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke-width="2"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" stroke-width="2"/></svg>
          <span class="tracking-wider">GEO</span>
          <svg viewBox="0 0 24 24" fill="none" class="w-3.5 h-3.5 text-[#D3AF37] shrink-0" stroke="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <a href="/#contact" class="saas-btn-gold hidden md:inline-flex items-center gap-2 py-2 px-3 lg:px-4 rounded-xl text-xs lg:text-sm font-semibold tracking-wide text-black shadow-md whitespace-nowrap shrink-0">
          <svg viewBox="0 0 24 24" fill="none" class="w-3.5 h-3.5 lg:w-4 lg:h-4 text-black shrink-0" stroke="currentColor" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" stroke-width="2"/><path d="M16 2v4M8 2v4M3 10h18" stroke-width="2" stroke-linecap="round"/></svg>
          <span>კონსულტაციის დაჯავშნა</span>
        </a>
        <a href="/#services" aria-label="Open Navigation Menu" class="w-11 h-11 min-w-[44px] min-h-[44px] p-2 rounded-xl border border-[#D3AF37]/35 bg-[#141416]/95 text-white inline-flex items-center justify-center shrink-0">
          <svg viewBox="0 0 24 24" fill="none" class="w-5 h-5 text-[#D3AF37]" stroke="currentColor" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke-width="2" stroke-linecap="round"/></svg>
        </a>
      </div>
    </div>
  </header>`;
}

function buildStaticFooterLinksShell(blogs: ParsedBlogMeta[]): string {
  const practiceItems = [
    { href: '/practice-areas/criminal-defense', label: 'სისხლის სამართალი და დაცვა' },
    { href: '/practice-areas/family-law', label: 'საოჯახო და მემკვიდრეობითი სამართალი' },
    { href: '/practice-areas/real-estate-law', label: 'უძრავი ქონება და სახელშეკრულებო სამართალი' },
    { href: '/practice-areas/corporate-law', label: 'ბიზნესი და კორპორაციული სამართალი' },
  ];

  return `<footer class="relative w-full bg-[#080909] text-[#FAFAFB] pt-12 pb-8 overflow-hidden border-t border-white/[0.06]" style="background-color:#080909;color:#FAFAFB">
    <div class="relative z-10 w-full max-w-full px-6 md:px-12 lg:px-[90px]">
      <div class="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
        <nav aria-label="Footer Navigation" class="flex flex-wrap items-center justify-center gap-6 sm:gap-9">
          <a href="/" class="text-sm sm:text-base text-gray-400 hover:text-white font-medium">მთავარი</a>
          <a href="/#metrics" class="text-sm sm:text-base text-gray-400 hover:text-white font-medium">ჩვენ შესახებ</a>
          <a href="/#services" class="text-sm sm:text-base text-gray-400 hover:text-white font-medium">სამართლის სფეროები</a>
          <a href="/#team" class="text-sm sm:text-base text-gray-400 hover:text-white font-medium">ჩვენი გუნდი</a>
          <a href="/blogs" class="text-sm sm:text-base text-gray-400 hover:text-white font-medium">ბლოგები &amp; სიახლეები</a>
        </nav>
      </div>
      <div class="py-8 sm:py-10 border-b border-white/[0.08] grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-widest text-[#D3AF37] mb-3">სამართლის სფეროები</h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
            ${practiceItems
              .map(
                (item) =>
                  `<li><a href="${item.href}" class="text-xs sm:text-sm text-gray-300 hover:text-[#D3AF37] inline-flex items-center min-h-[36px]">${item.label}</a></li>`
              )
              .join('')}
          </ul>
        </div>
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-widest text-[#D3AF37] mb-3">სამართლებრივი პუბლიკაციები</h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
            ${blogs
              .map(
                (b) =>
                  `<li><a href="/blogs/${b.slug}" class="text-xs sm:text-sm text-gray-300 hover:text-[#D3AF37] inline-flex items-center min-h-[36px] leading-snug">${escapeHtmlAttr(b.title)}</a></li>`
              )
              .join('')}
          </ul>
        </div>
      </div>
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm">
          <span class="font-antonio text-[#D3AF37] font-bold tracking-wider uppercase text-sm sm:text-base">GLC Law Company</span>
          <span class="text-gray-500">-</span>
          <span class="text-gray-400 font-normal">თქვენი სანდო იურიდიული პარტნიორი საქართველოში</span>
        </div>
        <p class="text-xs sm:text-sm text-gray-500 font-normal">© 2026 GLC Law Company. ყველა უფლება დაცულია.</p>
      </div>
    </div>
  </footer>`;
}

function renderRichInlineHtml(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const withLinks = escaped.replace(
    /\[([^\]]+)\]\(((?:https?:\/\/|\/)(?:[^()\s]+|\([^()\s]*\))+)\)/g,
    (_m, label: string, url: string) => {
      const safeHref = escapeHtmlAttr(url);
      if (url.startsWith('/')) {
        return `<a href="${safeHref}" class="text-[#D3AF37] underline decoration-[#D3AF37]/50 underline-offset-4 hover:text-[#FEF5CD] transition-colors">${label}</a>`;
      }
      return `<a href="${safeHref}" target="_blank" rel="noopener noreferrer" class="text-[#D3AF37] underline decoration-[#D3AF37]/50 underline-offset-4 hover:text-[#FEF5CD] transition-colors">${label}</a>`;
    }
  );

  return withLinks.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="text-white font-semibold">$1</strong>'
  );
}

function buildHomepageVisualShell(blogs: ParsedBlogMeta[]): string {
  const practiceAreas = [
    {
      href: '/practice-areas/criminal-defense',
      num: '01.',
      title: 'სისხლისსამართლებრივი დაცვა და წარმომადგენლობა',
      desc: 'კვალიფიციური დაცვა გამოძიებასა და სასამართლოში, მტკიცებულებათა ანალიზი და პატიმრობაში მყოფ პირთა მხარდაჭერა.',
    },
    {
      href: '/practice-areas/family-law',
      num: '02.',
      title: 'საოჯახო და მემკვიდრეობითი სამართალი',
      desc: 'განქორწინება, ქონების გაყოფა, არასრულწლოვნის უფლებები, ანდერძი და მემკვიდრეობითი დავები.',
    },
    {
      href: '/practice-areas/real-estate-law',
      num: '03.',
      title: 'უძრავი ქონება და სახელშეკრულებო სამართალი',
      desc: 'ქონებრივი გარიგებები, სრული იურიდიული აუდიტი (Due Diligence), რეგისტრაცია და საკუთრების დაცვა.',
    },
    {
      href: '/practice-areas/corporate-law',
      num: '04.',
      title: 'ბიზნესი & კორპორაციული სამართალი',
      desc: 'კომპანიების რეგისტრაცია, კორპორაციული მართვა, M&A გარიგებები და პარტნიორთა შორის დავების მოგვარება.',
    },
  ];

  return `${buildStaticNavbarShell('home')}
  <main class="min-h-screen bg-[#0B0B0D] text-[#FAFAFB] overflow-x-clip" style="min-height:100vh;background-color:#0B0B0D;color:#FAFAFB">
    <header class="relative w-full min-h-screen bg-[#0C0D0D] text-[#FAFAFB] flex flex-col justify-between overflow-hidden select-none pb-6 sm:pb-8 lg:pb-12" style="position:relative;min-height:100vh;background-color:#0C0D0D">
      <div class="absolute inset-0 z-0" style="position:absolute;inset:0;z-index:0">
        <img src="/HERO_GUBE.webp" alt="Giorgi Gubeladze - Senior Business Lawyer" fetchpriority="high" decoding="async" class="object-cover object-top lg:object-[center_20%] brightness-[0.88] contrast-[1.05]" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0C0D0D] via-transparent to-[#0C0D0D]/60 opacity-90" style="position:absolute;inset:0;background:linear-gradient(to top,#0C0D0D,transparent,rgba(12,13,13,0.6))"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-[#0C0D0D]/90 via-[#0C0D0D]/50 to-transparent opacity-95 lg:opacity-85" style="position:absolute;inset:0;background:linear-gradient(to right,rgba(12,13,13,0.9),rgba(12,13,13,0.5),transparent)"></div>
      </div>
      <div class="relative z-10 w-full max-w-full min-h-screen flex flex-col justify-between px-6 md:px-12 lg:px-[90px] box-border" style="position:relative;z-index:10;padding-top:8px;padding-bottom:16px">
        <div class="w-full mt-16 sm:mt-20 md:mt-22 lg:mt-24 mb-auto pt-2 pb-6 md:pb-8 lg:pb-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-12">
          <div class="flex flex-col items-start gap-5 sm:gap-6 md:gap-7 max-w-full lg:max-w-[620px]">
            <h1 class="font-inter-tight font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[44px] xl:text-[50px] leading-[1.22] pb-1 tracking-tight text-[#FFFEFE]">სანდო იურიდიული პარტნიორი</h1>
            <div class="flex flex-row items-start gap-3.5 sm:gap-4 max-w-[560px]">
              <div class="w-5 h-5 sm:w-6 sm:h-6 shrink-0 mt-0.5 relative flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" class="w-full h-full text-[#D3AF37]" aria-hidden="true">
                  <rect x="3" y="2" width="18" height="3" rx="0.5" fill="#D3AF37" />
                  <rect x="4" y="6" width="16" height="2" rx="0.5" fill="#D3AF37" />
                  <path d="M6 9V18M10 9V18M14 9V18M18 9V18" stroke="#D3AF37" stroke-width="2" stroke-linecap="round" />
                  <rect x="4" y="19" width="16" height="3" rx="0.5" fill="#D3AF37" />
                </svg>
              </div>
              <p class="font-inter-tight font-normal text-xs sm:text-sm lg:text-[15px] leading-[1.6] text-[#FFFEFE]/85">მრავალწლიანი სასამართლო პრაქტიკითა და სტრატეგიული კონსულტაციით, ჩვენი საქმიანობა ეფუძნება ნდობას, გამჭვირვალობასა და შედეგს.</p>
            </div>
            <div class="w-full sm:w-auto pt-2 pb-1 relative z-20">
              <a href="/#contact" class="saas-btn-dark inline-flex items-center py-2.5 px-4 sm:py-3 sm:px-6 gap-3 rounded-xl sm:rounded-2xl group select-none overflow-hidden">
                <div class="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 sm:w-5 sm:h-5 text-[#030405]" stroke="currentColor" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
                <span class="font-antonio font-bold text-base sm:text-xl md:text-2xl leading-tight tracking-[-0.02em] text-[#D3AF37] whitespace-nowrap">კონსულტაციის დაჯავშნა</span>
              </a>
            </div>
          </div>
          <div class="hidden sm:flex w-[224px] min-h-[230px] p-5 bg-[#0C0D0D]/75 backdrop-blur-md border border-[#D3AF37]/80 rounded-[8px] flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <div class="flex flex-col items-center text-center gap-2">
              <div class="w-12 h-12 rounded-full bg-[#D3AF37]/10 flex items-center justify-center border border-[#D3AF37]/30 text-[#D3AF37]">
                <svg viewBox="0 0 48 48" fill="none" class="w-8 h-8" aria-hidden="true">
                  <path d="M24 10V34M16 16H32M16 16L11 26H21L16 16ZM32 16L27 26H37L32 16Z" stroke="#D3AF37" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M12 38C8 34 8 26 12 20M36 38C40 34 40 26 36 20" stroke="#D3AF37" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 2" />
                </svg>
              </div>
              <span class="font-antonio font-bold text-[16px] sm:text-[18px] tracking-wider text-[#D3AF37] uppercase leading-snug">ადვოკატთა ასოციაციის წევრი</span>
            </div>
            <div class="w-full h-[1px] bg-[#D3AF37]/20 my-2"></div>
            <ul class="space-y-2 py-1 text-[#FFFEFE]/80 font-inter-tight font-medium flex flex-col justify-between">
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#D3AF37] shrink-0"></span><span class="text-[14px] sm:text-[15px] leading-snug whitespace-nowrap">პროფესიონალიზმი</span></li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#D3AF37] shrink-0"></span><span class="text-[14px] sm:text-[15px] leading-snug whitespace-nowrap">გამოცდილება</span></li>
              <li class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-[#D3AF37] shrink-0"></span><span class="text-[14px] sm:text-[15px] leading-snug whitespace-nowrap">შედეგი</span></li>
            </ul>
          </div>
        </div>
        <div class="w-full flex items-center justify-center pb-2 sm:pb-4">
          <span class="font-antonio font-bold tracking-tighter text-[#D3AF37] uppercase leading-none block select-none whitespace-nowrap text-center text-[36px] sm:text-[64px] md:text-[84px] lg:text-[104px]">GLC Law Company</span>
        </div>
      </div>
    </header>
    <section id="services" class="w-full bg-[#0C0C0D] text-[#FBFBFB] py-16 px-6 md:px-12 lg:px-[90px] border-t border-white/[0.08]">
      <div class="max-w-[1440px] mx-auto">
        <h2 class="font-antonio font-bold text-2xl sm:text-3xl uppercase text-white mb-6">სამართლის სფეროები</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${practiceAreas
            .map(
              (p) => `<div class="p-6 rounded-2xl bg-[#121315] border border-white/[0.08]">
                <span class="text-xs font-bold text-[#D3AF37]">${p.num}</span>
                <h3 class="mt-2 font-antonio font-bold text-xl text-white"><a href="${p.href}" class="hover:text-[#D3AF37]">${escapeHtmlAttr(p.title)}</a></h3>
                <p class="mt-2 text-sm text-white/70 leading-relaxed">${escapeHtmlAttr(p.desc)}</p>
                <a href="${p.href}" class="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#D3AF37]">სრულად →</a>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>
    <section id="blogs" class="w-full bg-[#0A0A0B] text-[#FBFBFB] py-16 px-6 md:px-12 lg:px-[90px] border-t border-white/[0.08]">
      <div class="max-w-[1440px] mx-auto">
        <div class="flex items-center justify-between gap-4 mb-6">
          <h2 class="font-antonio font-bold text-2xl sm:text-3xl uppercase text-white">ბლოგი &amp; პუბლიკაციები</h2>
          <a href="/blogs" class="text-sm font-medium text-[#D3AF37] hover:underline">ყველა პუბლიკაციის ნახვა</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          ${blogs
            .map(
              (b) => `<article class="p-5 rounded-2xl bg-[#121315] border border-white/[0.08] flex flex-col justify-between">
                <div>
                  <span class="text-[11px] font-semibold uppercase tracking-wider text-[#D3AF37]">${escapeHtmlAttr(b.category)}</span>
                  <h3 class="mt-2 font-inter-tight font-semibold text-base text-white leading-snug"><a href="/blogs/${b.slug}" class="hover:text-[#D3AF37]">${escapeHtmlAttr(b.title)}</a></h3>
                  <p class="mt-2 text-xs text-white/65 leading-relaxed">${escapeHtmlAttr(b.excerpt)}</p>
                </div>
                <a href="/blogs/${b.slug}" class="mt-4 inline-flex items-center text-xs font-semibold text-[#D3AF37]">სტატიის წაკითხვა →</a>
              </article>`
            )
            .join('')}
        </div>
      </div>
    </section>
  </main>
  ${buildStaticFooterLinksShell(blogs)}`;
}

interface StaticPracticeShellConfig {
  badge: string;
  headline: string;
  subLine1: string;
  subLine2: string;
  ctaLabel: string;
  heroImageWebp: string;
  heroAlt: string;
  headlineGradientClass: string;
  pillarsHeading: string;
  pillarsSub: string;
  pillars: Array<{ number: string; title: string; description: string; feature: string }>;
  protocolHeading: string;
  protocolSub: string;
  protocolSteps: Array<{ number: string; title: string; description: string }>;
  relatedTitle: string;
  relatedSubtitle: string;
  relatedLinks: Array<{ href: string; tag: string; label: string }>;
  blogs: ParsedBlogMeta[];
}

function buildPracticeAreaVisualShell(cfg: StaticPracticeShellConfig): string {
  return `${buildStaticNavbarShell('practice')}
  <main class="min-h-screen bg-[#030508] text-[#F2ECEC]" style="min-height:100vh;background-color:#030508;color:#F2ECEC">
    <header class="relative w-full min-h-[90vh] lg:min-h-screen bg-[#030508] border-b border-[#D3AF37]/15 overflow-hidden flex flex-col justify-center items-center pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-24 lg:pb-28 px-4 sm:px-8 lg:px-12" style="position:relative;min-height:90vh;background-color:#030508">
      <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden" style="position:absolute;inset:0;z-index:0">
        <img src="${cfg.heroImageWebp}" alt="${escapeHtmlAttr(cfg.heroAlt)}" fetchpriority="high" decoding="async" class="object-cover object-center filter brightness-[0.96] contrast-[1.08]" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />
        <div class="absolute inset-0 pointer-events-none" style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(3, 5, 8, 0.42) 0%, rgba(3, 5, 8, 0.35) 40%, rgba(3, 5, 8, 0.65) 100%)"></div>
      </div>
      <div class="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center">
        <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#121214]/85 border border-[#D3AF37]/40 shadow-[0_4px_20px_rgba(211,175,55,0.12)] mb-6 sm:mb-8">
          <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#D3AF37]" stroke="currentColor" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" stroke-width="2"/><path d="m9 12 2 2 4-4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span class="text-xs sm:text-sm font-geist font-semibold uppercase tracking-[0.2em] text-[#FEF5CD]">${escapeHtmlAttr(cfg.badge)}</span>
        </div>
        <h1 class="font-big-shoulders font-[900] uppercase text-[38px] sm:text-[56px] md:text-[70px] lg:text-[82px] leading-[1.02] tracking-tight mb-6 sm:mb-8 text-center max-w-4xl">
          <span class="${cfg.headlineGradientClass} block drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">${escapeHtmlAttr(cfg.headline)}</span>
        </h1>
        <div class="w-full max-w-3xl flex flex-col items-center gap-3.5 sm:gap-4 mb-10 sm:mb-12 px-2">
          <p class="font-geist text-base sm:text-lg md:text-xl font-medium text-[#FAF8F5] leading-relaxed text-center tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">${escapeHtmlAttr(cfg.subLine1)}</p>
          <p class="font-geist text-sm sm:text-base text-gray-200/95 leading-relaxed text-center max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">${escapeHtmlAttr(cfg.subLine2)}</p>
        </div>
        <a href="/#contact" class="saas-btn-gold inline-flex items-center justify-center pl-6 pr-4 py-3.5 gap-3 text-[#00070B] rounded-xl font-big-shoulders font-[900] text-lg sm:text-xl uppercase tracking-wider">
          <span>${escapeHtmlAttr(cfg.ctaLabel)}</span>
          <span class="w-9 h-9 bg-[#030508] rounded-lg flex items-center justify-center text-[#D3AF37]">
            <svg viewBox="0 0 24 24" fill="none" class="w-5 h-5" stroke="currentColor" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </a>
      </div>
    </header>
    <section class="w-full bg-[#090D16] border-b border-[#D3AF37]/15 py-20 px-4 sm:px-8 lg:px-12">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="font-big-shoulders font-[900] uppercase text-3xl sm:text-5xl text-white mb-3">${escapeHtmlAttr(cfg.pillarsHeading)}</h2>
          <p class="font-geist text-sm sm:text-base text-gray-300 leading-relaxed">${escapeHtmlAttr(cfg.pillarsSub)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${cfg.pillars
            .map(
              (pillar) => `<div class="p-7 rounded-2xl border border-[#D3AF37]/25 bg-[#0D1322] flex flex-col justify-between gap-4">
                <div>
                  <span class="font-big-shoulders font-[900] text-2xl text-[#D3AF37]">${escapeHtmlAttr(pillar.number)}</span>
                  <h3 class="mt-2 font-big-shoulders font-[900] uppercase text-2xl text-white">${escapeHtmlAttr(pillar.title)}</h3>
                  <p class="mt-2 font-geist text-sm sm:text-base text-gray-200 leading-relaxed">${escapeHtmlAttr(pillar.description)}</p>
                </div>
                <div class="pt-4 border-t border-white/15 text-xs font-bold text-[#FEF5CD]">${escapeHtmlAttr(pillar.feature)}</div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>
    <section class="w-full bg-[#0D121F] border-b border-[#D3AF37]/15 py-20 px-4 sm:px-8 lg:px-12">
      <div class="max-w-7xl mx-auto">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="font-big-shoulders font-[900] uppercase text-3xl sm:text-5xl text-white mb-3">${escapeHtmlAttr(cfg.protocolHeading)}</h2>
          <p class="font-geist text-sm sm:text-base text-gray-300 leading-relaxed">${escapeHtmlAttr(cfg.protocolSub)}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D3AF37]/30 rounded-2xl overflow-hidden bg-[#0A0E19]">
          ${cfg.protocolSteps
            .map(
              (step) => `<div class="p-7 border-b sm:border-b-0 sm:border-r border-[#D3AF37]/20 last:border-r-0 flex flex-col justify-between gap-4">
                <span class="font-big-shoulders font-[900] text-4xl text-[#D3AF37]">${escapeHtmlAttr(step.number)}</span>
                <div>
                  <h3 class="font-big-shoulders font-[900] uppercase text-xl text-white mb-2">${escapeHtmlAttr(step.title)}</h3>
                  <p class="font-geist text-xs sm:text-sm text-gray-200 leading-relaxed">${escapeHtmlAttr(step.description)}</p>
                </div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </section>
    <section class="w-full bg-[#090D16] border-b border-[#D3AF37]/15 py-16 px-4 sm:px-8 lg:px-12">
      <div class="max-w-7xl mx-auto">
        <div class="mb-8">
          <h2 class="font-big-shoulders font-[900] uppercase text-2xl sm:text-3xl text-white mb-2">${escapeHtmlAttr(cfg.relatedTitle)}</h2>
          <p class="font-geist text-sm text-gray-300">${escapeHtmlAttr(cfg.relatedSubtitle)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${cfg.relatedLinks
            .map(
              (link) => `<a href="${escapeHtmlAttr(link.href)}" class="p-5 rounded-xl bg-[#0D1322] border border-[#D3AF37]/25 hover:border-[#D3AF37]/60 transition-colors flex flex-col justify-between gap-2">
                <span class="text-[11px] font-semibold uppercase tracking-widest text-[#D3AF37]">${escapeHtmlAttr(link.tag)}</span>
                <span class="font-inter-tight font-semibold text-sm sm:text-base text-white">${escapeHtmlAttr(link.label)}</span>
              </a>`
            )
            .join('')}
        </div>
      </div>
    </section>
  </main>
  ${buildStaticFooterLinksShell(cfg.blogs)}`;
}

function buildBlogListVisualShell(blogs: ParsedBlogMeta[]): string {
  return `<div class="min-h-screen bg-[#0C0D0D] text-[#FAFAFB] flex flex-col" style="min-height:100vh;background-color:#0C0D0D;color:#FAFAFB">
    <nav class="sticky top-0 z-50 w-full bg-[#0C0D0D]/90 backdrop-blur-md border-b border-white/[0.08] px-6 sm:px-12 py-3.5 flex items-center justify-between">
      <a href="/" class="inline-flex items-center gap-2 text-white/80 hover:text-[#D3AF37] text-sm font-medium font-inter-tight">
        <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#D3AF37]" stroke="currentColor" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>მთავარ გვერდზე დაბრუნება</span>
      </a>
      <span class="font-antonio font-bold text-sm tracking-widest text-[#D3AF37] uppercase">GLC LAW COMPANY</span>
    </nav>
    <main class="flex-1 flex flex-col">
      <section class="relative w-full py-20 sm:py-24 border-b border-[#D3AF37]/20 overflow-hidden bg-[#030508]" style="position:relative;background-color:#030508">
        <div class="absolute inset-0 w-full h-full pointer-events-none select-none z-0" style="position:absolute;inset:0;z-index:0">
          <img src="/GM7.webp" alt="GLC Law Legal Insights &amp; Articles" fetchpriority="high" decoding="async" class="object-cover object-center filter brightness-[0.92] contrast-[1.10]" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" />
          <div class="absolute inset-0" style="position:absolute;inset:0;background:radial-gradient(ellipse at center, rgba(3, 5, 8, 0.35) 0%, rgba(3, 5, 8, 0.48) 55%, rgba(3, 5, 8, 0.68) 100%)"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#0C0D0D] via-transparent to-[#0C0D0D]/30"></div>
        </div>
        <div class="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-center">
          <div class="flex items-center justify-center gap-2 text-xs font-inter-tight text-white/60 uppercase tracking-widest mb-4">
            <a href="/" class="hover:text-white">GLC</a>
            <span class="text-[#D3AF37]">›</span>
            <span class="text-[#D3AF37] font-semibold">ბლოგები &amp; პუბლიკაციები</span>
          </div>
          <h1 class="font-antonio font-bold text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white mb-5">სამართლებრივი პუბლიკაციები და ბლოგი</h1>
          <p class="max-w-2xl mx-auto text-sm sm:text-base text-gray-200/90 font-inter-tight leading-relaxed">პრაქტიკული ანალიტიკა, სასამართლო პრეცედენტები და საკანონმდებლო განმარტებები GLC Law Company-ის ადვოკატებისგან.</p>
        </div>
      </section>
      <section class="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${blogs
          .map(
            (b) => `<article class="bg-[#121214] border border-white/10 rounded-2xl overflow-hidden flex flex-col">
              <a href="/blogs/${b.slug}" class="block relative aspect-[16/10] bg-[#0B0B0D] overflow-hidden">
                <img src="${escapeHtmlAttr(resolvePublicWebpPath(b.image))}" alt="${escapeHtmlAttr(b.alt || b.title)}" decoding="async" class="w-full h-full object-cover" />
              </a>
              <div class="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span class="text-[11px] font-semibold uppercase tracking-widest text-[#D3AF37]">${escapeHtmlAttr(b.category)}</span>
                  <h2 class="mt-2 font-antonio font-bold text-xl text-white leading-snug">
                    <a href="/blogs/${b.slug}" class="hover:text-[#D3AF37]">${escapeHtmlAttr(b.title)}</a>
                  </h2>
                  <p class="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">${escapeHtmlAttr(b.excerpt)}</p>
                </div>
                <a href="/blogs/${b.slug}" class="text-xs font-semibold uppercase tracking-wider text-[#D3AF37]">წაიკითხეთ სრულად →</a>
              </div>
            </article>`
          )
          .join('')}
      </section>
    </main>
    ${buildStaticFooterLinksShell(blogs)}
  </div>`;
}

function buildBlogPostVisualShell(b: ParsedBlogMeta, blogs: ParsedBlogMeta[]): string {
  const coverWebp = resolvePublicWebpPath(b.image);
  const introParagraphs = b.intro
    ? b.intro
        .split('\n\n')
        .filter((p) => p.trim().length > 0)
        .map((p) => `<p>${renderRichInlineHtml(p)}</p>`)
        .join('')
    : `<p>${escapeHtmlAttr(b.excerpt)}</p>`;

  const sectionsHtml = b.sections
    .map(
      (sec) => `<section class="space-y-3.5">
        <h2 class="text-white font-inter-tight font-semibold text-[18px] sm:text-[21px] tracking-normal leading-[1.35]">${escapeHtmlAttr(sec.heading)}</h2>
        ${
          sec.statuteRef
            ? `<div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#D3AF37]/10 border border-[#D3AF37]/25 text-[#D3AF37] text-xs font-mono">${escapeHtmlAttr(sec.statuteRef)}</div>`
            : ''
        }
        <div class="space-y-3.5 pt-1">
          ${sec.body.map((p) => `<p class="text-[15px] sm:text-base text-white/80 leading-relaxed">${renderRichInlineHtml(p)}</p>`).join('')}
        </div>
        ${
          sec.listItems.length > 0
            ? `<ul class="my-4 space-y-2.5 p-5 rounded-xl bg-[#121316] border border-[#D3AF37]/25">
                ${sec.listItems
                  .map(
                    (li) => `<li class="flex items-start gap-3 text-[15px] sm:text-base text-white/90 leading-relaxed">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#D3AF37] mt-2.5 shrink-0"></span>
                      <span>${renderRichInlineHtml(li)}</span>
                    </li>`
                  )
                  .join('')}
              </ul>`
            : ''
        }
        ${
          sec.bodyAfterList.length > 0
            ? `<div class="space-y-3.5 pt-1">
                ${sec.bodyAfterList.map((p) => `<p class="text-[15px] sm:text-base text-white/80 leading-relaxed">${renderRichInlineHtml(p)}</p>`).join('')}
              </div>`
            : ''
        }
      </section>`
    )
    .join('');

  const faqHtml =
    b.faqs.length > 0
      ? `<section class="my-12 sm:my-14 space-y-3">
          <h2 class="text-white font-inter-tight font-semibold text-[18px] sm:text-[22px] tracking-normal leading-[1.3] mb-4">${escapeHtmlAttr(b.faqTitle || 'ხშირად დასმული კითხვები')}</h2>
          ${b.faqs
            .map(
              (f, idx) => `<div class="rounded-xl border border-white/[0.09] bg-[#111215]/95 p-5 space-y-2">
                <h3 class="font-inter-tight font-semibold text-[15px] sm:text-base text-[#FEF5CD]">${String(idx + 1).padStart(2, '0')}. ${escapeHtmlAttr(f.question)}</h3>
                <p class="text-[14px] sm:text-[15px] text-white/75 leading-relaxed">${escapeHtmlAttr(f.answer)}</p>
              </div>`
            )
            .join('')}
        </section>`
      : '';

  const closingHtml = b.closingNote
    ? `<div class="my-12 p-6 sm:p-8 rounded-2xl bg-[#121316] border border-[#D3AF37]/40 space-y-3">
        <div class="text-[#D3AF37] text-xs font-semibold uppercase tracking-widest">${escapeHtmlAttr(b.closingTitle || 'იურიდიული დაცვა და კონსულტაცია')}</div>
        <div class="space-y-3 text-[15px] sm:text-base text-white/85 leading-relaxed">
          ${b.closingNote
            .split('\n\n')
            .filter((p) => p.trim().length > 0)
            .map((p) => `<p>${renderRichInlineHtml(p)}</p>`)
            .join('')}
        </div>
      </div>`
    : '';

  const summaryHtml = b.statutorySummary
    ? `<div class="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] text-xs sm:text-sm text-white/50 leading-relaxed mb-10">
        <span class="font-semibold text-white/80 block mb-1">საკანონმდებლო დათქმა:</span>
        ${escapeHtmlAttr(b.statutorySummary)}
      </div>`
    : '';

  const relatedPosts = blogs.filter((other) => other.slug !== b.slug);

  return `<div class="min-h-screen bg-[#0C0D0D] text-[#FAFAFB] flex flex-col" style="min-height:100vh;background-color:#0C0D0D;color:#FAFAFB">
    <nav class="sticky top-0 z-50 w-full bg-[#0C0D0D]/90 backdrop-blur-md border-b border-white/[0.08] px-6 sm:px-12 py-3.5 flex items-center justify-between">
      <a href="/blogs" class="inline-flex items-center gap-2 text-white/80 hover:text-[#D3AF37] text-sm font-medium font-inter-tight min-h-[44px]">
        <svg viewBox="0 0 24 24" fill="none" class="w-4 h-4 text-[#D3AF37]" stroke="currentColor" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>ყველა პუბლიკაცია</span>
      </a>
      <span class="font-antonio font-bold text-sm tracking-widest text-[#D3AF37] uppercase">GLC LAW COMPANY</span>
    </nav>
    <main class="flex-1 w-full bg-[#0C0D0D]">
      <article class="max-w-4xl mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-16 font-inter-tight">
        <div class="flex flex-wrap items-center gap-2 text-xs font-inter-tight text-white/60 uppercase tracking-widest mb-5">
          <a href="/" class="hover:text-white">GLC</a>
          <span class="text-[#D3AF37]">›</span>
          <a href="/blogs" class="hover:text-white">ბლოგი</a>
          <span class="text-[#D3AF37]">›</span>
          <span class="text-[#D3AF37] font-semibold">${escapeHtmlAttr(b.category)}</span>
        </div>
        <h1 class="font-inter-tight font-semibold text-2xl sm:text-4xl lg:text-[38px] leading-tight text-white mb-5">${escapeHtmlAttr(b.title)}</h1>
        <p class="text-sm sm:text-base lg:text-lg text-gray-300 font-inter-tight leading-relaxed mb-8">${escapeHtmlAttr(b.excerpt)}</p>
        <div class="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#D3AF37]/25 bg-[#121214] shadow-[0_20px_50px_rgba(0,0,0,0.65)] mb-10">
          <img src="${escapeHtmlAttr(coverWebp)}" alt="${escapeHtmlAttr(b.alt || b.title)}" fetchpriority="high" decoding="async" class="w-full h-full object-cover" />
        </div>
        <div class="p-6 sm:p-8 rounded-2xl bg-[#141515] border-l-4 border-[#D3AF37] mb-12 text-base sm:text-lg text-white/90 leading-relaxed space-y-3.5">
          ${introParagraphs}
        </div>
        <div class="space-y-10">
          ${sectionsHtml}
        </div>
        ${faqHtml}
        ${closingHtml}
        ${summaryHtml}
      </article>
      ${
        relatedPosts.length > 0
          ? `<section class="w-full border-t border-white/[0.08] bg-[#090A0B] py-12 px-6 sm:px-8">
              <div class="max-w-4xl mx-auto">
                <h2 class="font-inter-tight font-semibold text-lg sm:text-xl text-white mb-5">სხვა პუბლიკაციები</h2>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  ${relatedPosts
                    .map(
                      (other) => `<a href="/blogs/${other.slug}" class="p-4 rounded-xl bg-[#121315] border border-white/[0.08] hover:border-[#D3AF37]/50 flex flex-col justify-between gap-2">
                        <span class="text-[11px] font-semibold uppercase tracking-wider text-[#D3AF37]">${escapeHtmlAttr(other.category)}</span>
                        <span class="font-inter-tight font-semibold text-sm text-white leading-snug">${escapeHtmlAttr(other.title)}</span>
                      </a>`
                    )
                    .join('')}
                </div>
              </div>
            </section>`
          : ''
      }
    </main>
    ${buildStaticFooterLinksShell(blogs)}
  </div>`;
}

function renderRouteHtml(templateHtml: string, spec: StaticRouteSpec): string {
  const canonicalUrl = spec.canonicalPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${spec.canonicalPath}`;
  const ogImageUrl = spec.ogImage.startsWith('http')
    ? spec.ogImage
    : `${SITE_URL}${spec.ogImage.startsWith('/') ? spec.ogImage : `/${spec.ogImage}`}`;
  const safeTitle = escapeHtmlAttr(spec.title);
  const safeDesc = escapeHtmlAttr(spec.description);

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );

  const robotsValue = spec.noIndex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${robotsValue}" />`
  );

  if (spec.noIndex) {
    html = html.replace(/<link rel="canonical"[^>]*\/>\s*/g, '');
    html = html.replace(/<link rel="alternate" hreflang="[^"]*"[^>]*\/>\s*/g, '');
    html = html.replace(/<link rel="preload" as="image"[^>]*\/>\s*/g, '');
  } else {
    html = html.replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(
      /(<link rel="alternate" hreflang="ka"[^>]*\/>[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*\/>)/,
      buildHreflangTags(canonicalUrl)
    );
    if (spec.preloadImage) {
      html = html.replace(
        /<link rel="preload" as="image" href="[^"]*"([^>]*)\/>/,
        `<link rel="preload" as="image" href="${escapeHtmlAttr(spec.preloadImage)}"$1/>`
      );
    }
  }

  html = html.replace(
    /<meta property="og:type" content="[^"]*" \/>/,
    `<meta property="og:type" content="${spec.ogType}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*" \/>/,
    `<meta property="og:image" content="${ogImageUrl}" />`
  );

  html = html.replace(
    /<meta name="twitter:url" content="[^"]*" \/>/,
    `<meta name="twitter:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*" \/>/,
    `<meta name="twitter:image" content="${ogImageUrl}" />`
  );

  if (spec.noIndex) {
    html = html.replace(/<script id="glc-seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, '');
  } else if (spec.schema) {
    html = html.replace(
      /<script id="glc-seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="glc-seo-jsonld" type="application/ld+json">${JSON.stringify(spec.schema).replace(/</g, '\\u003c')}</script>`
    );
  }

  html = html.replace(
    /<div id="root"[^>]*><\/div>/,
    `<div id="root" style="min-height:100vh;background-color:#0B0B0D">${spec.ssrHtml}</div>`
  );

  return html;
}

function staticPrerenderPlugin(): Plugin {
  return {
    name: 'static-prerender',
    writeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const templateHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const blogs = parseBlogsFromSource(import.meta.dirname);

      const routes: StaticRouteSpec[] = [
        {
          outFile: 'practice-areas/criminal-defense.html',
          canonicalPath: '/practice-areas/criminal-defense',
          title: 'სისხლის სამართალი და დაცვა | GLC Law Company',
          description:
            'სისხლის სამართლის გამოცდილი ადვოკატი ბათუმსა და თბილისში: დაცვა გამოძიების ეტაპზე, აღკვეთის ღონისძიება, მტკიცებულებათა აუდიტი და სასამართლო წარმომადგენლობა.',
          ogType: 'website',
          ogImage: '/criminalhero.png',
          preloadImage: '/criminalhero.webp',
          schema: [
            {
              '@context': 'https://schema.org',
              '@type': 'LegalService',
              name: 'GLC Law Company - Criminal Law & Defense Advocacy',
              url: `${SITE_URL}/practice-areas/criminal-defense`,
              provider: { '@id': `${SITE_URL}/#organization` },
              serviceType: 'Criminal Defense Law',
              areaServed: 'Georgia',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Criminal Defense', item: `${SITE_URL}/practice-areas/criminal-defense` },
              ],
            },
          ],
          ssrHtml: buildPracticeAreaVisualShell({
            badge: 'სრული სისხლისსამართლებრივი დაცვა',
            headline: 'სისხლის სამართალი და ადვოკატირება',
            subLine1: 'თავდაუზოგავი ბრძოლა თქვენი თავისუფლებისათვის.',
            subLine2: '21+ წლიანი გამოცდილება, სწორი სტრატეგია და 24/7 ოპერატიული რეაგირება.',
            ctaLabel: 'გადაუდებელი კონსულტაცია',
            heroImageWebp: '/criminalhero.webp',
            heroAlt: 'GLC Criminal Law Defense Advocacy',
            headlineGradientClass: 'criminal-gold-gradient',
            pillarsHeading: 'დაცვის 4 ფუნდამენტური საყრდენი',
            pillarsSub: 'საპროცესო სიზუსტე, საგამოძიებო კონტროლი და თავისუფლების უფლების ურყევი დაცვა სასამართლოს ყველა ინსტანციაში.',
            pillars: [
              {
                number: '01',
                title: 'დაცვა გამოძიების ეტაპზე',
                description: 'გამოძიების დაწყებიდანვე ვაფასებთ საქმის გარემოებებს, ვქმნით სტრატეგიას და ვიცავთ თქვენს უფლებებს.',
                feature: 'ადვოკატის ჩართვა გამოძიების ეტაპზე',
              },
              {
                number: '02',
                title: 'მტკიცებულებების მოპოვება და შეფასება',
                description: 'ვიკვლევთ საქმის მასალებს, ვამოწმებთ მტკიცებულებათა სანდოობასა და დასაშვებობას და ვამზადებთ სამართლებრივ პოზიციას.',
                feature: 'მტკიცებულებების სამართლებრივი შეფასება',
              },
              {
                number: '03',
                title: 'აღკვეთის ღონისძიება და პატიმრობაში მყოფ პირთა დაცვა',
                description: 'ვიცავთ კლიენტის ინტერესებს აღკვეთის ღონისძიების შერჩევის, შეცვლის და გაუქმების საკითხებზე 24/7 რეჟიმში.',
                feature: 'აღკვეთის ღონისძიებაზე სამართლებრივი დახმარება',
              },
              {
                number: '04',
                title: 'დაცვა სასამართლოში და გადაწყვეტილების გასაჩივრება',
                description: 'წარმოვადგენთ კლიენტის ინტერესებს საქალაქო, სააპელაციო და უზენაეს სასამართლოში.',
                feature: 'სასამართლოში წარმომადგენლობა',
              },
            ],
            protocolHeading: 'დაცვის 4 ეტაპი',
            protocolSub: 'სისხლისსამართლებრივი დაცვის მკაცრი მექანიზმი დაკავების პირველივე წუთიდან სასამართლოში წარმომადგენლობამდე.',
            protocolSteps: [
              {
                number: '1.',
                title: 'ოპერატიული რეაგირება',
                description: 'დაკავების, ჩხრეკისა და დაკითხვის პირველივე წუთებიდან ადვოკატის დაუყოვნებლივი ჩართვა.',
              },
              {
                number: '2.',
                title: 'მტკიცებულებათა აუდიტი',
                description: 'ბრალდების მასალების დეტალური ანალიზი, დამოუკიდებელი ექსპერტიზა და დარღვევების გამოვლენა.',
              },
              {
                number: '3.',
                title: 'აღკვეთის ღონისძიება',
                description: 'პატიმრობის ალტერნატივების მიღწევა და რეგულარული ვიზიტები პენიტენციურ დაწესებულებებში.',
              },
              {
                number: '4.',
                title: 'სასამართლო დაცვა',
                description: 'მოწმეთა ჯვარედინი დაკითხვა, მყარი მტკიცებულებითი ბაზა და ბრძოლა გამამართლებელი განაჩენისათვის.',
              },
            ],
            relatedTitle: 'დაკავშირებული პუბლიკაციები და სფეროები',
            relatedSubtitle: 'სისხლის სამართლის პრაქტიკული ანალიტიკა და მომიჯნავე იურიდიული მიმართულებები.',
            relatedLinks: [
              {
                href: '/blogs/grave-bodily-harm-charge-defendant-released',
                tag: 'სასამართლო პრაქტიკა',
                label: 'ჯანმრთელობის მძიმე დაზიანების საქმე: ბრალდებული დარბაზიდან გათავისუფლდა',
              },
              {
                href: '/blogs/drug-offences-in-georgia',
                tag: 'სამართლებრივი გზამკვლევი',
                label: 'ნარკოდანაშაული საქართველოში: სსკ 260 და 273 მუხლები',
              },
              {
                href: '/blogs/rogor-shevarchioth-iuridiuli-kompania',
                tag: 'გზამკვლევი',
                label: 'როგორ შევარჩიოთ იურიდიული კომპანია საქართველოში',
              },
            ],
            blogs,
          }),
        },
        {
          outFile: 'practice-areas/family-law.html',
          canonicalPath: '/practice-areas/family-law',
          title: 'საოჯახო და მემკვიდრეობითი სამართალი | GLC Law Company',
          description:
            'საოჯახო და მემკვიდრეობითი დავების კვალიფიციური იურიდიული დახმარება საქართველოში: განქორწინება, ქონების გაყოფა, სამემკვიდრეო უფლებების დაცვა.',
          ogType: 'website',
          ogImage: '/family.png',
          preloadImage: '/family.webp',
          schema: [
            {
              '@context': 'https://schema.org',
              '@type': 'LegalService',
              name: 'GLC Law Company - Family & Inheritance Law',
              url: `${SITE_URL}/practice-areas/family-law`,
              provider: { '@id': `${SITE_URL}/#organization` },
              serviceType: 'Family & Inheritance Law',
              areaServed: 'Georgia',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Family Law', item: `${SITE_URL}/practice-areas/family-law` },
              ],
            },
          ],
          ssrHtml: buildPracticeAreaVisualShell({
            badge: 'ოჯახური აქტივების დაცვა & სამართლებრივი მემკვიდრეობა',
            headline: 'საოჯახო & მემკვიდრეობითი სამართალი',
            subLine1: '„ოჯახური და ქონებრივი ინტერესების დაცვა სწორი სტრატეგიით და სამართლებრივი მიდგომით.“',
            subLine2: '„განქორწინება, ქონების გაყოფა, არასრულწლოვნის უფლებები და მემკვიდრეობითი დავები - ინდივიდუალური სამართლებრივი სტრატეგია და პროფესიული წარმომადგენლობა სასამართლოს ნებისმიერ ინსტანციასა თუ დაწესებულებაში.“',
            ctaLabel: 'კონსულტაციის დაჯავშნა',
            heroImageWebp: '/family.webp',
            heroAlt: 'GLC Family & Inheritance Law',
            headlineGradientClass: 'family-gold-gradient',
            pillarsHeading: '4 ფუნდამენტური საყრდენი',
            pillarsSub: 'სწორი მიდგომა, რეალური სტრატეგია და გამოცდილება თქვენი ინტერესების დაცვის რეალური საფუძველია.',
            pillars: [
              {
                number: '01',
                title: 'ქორწინება და ქონების გაყოფა',
                description: 'ქორწინების რეგისტრაცია, საქორწინო ხელშეკრულების შედგენა და ქონების გამიჯვნა, განქორწინება და გაყოფა.',
                feature: 'აქტივების 100%-იანი დაცვა',
              },
              {
                number: '02',
                title: 'არასრულწლოვნის უფლებები & ალიმენტი',
                description: 'არასრულწლოვნის საუკეთესო ინტერესის დაცვა, შვილის მეურვეობა და ალიმენტის დაკისრება.',
                feature: 'ბავშვის ინტერესების პრიორიტეტი',
              },
              {
                number: '03',
                title: 'ანდერძი და მემკვიდრეობის მიღება',
                description: 'სამკვდროს გახსნა და მიღება, ანდერძი, სავალდებულო წილი, ქონების გაყოფა და ნოტარიული წარმოება.',
                feature: 'მემკვიდრეობის უსაფრთხო გადაცემა',
              },
              {
                number: '04',
                title: 'სასამართლო წარმომადგენლობა',
                description: 'კონფლიქტის მედიაციით მოგვარება, კონფიდენციალური მოლაპარაკებები და ეფექტური წარმომადგენლობა ყველა ინსტანციაში.',
                feature: 'ყველა ინსტანციაში წარმომადგენლობა',
              },
            ],
            protocolHeading: 'დაცვის 4 ეტაპი',
            protocolSub: 'საოჯახო და მემკვიდრეობით საკითხებზე სრული იურიდიული მომსახურება.',
            protocolSteps: [
              {
                number: '1.',
                title: 'კონფიდენციალური აუდიტი',
                description: 'საქმის გარემოებების, ქონებრივი აქტივებისა და ოჯახური ინტერესების სიღრმისეული ანალიზი.',
              },
              {
                number: '2.',
                title: 'მედიაცია და მოლაპარაკება',
                description: 'კონფლიქტის მშვიდობიანი მოგვარება, შეთანხმების მიღწევა და დავის დროული პრევენცია.',
              },
              {
                number: '3.',
                title: 'საპროცესო დოკუმენტაცია',
                description: 'სარჩელის თუ შესაგებლის შედგენა, მტკიცებულებების შეგროვება და შუამდგომლობების მომზადება.',
              },
              {
                number: '4.',
                title: 'სასამართლო და აღსრულება',
                description: 'ინტერესების მტკიცე დაცვა სასამართლოში, გადაწყვეტილების მიღება და აღსრულების მონიტორინგი.',
              },
            ],
            relatedTitle: 'სამემკვიდრეო და ოჯახური გზამკვლევები',
            relatedSubtitle: 'გაეცანით პრაქტიკულ სტატიებსა და მომიჯნავე ქონებრივი სამართლის სერვისებს.',
            relatedLinks: [
              {
                href: '/blogs/inheritance-and-wills-in-georgia',
                tag: 'სამართლებრივი გზამკვლევი',
                label: 'მემკვიდრეობის მიღება და ანდერძი საქართველოში: 6-თვიანი ვადა და წილი',
              },
              {
                href: '/practice-areas/real-estate-law',
                tag: 'უძრავი ქონება',
                label: 'უძრავი ქონების სამართალი, რეგისტრაცია და გარიგებები',
              },
              {
                href: '/blogs/rogor-shevarchioth-iuridiuli-kompania',
                tag: 'გზამკვლევი',
                label: 'როგორ შევარჩიოთ იურიდიული კომპანია: რას უნდა დავაკვირდეთ',
              },
            ],
            blogs,
          }),
        },
        {
          outFile: 'practice-areas/real-estate-law.html',
          canonicalPath: '/practice-areas/real-estate-law',
          title: 'უძრავი ქონება და სახელშეკრულებო სამართალი | GLC Law Company',
          description:
            'უძრავი ქონების იურიდიული აუდიტი, გარიგებების სრული სამართლებრივი თანხლება, დეველოპერული და საინვესტიციო დავები ბათუმსა და თბილისში.',
          ogType: 'website',
          ogImage: '/realestate0.png',
          preloadImage: '/realestate0.webp',
          schema: [
            {
              '@context': 'https://schema.org',
              '@type': 'LegalService',
              name: 'GLC Law Company - Real Estate & Contract Law',
              url: `${SITE_URL}/practice-areas/real-estate-law`,
              provider: { '@id': `${SITE_URL}/#organization` },
              serviceType: 'Real Estate & Property Law',
              areaServed: 'Georgia',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Real Estate Law', item: `${SITE_URL}/practice-areas/real-estate-law` },
              ],
            },
          ],
          ssrHtml: buildPracticeAreaVisualShell({
            badge: 'უსაფრთხო ინვესტიციები & ბიზნეს-კორპორაციული სამართალი',
            headline: 'უძრავი ქონება & სახელშეკრულებო სამართალი',
            subLine1: 'თქვენი ქონებრივი ინტერესებისა და ინვესტიციების ურყევი სამართლებრივი გარანტია.',
            subLine2: 'სრული იურიდიული აუდიტი, რისკების ნიველირება და უსაფრთხო გარიგებები.',
            ctaLabel: 'კონსულტაციის დაჯავშნა',
            heroImageWebp: '/realestate0.webp',
            heroAlt: 'GLC Real Estate & Contract Law',
            headlineGradientClass: 'realestate-gold-gradient',
            pillarsHeading: 'უძრავი ქონების დაცვის 4 ფუნდამენტური საყრდენი',
            pillarsSub: 'სრული სამართლებრივი ექსპერტიზა, საჯარო რეესტრის მონიტორინგი და ინვესტიციების ურყევი დაცვა.',
            pillars: [
              {
                number: '01',
                title: 'სრული იურიდიული აუდიტი (Due Diligence)',
                description: 'ქონების სამართლებრივი სტატუსის, ყადაღის, იპოთეკისა და საკადასტრო საზღვრების დეტალური შემოწმება გარიგებამდე.',
                feature: 'რისკების 100%-იანი პრევენცია',
              },
              {
                number: '02',
                title: 'საჯარო რეესტრი & საკადასტრო აუდიტი',
                description: 'საკუთრების უფლების რეგისტრაცია, მიჯნის დავების პრევენცია და სამშენებლო ნებართვების შემოწმება.',
                feature: 'საჯარო რეესტრის სრული კონტროლი',
              },
              {
                number: '03',
                title: 'ნასყიდობა, იპოთეკა და ინვესტიციები',
                description: 'სამშენებლო, დეველოპერული და საინვესტიციო ხელშეკრულებების მომზადება და ფინანსური ინტერესების დაცვა.',
                feature: 'უსაფრთხო სახელშეკრულებო ბაზა',
              },
              {
                number: '04',
                title: 'ქონებრივი დავები და სასამართლო',
                description: 'საკუთრების უფლების აღიარება, ხელშეკრულების ბათილობა და წარმომადგენლობა ყველა ინსტანციაში.',
                feature: 'სასამართლო დაცვა & რეპრეზენტაცია',
              },
            ],
            protocolHeading: 'დაცვის 4 ეტაპი',
            protocolSub: 'ქონებრივი გარიგებისა და ინვესტიციების სრული იურიდიული მექანიზმი პირველადი შემოწმებიდან საკუთრების დაცვამდე.',
            protocolSteps: [
              {
                number: '1.',
                title: 'პირველადი ექსპერტიზა',
                description: 'ქონების სამართლებრივი ისტორიის, ტვირთებისა და საკადასტრო საზღვრების ამომწურავი აუდიტი.',
              },
              {
                number: '2.',
                title: 'სახელშეკრულებო არქიტექტურა',
                description: 'ნასყიდობის, იჯარისა და ინვესტირების ხელშეკრულებების მომზადება კლიენტის გარანტიით.',
              },
              {
                number: '3.',
                title: 'რეგისტრაცია და ტრანზაქცია',
                description: 'ნოტარიული დამოწმება, საჯარო რეესტრში რეგისტრაციის კონტროლი და ფინანსური უსაფრთხოება.',
              },
              {
                number: '4.',
                title: 'უფლების დაცვა და მონიტორინგი',
                description: 'ქონებრივი უფლების დაცვა, მიჯნის დავების მოგვარება და სასამართლო წარმომადგენლობა.',
              },
            ],
            relatedTitle: 'ქონებრივი და საინვესტიციო გზამკვლევები',
            relatedSubtitle: 'მომიჯნავე კორპორაციული, მემკვიდრეობითი და იურიდიული პრაქტიკის გზამკვლევები.',
            relatedLinks: [
              {
                href: '/practice-areas/corporate-law',
                tag: 'ბიზნესი & კორპორაციული',
                label: 'კორპორაციული გარიგებები, კომპანიების რეგისტრაცია და M&A',
              },
              {
                href: '/blogs/inheritance-and-wills-in-georgia',
                tag: 'ქონება და მემკვიდრეობა',
                label: 'მემკვიდრეობითი უძრავი ქონების რეგისტრაცია საჯარო რეესტრში',
              },
              {
                href: '/blogs/rogor-shevarchioth-iuridiuli-kompania',
                tag: 'გზამკვლევი',
                label: 'როგორ შევარჩიოთ იურიდიული კომპანია გარიგებისა თუ დავისთვის',
              },
            ],
            blogs,
          }),
        },
        {
          outFile: 'practice-areas/corporate-law.html',
          canonicalPath: '/practice-areas/corporate-law',
          title: 'ბიზნესი და კორპორაციული სამართალი | GLC Law Company',
          description:
            'ბიზნესის სტრატეგიული იურიდიული მომსახურება: კორპორაციული მართვა, M&A გარიგებები, კომერციული კონტრაქტები და საარბიტრაჟო დავები.',
          ogType: 'website',
          ogImage: '/corporate.png',
          preloadImage: '/corporate.webp',
          schema: [
            {
              '@context': 'https://schema.org',
              '@type': 'LegalService',
              name: 'GLC Law Company - Business & Corporate Law',
              url: `${SITE_URL}/practice-areas/corporate-law`,
              provider: { '@id': `${SITE_URL}/#organization` },
              serviceType: 'Corporate & Business Law',
              areaServed: 'Georgia',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Corporate Law', item: `${SITE_URL}/practice-areas/corporate-law` },
              ],
            },
          ],
          ssrHtml: buildPracticeAreaVisualShell({
            badge: 'კორპორაციული უსაფრთხოება & ბიზნეს-ადვოკატირება',
            headline: 'ბიზნესი & კორპორაციული სამართალი',
            subLine1: '„კორპორაციული უსაფრთხოება, სტრატეგიული გარიგებები და ბიზნესის სამართლებრივი მართვა.“',
            subLine2: '„კომპანიების რეგისტრაცია, M&A ტრანზაქციები, რთული კომერციული ხელშეკრულებები და პარტნიორთა შორის დავების გადაწყვეტა - უმაღლესი კლასის იურიდიული მხარდაჭერა.“',
            ctaLabel: 'კონსულტაციის დაჯავშნა',
            heroImageWebp: '/corporate.webp',
            heroAlt: 'GLC Business & Corporate Law',
            headlineGradientClass: 'corporate-gold-gradient',
            pillarsHeading: '4 ფუნდამენტური საყრდენი',
            pillarsSub: 'სწორი მიდგომა, რეალური სტრატეგია და გამოცდილება თქვენი ბიზნესის დაცვის რეალური საფუძველია.',
            pillars: [
              {
                number: '01',
                title: 'კომპანიების დაფუძნება & რესტრუქტურიზაცია',
                description: 'შპს, სს, ფილიალების რეგისტრაცია, რეორგანიზაცია, ჰოლდინგური სტრუქტურების აგება და კაპიტალის ფორმირება.',
                feature: 'სრული კორპორაციული უსაფრთხოება',
              },
              {
                number: '02',
                title: 'კორპორაციული მართვა & წესდებები',
                description: 'წესდებების, პარტნიორთა შეთანხმებების (SHA) შედგენა და დირექტორთა უფლებამოსილების რეგულირება.',
                feature: 'SHA & წესდების ექსპერტიზა',
              },
              {
                number: '03',
                title: 'კომერციული კონტრაქტები & M&A',
                description: 'მსხვილი კომერციული გარიგებები, შერწყმა და შეძენა (M&A), Due Diligence აუდიტი და რისკების ნეიტრალიზება.',
                feature: 'M&A & Due Diligence გარანტია',
              },
              {
                number: '04',
                title: 'პარტნიორთა დავები & აქტივების დაცვა',
                description: 'კორპორაციული კონფლიქტების მოგვარება, წილების გამოსყიდვა, დირექტორთა პასუხისმგებლობა და სასამართლო წარმომადგენლობა.',
                feature: 'ინტერესების მტკიცე დაცვა',
              },
            ],
            protocolHeading: 'დაცვის 4 ეტაპი',
            protocolSub: 'ბიზნესისა და კორპორაციული საკითხების სრული იურიდიული მომსახურება აუდიტიდან აღსრულებამდე.',
            protocolSteps: [
              {
                number: '1.',
                title: 'კორპორაციული & საგადასახადო აუდიტი',
                description: 'კომპანიის სამართლებრივი სტატუსის, ხელშეკრულებებისა და რისკების სიღრმისეული ანალიზი.',
              },
              {
                number: '2.',
                title: 'სტრატეგია და სტრუქტურირება',
                description: 'ოპტიმალური იურიდიული მოდელის შერჩევა, პარტნიორთა შეთანხმებების დაგეგმვა და რისკების პრევენცია.',
              },
              {
                number: '3.',
                title: 'დოკუმენტური & სახელშეკრულებო ექსპერტიზა',
                description: 'წესდებებისა და ხელშეკრულებების მომზადება, რეესტრში რეგისტრაცია და ნებართვების მოპოვება.',
              },
              {
                number: '4.',
                title: 'სასამართლო & დავების წარმომადგენლობა',
                description: 'ბიზნეს ინტერესების ურყევი დაცვა სასამართლოში, არბიტრაჟში და მარეგულირებელ ორგანოებში.',
              },
            ],
            relatedTitle: 'ბიზნეს გზამკვლევები და მომიჯნავე სერვისები',
            relatedSubtitle: 'იურიდიული კომპანიის შერჩევა, კორპორაციული აუტსორსინგი და კომერციული უძრავი ქონება.',
            relatedLinks: [
              {
                href: '/blogs/rogor-shevarchioth-iuridiuli-kompania',
                tag: 'ბიზნეს გზამკვლევი',
                label: 'როგორ შევარჩიოთ იურიდიული კომპანია და აუთსორსინგი ბიზნესისთვის',
              },
              {
                href: '/practice-areas/real-estate-law',
                tag: 'უძრავი ქონება',
                label: 'კომერციული უძრავი ქონება, დეველოპმენტი და Due Diligence',
              },
              {
                href: '/practice-areas/family-law',
                tag: 'ოჯახი და მემკვიდრეობა',
                label: 'ბიზნეს აქტივების დაცვა საოჯახო და მემკვიდრეობით დავებში',
              },
            ],
            blogs,
          }),
        },
        {
          outFile: 'blogs.html',
          canonicalPath: '/blogs',
          title: 'სამართლებრივი პუბლიკაციები და ბლოგი | GLC Law Company',
          description:
            'პრაქტიკული ანალიტიკა, სასამართლო პრეცედენტები და საკანონმდებლო განმარტებები GLC Law Company-ის ადვოკატებისგან.',
          ogType: 'website',
          ogImage: '/GM7.webp',
          preloadImage: '/GM7.webp',
          schema: [
            {
              '@context': 'https://schema.org',
              '@type': 'CollectionPage',
              name: 'GLC Law Company - Legal Insights & Articles',
              url: `${SITE_URL}/blogs`,
              isPartOf: { '@id': `${SITE_URL}/#organization` },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/blogs` },
              ],
            },
          ],
          ssrHtml: buildBlogListVisualShell(blogs),
        },
        ...blogs.map((b) => {
          const schemas: Array<Record<string, unknown>> = [
            {
              '@context': 'https://schema.org',
              '@type': b.schemaType,
              headline: b.title,
              description: b.excerpt,
              image: b.image.startsWith('http') ? b.image : `${SITE_URL}/${path.basename(b.image)}`,
              ...(b.publishedDate ? { datePublished: b.publishedDate, dateModified: b.publishedDate } : {}),
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': `${SITE_URL}/blogs/${b.slug}`,
              },
              author: {
                '@type': 'Attorney',
                name: 'გიორგი გუბელაძე',
                url: `${SITE_URL}/`,
              },
              publisher: {
                '@type': 'LegalService',
                name: 'GLC Law Company',
                url: `${SITE_URL}/`,
                logo: {
                  '@type': 'ImageObject',
                  url: `${SITE_URL}/HERO_GUBE.jpeg`,
                },
              },
              articleSection: b.category,
              inLanguage: 'ka',
            },
            {
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/blogs` },
                { '@type': 'ListItem', position: 3, name: b.title, item: `${SITE_URL}/blogs/${b.slug}` },
              ],
            },
          ];

          if (b.faqs.length > 0) {
            schemas.push({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: b.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            });
          }

          return {
            outFile: `blogs/${b.slug}.html`,
            canonicalPath: `/blogs/${b.slug}`,
            title: b.seoTitle || `${b.title} | GLC Law Company`,
            description: b.excerpt,
            ogType: 'article' as const,
            ogImage: b.image.startsWith('/.tempmediaStorage/') ? `/${path.basename(b.image)}` : b.image,
            preloadImage: resolvePublicWebpPath(b.image),
            schema: schemas,
            ssrHtml: buildBlogPostVisualShell(b, blogs),
          };
        }),
        {
          outFile: '404.html',
          canonicalPath: '/404',
          title: 'გვერდი ვერ მოიძებნა (404) | GLC Law Company',
          description: 'მოთხოვნილი გვერდი ვერ მოიძებნა. გთხოვთ გადახვიდეთ GLC Law Company-ის მთავარ გვერდზე.',
          ogType: 'website',
          ogImage: '/HERO_GUBE.jpeg',
          noIndex: true,
          ssrHtml:
            '<main class="min-h-screen bg-[#0B0B0D] text-[#FAFAFB] flex flex-col items-center justify-center px-6 py-8 text-center font-inter-tight"><span class="text-xs tracking-[0.28em] uppercase text-[#D3AF37] mb-3 font-semibold">HTTP 404</span><h1 class="m-0 mb-4 text-3xl sm:text-4xl font-bold text-white">404 - გვერდი ვერ მოიძებნა</h1><p class="m-0 max-w-md text-gray-400 leading-relaxed">მოთხოვნილი მისამართი არ არსებობს ან გადატანილია.</p><a href="/" class="saas-btn-gold inline-flex items-center justify-center mt-6 px-6 py-3.5 rounded-xl text-[#0B0B0D] font-bold">მთავარ გვერდზე დაბრუნება</a></main>',
        },
      ];

      for (const spec of routes) {
        const targetPath = path.join(distDir, spec.outFile);
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, renderRouteHtml(templateHtml, spec), 'utf-8');
      }

      const homeSsr = buildHomepageVisualShell(blogs);
      const updatedIndex = templateHtml.replace(
        /<div id="root"[^>]*><\/div>/,
        `<div id="root" style="min-height:100vh;background-color:#0B0B0D">${homeSsr}</div>`
      );
      fs.writeFileSync(indexHtmlPath, updatedIndex, 'utf-8');
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), serveTempMediaPlugin(), dynamicSitemapPlugin(), staticPrerenderPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
        'next/image': path.resolve(import.meta.dirname, 'src/shims/next-image.tsx'),
        'next/link': path.resolve(import.meta.dirname, 'src/shims/next-link.tsx'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (
                id.includes('/react/') ||
                id.includes('/react-dom/') ||
                id.includes('/react-router')
              ) {
                return 'react-vendor';
              }
              if (id.includes('/framer-motion/') || id.includes('/motion/')) {
                return 'motion-vendor';
              }
              if (id.includes('/lucide-react/')) {
                return 'icons-vendor';
              }
            }
          },
        },
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
