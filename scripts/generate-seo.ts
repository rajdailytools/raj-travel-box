import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_TOOLS } from '../src/data/toolsRegistry';
import { DISPLAY_CATEGORIES } from '../src/data/displayCategories';
import { EDUCATIONAL_GUIDES } from '../src/data/guidesData';

const SITE_URL = 'https://www.rajtravelbox.online';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(entries: SitemapEntry[]): string {
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const entry of entries) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
    lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
    lines.push(`    <priority>${entry.priority}</priority>`);
    lines.push('  </url>');
  }

  lines.push('</urlset>');
  lines.push('');
  return lines.join('\n');
}

function buildRobotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /saved',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

function generateSeoFiles(): void {
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const addRoute = (
    routePath: string,
    changefreq: SitemapEntry['changefreq'],
    priority: string,
  ) => {
    const loc = `${SITE_URL}${routePath}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod: today, changefreq, priority });
  };

  // Core published pages (standalone /countries & /country/* removed)
  addRoute('/', 'daily', '1.0');
  addRoute('/all-tools', 'weekly', '0.9');
  addRoute('/categories', 'weekly', '0.9');
  addRoute('/guides/', 'weekly', '0.9');
  addRoute('/destinations', 'weekly', '0.8');

  // Trust, Founder & Legal pages
  addRoute('/about/', 'monthly', '0.7');
  addRoute('/about-founder/', 'monthly', '0.8');
  addRoute('/contact/', 'monthly', '0.6');
  addRoute('/privacy-policy', 'yearly', '0.3');
  addRoute('/terms-and-conditions', 'yearly', '0.3');
  addRoute('/disclaimer', 'yearly', '0.3');

  // All 15 approved published category pages
  for (const cat of DISPLAY_CATEGORIES) {
    addRoute(`/categories/${cat.slug}`, 'weekly', '0.8');
  }

  // All 20 educational travel planning guides
  for (const guide of EDUCATIONAL_GUIDES) {
    addRoute(`/guides/${guide.slug}`, 'monthly', '0.75');
  }

  // All 105 live tool pages
  for (const tool of ALL_TOOLS) {
    addRoute(`/tools/${tool.slug}`, 'monthly', tool.isPopular ? '0.85' : '0.75');
  }

  const sitemapXml = buildSitemapXml(entries);
  const robotsTxt = buildRobotsTxt();

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

  if (fs.existsSync(DIST_DIR)) {
    fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  }

  console.log(
    `[generate-seo] Generated sitemap.xml (${entries.length} URLs: ${ALL_TOOLS.length} tools, ${DISPLAY_CATEGORIES.length} categories, ${EDUCATIONAL_GUIDES.length} guides) and robots.txt`,
  );
}

generateSeoFiles();
