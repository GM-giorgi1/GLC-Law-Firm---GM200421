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

interface ParsedBlogMeta {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  publishedDate?: string;
  schemaType: 'BlogPosting' | 'NewsArticle';
  faqs: ParsedBlogFaq[];
}

function stripMarkdownPlain(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractBracketBlock(source: string, openBracketIndex: number): string {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let escaped = false;

  for (let i = openBracketIndex; i < source.length; i++) {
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

    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) {
        return source.slice(openBracketIndex + 1, i);
      }
    }
  }
  return '';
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
    const geoTitleMatch = block.match(/title:\s*\{[\s\S]*?GEO:\s*['"]([^'"]+)['"]/);
    const geoExcerptMatch = block.match(/excerpt:\s*\{[\s\S]*?GEO:\s*['"]([^'"]+)['"]/);
    const ogImageMatch = block.match(/ogImage:\s*['"]([^'"]+)['"]/);
    const imageMatch = ogImageMatch || block.match(/image:\s*['"]([^'"]+)['"]/);

    const faqs: ParsedBlogFaq[] = [];
    const geoHeaderMatch = block.match(/GEO:\s*\{[\s\S]*?faq:\s*\{[\s\S]*?items:\s*\[/);
    if (geoHeaderMatch && geoHeaderMatch.index !== undefined) {
      const openIdx = geoHeaderMatch.index + geoHeaderMatch[0].length - 1;
      const faqItemsBlock = extractBracketBlock(block, openIdx);
      const itemRegex = /question:\s*(['"])((?:\\.|(?!\1).)*)\1\s*,\s*answer:\s*\[/g;
      for (const itemMatch of faqItemsBlock.matchAll(itemRegex)) {
        const q = stripMarkdownPlain(itemMatch[2].replace(/\\(['"])/g, '$1'));
        const ansOpenIdx = (itemMatch.index ?? 0) + itemMatch[0].length - 1;
        const ansArrayBlock = extractBracketBlock(faqItemsBlock, ansOpenIdx);
        const answerStrings: string[] = [];
        const strRegex = /(['"])((?:\\.|(?!\1).)*)\1/g;
        for (const ansMatch of ansArrayBlock.matchAll(strRegex)) {
          answerStrings.push(stripMarkdownPlain(ansMatch[2].replace(/\\(['"])/g, '$1')));
        }
        if (q && answerStrings.length > 0) {
          faqs.push({ question: q, answer: answerStrings.join(' ') });
        }
      }
    }

    results.push({
      slug,
      category: categoryMatch?.[1] || 'სამართალი',
      title: geoTitleMatch?.[1] || 'GLC Law Company - სამართლებრივი პუბლიკაცია',
      excerpt:
        geoExcerptMatch?.[1] ||
        'პრაქტიკული სამართლებრივი ანალიზი და საკანონმდებლო განმარტებები GLC Law Company-ისგან.',
      image: imageMatch?.[1] || '/GM7.webp',
      publishedDate: publishedDateMatch?.[1],
      schemaType: (schemaTypeMatch?.[1] as 'BlogPosting' | 'NewsArticle' | undefined) || 'BlogPosting',
      faqs,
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
  noIndex?: boolean;
  schema?: Array<Record<string, unknown>>;
  ssrHtml: string;
}

function buildCriticalDarkHeroHtml({
  eyebrow,
  heading,
  summary,
  navLinksHtml,
  bgColor = '#0B0B0D',
}: {
  eyebrow: string;
  heading: string;
  summary: string;
  navLinksHtml: string;
  bgColor?: string;
}): string {
  return `<main style="min-height:100vh;background:${bgColor};color:#FAFAFB;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem 1.5rem;text-align:center;font-family:'Inter Tight','Noto Sans Georgian',sans-serif;box-sizing:border-box"><span style="font-size:0.75rem;letter-spacing:0.28em;text-transform:uppercase;color:#D3AF37;margin-bottom:0.875rem;font-weight:600">${eyebrow}</span><h1 style="margin:0 0 1rem;max-width:52rem;font-size:clamp(1.6rem,3.6vw,2.75rem);line-height:1.2;font-weight:700;color:#FFFFFF">${heading}</h1><p style="margin:0;max-width:40rem;color:#D1D5DB;font-size:0.95rem;line-height:1.65">${summary}</p><nav aria-label="Primary Navigation" style="margin-top:2rem;display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem 1.5rem;font-size:0.875rem">${navLinksHtml}</nav></main>`;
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
  } else {
    html = html.replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(
      /(<link rel="alternate" hreflang="ka"[^>]*\/>[\s\S]*?<link rel="alternate" hreflang="x-default"[^>]*\/>)/,
      buildHreflangTags(canonicalUrl)
    );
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
          ssrHtml: buildCriticalDarkHeroHtml({
            eyebrow: 'CRIMINAL LAW · GLC LAW COMPANY',
            heading: 'სისხლის სამართალი და დაცვა | GLC Law Company',
            summary:
              'დაცვა გამოძიების ეტაპზე, აღკვეთის ღონისძიება, მტკიცებულებათა აუდიტი და სასამართლო წარმომადგენლობა ბათუმსა და თბილისში.',
            bgColor: '#030508',
            navLinksHtml:
              '<a href="/" style="color:#D3AF37;text-decoration:none;font-weight:600">მთავარი</a><a href="/practice-areas/family-law" style="color:#E5E7EB;text-decoration:none">საოჯახო სამართალი</a><a href="/practice-areas/real-estate-law" style="color:#E5E7EB;text-decoration:none">უძრავი ქონება</a><a href="/practice-areas/corporate-law" style="color:#E5E7EB;text-decoration:none">კორპორაციული სამართალი</a><a href="/blogs" style="color:#E5E7EB;text-decoration:none">ბლოგი</a>',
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
          ssrHtml: buildCriticalDarkHeroHtml({
            eyebrow: 'FAMILY & INHERITANCE LAW · GLC LAW COMPANY',
            heading: 'საოჯახო და მემკვიდრეობითი სამართალი | GLC Law Company',
            summary:
              'განქორწინება, ქონების გაყოფა, არასრულწლოვნის უფლებები და მემკვიდრეობითი დავები - ინდივიდუალური სამართლებრივი სტრატეგია.',
            bgColor: '#030508',
            navLinksHtml:
              '<a href="/" style="color:#D3AF37;text-decoration:none;font-weight:600">მთავარი</a><a href="/practice-areas/criminal-defense" style="color:#E5E7EB;text-decoration:none">სისხლის სამართალი</a><a href="/practice-areas/real-estate-law" style="color:#E5E7EB;text-decoration:none">უძრავი ქონება</a><a href="/practice-areas/corporate-law" style="color:#E5E7EB;text-decoration:none">კორპორაციული სამართალი</a><a href="/blogs" style="color:#E5E7EB;text-decoration:none">ბლოგი</a>',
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
          ssrHtml: buildCriticalDarkHeroHtml({
            eyebrow: 'REAL ESTATE & CONTRACT LAW · GLC LAW COMPANY',
            heading: 'უძრავი ქონება და სახელშეკრულებო სამართალი | GLC Law Company',
            summary:
              'უძრავი ქონების სრული იურიდიული აუდიტი, რისკების ნიველირება და უსაფრთხო საინვესტიციო გარიგებები საქართველოში.',
            bgColor: '#030508',
            navLinksHtml:
              '<a href="/" style="color:#D3AF37;text-decoration:none;font-weight:600">მთავარი</a><a href="/practice-areas/criminal-defense" style="color:#E5E7EB;text-decoration:none">სისხლის სამართალი</a><a href="/practice-areas/family-law" style="color:#E5E7EB;text-decoration:none">საოჯახო სამართალი</a><a href="/practice-areas/corporate-law" style="color:#E5E7EB;text-decoration:none">კორპორაციული სამართალი</a><a href="/blogs" style="color:#E5E7EB;text-decoration:none">ბლოგი</a>',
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
          ssrHtml: buildCriticalDarkHeroHtml({
            eyebrow: 'BUSINESS & CORPORATE LAW · GLC LAW COMPANY',
            heading: 'ბიზნესი და კორპორაციული სამართალი | GLC Law Company',
            summary:
              'კომპანიების დაფუძნება, M&A ტრანზაქციები, რთული კომერციული ხელშეკრულებები და კორპორაციული დავების გადაწყვეტა.',
            bgColor: '#030508',
            navLinksHtml:
              '<a href="/" style="color:#D3AF37;text-decoration:none;font-weight:600">მთავარი</a><a href="/practice-areas/criminal-defense" style="color:#E5E7EB;text-decoration:none">სისხლის სამართალი</a><a href="/practice-areas/family-law" style="color:#E5E7EB;text-decoration:none">საოჯახო სამართალი</a><a href="/practice-areas/real-estate-law" style="color:#E5E7EB;text-decoration:none">უძრავი ქონება</a><a href="/blogs" style="color:#E5E7EB;text-decoration:none">ბლოგი</a>',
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
          ssrHtml: buildCriticalDarkHeroHtml({
            eyebrow: 'BLOGS & INSIGHTS · GLC LAW COMPANY',
            heading: 'სამართლებრივი პუბლიკაციები და ბლოგი | GLC Law Company',
            summary:
              'პრაქტიკული ანალიტიკა, სასამართლო პრეცედენტები და საკანონმდებლო განმარტებები GLC Law Company-ის ადვოკატებისგან.',
            bgColor: '#0C0D0D',
            navLinksHtml: blogs
              .map(
                (b) =>
                  `<a href="/blogs/${b.slug}" style="color:#D3AF37;text-decoration:none;font-weight:500">${escapeHtmlAttr(b.title)}</a>`
              )
              .join(''),
          }),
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

          const siblingBlogLinks = blogs
            .filter((other) => other.slug !== b.slug)
            .map(
              (other) =>
                `<a href="/blogs/${other.slug}" style="color:#E5E7EB;text-decoration:none">${escapeHtmlAttr(other.title)}</a>`
            )
            .join('');

          return {
            outFile: `blogs/${b.slug}.html`,
            canonicalPath: `/blogs/${b.slug}`,
            title: `${b.title} | GLC Law Company`,
            description: b.excerpt,
            ogType: 'article' as const,
            ogImage: b.image.startsWith('/.tempmediaStorage/') ? `/${path.basename(b.image)}` : b.image,
            schema: schemas,
            ssrHtml: buildCriticalDarkHeroHtml({
              eyebrow: `${escapeHtmlAttr(b.category)} · GLC LAW COMPANY`,
              heading: escapeHtmlAttr(b.title),
              summary: escapeHtmlAttr(b.excerpt),
              bgColor: '#0C0D0D',
              navLinksHtml: `<a href="/blogs" style="color:#D3AF37;text-decoration:none;font-weight:600">ყველა პუბლიკაცია</a><a href="/" style="color:#E5E7EB;text-decoration:none">მთავარი</a><a href="/practice-areas/criminal-defense" style="color:#E5E7EB;text-decoration:none">სისხლის სამართალი</a><a href="/practice-areas/family-law" style="color:#E5E7EB;text-decoration:none">საოჯახო სამართალი</a><a href="/practice-areas/real-estate-law" style="color:#E5E7EB;text-decoration:none">უძრავი ქონება</a><a href="/practice-areas/corporate-law" style="color:#E5E7EB;text-decoration:none">კორპორაციული სამართალი</a>${siblingBlogLinks}`,
            }),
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
            '<main style="min-height:100vh;background:#0B0B0D;color:#FAFAFB;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2rem 1.5rem;text-align:center;font-family:\'Inter Tight\',\'Noto Sans Georgian\',sans-serif;box-sizing:border-box"><span style="font-size:0.75rem;letter-spacing:0.28em;text-transform:uppercase;color:#D3AF37;margin-bottom:0.75rem">HTTP 404</span><h1 style="margin:0 0 1rem;font-size:2rem;font-weight:700;color:#FFFFFF">404 - გვერდი ვერ მოიძებნა</h1><p style="margin:0;max-width:28rem;color:#9CA3AF;line-height:1.6">მოთხოვნილი მისამართი არ არსებობს ან გადატანილია.</p><a href="/" style="display:inline-flex;align-items:center;justify-content:center;margin-top:1.5rem;padding:0.875rem 1.5rem;border-radius:0.75rem;background:linear-gradient(180deg,#E8C965 0%,#D3AF37 55%,#BA9524 100%);color:#0B0B0D;font-weight:700;text-decoration:none">მთავარ გვერდზე დაბრუნება</a></main>',
        },
      ];

      for (const spec of routes) {
        const targetPath = path.join(distDir, spec.outFile);
        fs.mkdirSync(path.dirname(targetPath), { recursive: true });
        fs.writeFileSync(targetPath, renderRouteHtml(templateHtml, spec), 'utf-8');
      }

      const homeBlogLinks = blogs
        .map(
          (b) =>
            `<a href="/blogs/${b.slug}" style="color:#E5E7EB;text-decoration:none">${escapeHtmlAttr(b.title)}</a>`
        )
        .join('');

      const homeSsr = buildCriticalDarkHeroHtml({
        eyebrow: 'GLC LAW COMPANY · ADVOCATE GIORGI GUBELADZE',
        heading: 'GLC Law Company | ადვოკატი გიორგი გუბელაძე - ბათუმი და თბილისი',
        summary:
          '21+ წლიანი გამოცდილება სისხლის, სამოქალაქო, ადმინისტრაციულ, ბიზნეს და საოჯახო სამართალში.',
        bgColor: '#0B0B0D',
        navLinksHtml:
          `<a href="/practice-areas/criminal-defense" style="color:#D3AF37;text-decoration:none;font-weight:600">სისხლის სამართალი</a><a href="/practice-areas/family-law" style="color:#E5E7EB;text-decoration:none">საოჯახო სამართალი</a><a href="/practice-areas/real-estate-law" style="color:#E5E7EB;text-decoration:none">უძრავი ქონება</a><a href="/practice-areas/corporate-law" style="color:#E5E7EB;text-decoration:none">კორპორაციული სამართალი</a><a href="/blogs" style="color:#E5E7EB;text-decoration:none">ბლოგი</a>${homeBlogLinks}`,
      });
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
