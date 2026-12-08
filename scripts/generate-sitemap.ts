import path from 'path';
import { syncSitemaps } from './sitemapGenerator.ts';

const rootDir = path.resolve(import.meta.dirname, '..');
const result = syncSitemaps(rootDir, {
  writePublic: true,
  writeDist: true,
});

console.log(`Synchronized ${result.entries.length} canonical URLs to sitemap.xml:`);
for (const entry of result.entries) {
  console.log(`  - ${entry.loc} (lastmod: ${entry.lastmod}, priority: ${entry.priority})`);
}
