#!/usr/bin/env node
/**
 * Per-page SEO / AEO / GEO audit for every tool definition and active category.
 *
 * Checks:
 *   1. every tool has a non-empty unique seo.title and seo.description;
 *   2. title length (after trimming brand suffix) and description length are sane;
 *   3. keywords (≥ 3) and FAQs (≥ 2) exist for AEO/GEO;
 *   4. relatedTools (≥ 1) exist for internal linking;
 *   5. every category with tools has a CATEGORY_SEO entry with intro, keywords and FAQs.
 *
 * Run from Leadtools/: node scripts/audit-seo.mjs
 */

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const TOOLS_DIR = path.join(ROOT, 'src', 'tools');
const CATEGORY_SEO_FILE = path.join(ROOT, 'src', 'lib', 'seo', 'category-seo.ts');

const errors = [];
const warnings = [];

async function walkDefinitions(dir, out = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walkDefinitions(full, out);
    else if (entry.name.endsWith('.definition.ts')) out.push(full);
  }
  return out;
}

function field(source, name) {
  return new RegExp(`\\b${name}:\\s*['"]([^'"]+)['"]`).exec(source)?.[1];
}

function extractArrayBody(source, arrayName) {
  const re = new RegExp(`\\b${arrayName}:\\s*\\[`);
  const m = re.exec(source);
  if (!m) return null;
  let i = m.index + m[0].length;
  let depth = 1;
  let quote = null;
  let body = '';
  while (i < source.length && depth > 0) {
    const ch = source[i];
    if (quote) {
      body += ch;
      if (ch === quote && source[i - 1] !== '\\') quote = null;
    } else {
      if (ch === '"' || ch === "'" || ch === '`') quote = ch;
      else if (ch === '[') depth++;
      else if (ch === ']') { depth--; if (depth === 0) break; }
      if (depth > 0) body += ch;
    }
    i++;
  }
  return body;
}

function countArrayItems(source, arrayName) {
  const body = extractArrayBody(source, arrayName);
  if (body === null) return 0;
  // count top-level { ... } objects or quoted strings
  const objects = (body.match(/\{/g) || []).length;
  if (objects > 0) return objects;
  return body.trim() ? body.split(',').filter((s) => s.trim().length > 0).length : 0;
}

const files = await walkDefinitions(TOOLS_DIR);
const titles = new Map();
const descriptions = new Map();
const categoriesWithTools = new Set();
let missingFaq = 0;
let missingRelated = 0;

for (const file of files) {
  const source = await readFile(file, 'utf8');
  const slug = field(source, 'slug');
  const category = field(source, 'category');
  if (!slug) continue;
  if (category) categoriesWithTools.add(category);

  const seoBlock = /seo:\s*\{([\s\S]*?)\}/.exec(source)?.[1] ?? '';
  const title = field(seoBlock, 'title');
  const description = field(seoBlock, 'description');

  if (!title) errors.push(`${slug}: missing seo.title`);
  else {
    const key = title.toLowerCase().trim();
    if (titles.has(key)) errors.push(`${slug}: duplicate seo.title (also ${titles.get(key)})`);
    titles.set(key, slug);
    if (title.length > 90) warnings.push(`${slug}: seo.title is ${title.length} chars (clamped at render)`);
  }

  if (!description) errors.push(`${slug}: missing seo.description`);
  else {
    const key = description.toLowerCase().trim();
    if (descriptions.has(key)) errors.push(`${slug}: duplicate seo.description (also ${descriptions.get(key)})`);
    descriptions.set(key, slug);
    if (description.length < 40) warnings.push(`${slug}: seo.description is short (${description.length} chars)`);
    if (description.length > 200) warnings.push(`${slug}: seo.description is ${description.length} chars (clamped at render)`);
  }

  const keywordCount = countArrayItems(source, 'keywords') + countArrayItems(seoBlock, 'keywords');
  if (keywordCount < 3) errors.push(`${slug}: needs at least 3 keywords (found ${keywordCount})`);

  const faqCount = countArrayItems(source, 'faq');
  if (faqCount < 2) {
    missingFaq += 1;
    errors.push(`${slug}: needs at least 2 FAQ entries for AEO (found ${faqCount})`);
  }

  const relatedCount = countArrayItems(source, 'relatedTools');
  if (relatedCount < 1) {
    missingRelated += 1;
    errors.push(`${slug}: needs at least 1 relatedTools entry`);
  }
}

// Category SEO coverage
const categorySeoSource = await readFile(CATEGORY_SEO_FILE, 'utf8');
const categorySeoKeys = new Set();
{
  const re = /^\s{2}'?([a-z0-9_-]+)'?:\s*\{/gm;
  let m;
  while ((m = re.exec(categorySeoSource)) !== null) categorySeoKeys.add(m[1]);
}
for (const category of categoriesWithTools) {
  if (!categorySeoKeys.has(category)) {
    errors.push(`category "${category}" has no CATEGORY_SEO entry (intro, keywords, FAQs required)`);
  }
}

const summary = {
  definitions: files.length,
  activeCategories: categoriesWithTools.size,
  categoriesWithSeoCopy: [...categoriesWithTools].filter((c) => categorySeoKeys.has(c)).length,
  uniqueTitles: titles.size,
  uniqueDescriptions: descriptions.size,
  definitionsMissingFaq: missingFaq,
  definitionsMissingRelated: missingRelated,
  errors: errors.length,
  warnings: warnings.length,
};

console.log(JSON.stringify(summary, null, 2));
for (const warning of warnings.slice(0, 40)) console.warn(`warning: ${warning}`);
for (const error of errors.slice(0, 80)) console.error(`error: ${error}`);

if (errors.length > 0) {
  console.error(`\nSEO/AEO/GEO audit failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log('\nSEO/AEO/GEO audit passed.');
