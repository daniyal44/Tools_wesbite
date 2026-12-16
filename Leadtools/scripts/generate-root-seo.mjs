#!/usr/bin/env node
/**
 * Synchronises the repository-root legacy `sitemap.xml` and `robots.txt` with
 * the data the deployed Next.js app serves from `src/app/sitemap.ts` and
 * `src/app/robots.ts`.
 *
 * Run from anywhere:
 *   node Leadtools/scripts/generate-root-seo.mjs
 *
 * Outputs:
 *   ../sitemap.xml   (canonical-only, active categories, registered tools, AI directory)
 *   ../robots.txt    (matches the dynamic /robots.txt response)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(APP_ROOT, '..');
const SITE = 'https://leadtools.netlify.app';

// ── Tools from registry definitions ──────────────────────────────────────────
function readToolDefinitions() {
  const toolsDir = path.join(APP_ROOT, 'src', 'tools');
  const tools = [];

  for (const dir of fs.readdirSync(toolsDir, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const indexFile = path.join(toolsDir, dir.name, 'index.ts');
    if (!fs.existsSync(indexFile)) continue;
    const index = fs.readFileSync(indexFile, 'utf8');
    if (!/registerTools\s*\(/.test(index)) continue;

    const files = [...index.matchAll(/from\s+'\.\/([\w.-]+?)\.definition'/g)].map(
      (match) => `${match[1]}.definition.ts`
    );
    for (const file of files) {
      const definitionPath = path.join(toolsDir, dir.name, file);
      if (!fs.existsSync(definitionPath)) continue;
      const source = fs.readFileSync(definitionPath, 'utf8');
      const slug = /\bslug:\s*'([^']+)'/.exec(source)?.[1];
      const category = /\bcategory:\s*'([^']+)'/.exec(source)?.[1] ?? dir.name;
      if (slug) tools.push({ slug, category });
    }
  }

  return tools;
}

// ── AI directory from database.ts / categories.ts ───────────────────────────
function readAiDirectory() {
  const dbSource = fs.readFileSync(
    path.join(APP_ROOT, 'src', 'lib', 'ai-directory', 'database.ts'),
    'utf8'
  );
  const entries = [];
  const blockRegex = /\{\s*id:\s*'[^']+',[\s\S]*?slug:\s*'([^']+)',[\s\S]*?name:\s*'([^']+)'/g;
  for (const match of dbSource.matchAll(blockRegex)) {
    entries.push({ name: match[2], slug: match[1] });
  }
  // Match AI_TOOLS_DATABASE: dedupe by name, keep first occurrence.
  const seenNames = new Set();
  const tools = entries.filter((entry) => {
    if (seenNames.has(entry.name)) return false;
    seenNames.add(entry.name);
    return true;
  });

  const catSource = fs.readFileSync(
    path.join(APP_ROOT, 'src', 'lib', 'ai-directory', 'categories.ts'),
    'utf8'
  );
  const categories = [...catSource.matchAll(/^\s{4}slug:\s*'([^']+)',/gm)].map(
    (match) => match[1]
  );

  return { tools, categories };
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const tools = readToolDefinitions();
const activeCategories = [...new Set(tools.map((tool) => tool.category))].sort();
const ai = readAiDirectory();

const staticPages = [
  '',
  '/tools',
  '/categories',
  '/ai-tools',
  '/ai-tools/categories',
  '/sitemap',
  '/resources',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/badges',
  '/activity',
];

function urlEntry(loc, priority, changefreq) {
  return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  '',
  '  <!-- 1. CORE PLATFORM & DISCOVERY HUBS -->',
  ...staticPages.map((route) =>
    urlEntry(`${SITE}${route}`, route === '' ? '1.0' : '0.6', 'weekly')
  ),
  '',
  `  <!-- 2. TOOL CATEGORY DIRECTORIES (${activeCategories.length} CATEGORIES) -->`,
  ...activeCategories.map((category) => urlEntry(`${SITE}/tools/${category}`, '0.8', 'weekly')),
  '',
  `  <!-- 3. CLIENT-SIDE WEB UTILITIES (${tools.length} IN-BROWSER TOOLS) -->`,
  ...[...tools]
    .sort((a, b) => (a.category === b.category ? a.slug.localeCompare(b.slug) : a.category.localeCompare(b.category)))
    .map((tool) => urlEntry(`${SITE}/tools/${tool.category}/${tool.slug}`, '0.75', 'monthly')),
  '',
  `  <!-- 4. AI DIRECTORY CATEGORIES (${ai.categories.length} CATEGORIES) -->`,
  ...[...ai.categories].sort().map((category) => urlEntry(`${SITE}/ai-tools/${category}`, '0.7', 'monthly')),
  '',
  `  <!-- 5. AI TOOLS DATABASE (${ai.tools.length} CURATED AI TOOLS) -->`,
  ...[...ai.tools].sort((a, b) => a.slug.localeCompare(b.slug)).map((tool) => urlEntry(`${SITE}/ai-tools/tool/${tool.slug}`, '0.6', 'monthly')),
  '',
  '</urlset>',
  '',
];

fs.writeFileSync(path.join(REPO_ROOT, 'sitemap.xml'), lines.join('\n'), 'utf8');

const robots = `# robots.txt for LEADTOOLS (${SITE})
# Mirrors the dynamic route in Leadtools/src/app/robots.ts.

User-agent: *
Allow: /
Disallow: /api/
Disallow: /*?q=

User-agent: Googlebot-Image
Allow: /images/
Allow: /badge.svg
Allow: /Leadtools_tab_logo.png

Sitemap: ${SITE}/sitemap.xml
Sitemap: ${SITE}/feed.xml
`;

fs.writeFileSync(path.join(REPO_ROOT, 'robots.txt'), robots, 'utf8');

console.log(
  `Wrote root sitemap.xml (${staticPages.length} static, ${activeCategories.length} categories, ${tools.length} tools, ${ai.categories.length} AI categories, ${ai.tools.length} AI profiles) and robots.txt.`
);
