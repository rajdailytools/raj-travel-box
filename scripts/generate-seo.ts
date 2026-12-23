import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_TOOLS } from '../src/data/toolsRegistry';
import { DISPLAY_CATEGORIES, FEATURED_COUNTRIES } from '../src/data/displayCategories';

const SITE_URL = 'https://rajtravelbox.online';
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

  // Core published pages
  addRoute('/', 'daily', '1.0');
  addRoute('/all-tools', 'weekly', '0.9');
  addRoute('/categories', 'weekly', '0.9');
  addRoute('/countries', 'weekly', '0.8');
  addRoute('/destinations', 'weekly', '0.8');
  addRoute('/travel-guides', 'weekly', '0.8');

  // Trust & legal pages
  addRoute('/about', 'monthly', '0.5');
  addRoute('/contact', 'monthly', '0.5');
  addRoute('/privacy-policy', 'yearly', '0.3');
  addRoute('/terms-and-conditions', 'yearly', '0.3');
  addRoute('/disclaimer', 'yearly', '0.3');

  // All published category pages
  for (const cat of DISPLAY_CATEGORIES) {
    addRoute(`/categories/${cat.slug}`, 'weekly', '0.8');
  }

  // All published featured country pages (matches CountryDetailPage canonicalPath)
  for (const country of FEATURED_COUNTRIES) {
    addRoute(`/country/${country.slug}/`, 'weekly', '0.8');
  }

  // All published live tool pages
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
    `[generate-seo] Generated sitemap.xml (${entries.length} URLs: ${ALL_TOOLS.length} tools, ${DISPLAY_CATEGORIES.length} categories, ${FEATURED_COUNTRIES.length} countries) and robots.txt`,
  );
}

generateSeoFiles();
