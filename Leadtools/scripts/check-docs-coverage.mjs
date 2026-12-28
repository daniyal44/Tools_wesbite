#!/usr/bin/env node
/**
 * check-docs-coverage.mjs
 * -------------------------------------------------------------
 * Verifies that every tool definition has a generated Markdown doc in
 * docs/tools/<category>/<slug>.md and in the flat docs/tools/_by-slug/<slug>.md
 * mirror, and that no duplicate slugs exist.
 *
 * Run: node scripts/check-docs-coverage.mjs
 * Exit code 0 = pass, 1 = problems found.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const TOOLS_DIR = join(ROOT, 'src', 'tools');
const DOCS_DIR = join(ROOT, 'docs', 'tools');

function findDefinitions(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...findDefinitions(full));
    else if (entry.endsWith('.definition.ts')) out.push(full);
  }
  return out;
}

function slugFromSource(file) {
  const src = readFileSync(file, 'utf8');
  const slug = src.match(/\bslug:\s*['"]([^'"]+)['"]/);
  const category = src.match(/\bcategory:\s*['"]([^'"]+)['"]/);
  return {
    slug: slug ? slug[1] : null,
    category: category ? category[1] : null,
  };
}

function walkMarkdown(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walkMarkdown(full, out);
    else if (entry.endsWith('.md')) out.push(full);
  }
  return out;
}

const problems = [];
const definitions = findDefinitions(TOOLS_DIR);
const slugs = new Map();

for (const file of definitions) {
  const { slug, category: declaredCategory } = slugFromSource(file);
  if (!slug) {
    problems.push(`No slug found in ${relative(ROOT, file)}`);
    continue;
  }
  if (slugs.has(slug)) {
    problems.push(`Duplicate slug "${slug}": ${slugs.get(slug)} and ${relative(ROOT, file)}`);
    continue;
  }
  slugs.set(slug, file);

  const folderCategory = relative(TOOLS_DIR, dirname(file)).split(/[\\/]/)[0];
  const category = declaredCategory || folderCategory;
  const categoryDoc = join(DOCS_DIR, category, `${slug}.md`);
  const flatDoc = join(DOCS_DIR, '_by-slug', `${slug}.md`);

  if (!existsSync(categoryDoc)) problems.push(`Missing category doc: ${relative(ROOT, categoryDoc)}`);
  if (!existsSync(flatDoc)) problems.push(`Missing flat doc: ${relative(ROOT, flatDoc)}`);
}

for (const file of walkMarkdown(join(DOCS_DIR, '_by-slug'))) {
  const slug = file.split(/[\\/]/).pop().replace(/\.md$/, '');
  if (!slugs.has(slug)) problems.push(`Orphan flat doc (no definition): ${relative(ROOT, file)}`);
}

if (problems.length) {
  console.error(`Docs coverage: ${problems.length} problem(s)`);
  for (const p of problems) console.error(` - ${p}`);
  process.exit(1);
}

console.log(`Docs coverage OK: ${slugs.size} tools, category docs + flat mirror verified.`);
