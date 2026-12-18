#!/usr/bin/env node
/**
 * Validates the per-tool icon system.
 *
 * Checks:
 *   1. every definition has an `icon` starting with `/icons/` (no `@/icons/` legacy paths);
 *   2. the referenced SVG exists under `public/`;
 *   3. no two tool definitions share the same icon content (placeholders are caught here);
 *   4. every category with tools has a category icon at public/icons/<category>/<category>.svg;
 *   5. referenced SVG files are non-empty well-formed-ish <svg> documents.
 *
 * Exits non-zero on any error. Run from Leadtools/: node scripts/validate-icons.mjs
 */

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const TOOLS_DIR = path.join(ROOT, 'src', 'tools');
const PUBLIC_DIR = path.join(ROOT, 'public');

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

function parseField(source, field) {
  return new RegExp(`\\b${field}:\\s*['"]([^'"]+)['"]`).exec(source)?.[1];
}

async function fileExists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

const files = await walkDefinitions(TOOLS_DIR);
const seenSlug = new Map();
const hashes = new Map();
const categoriesWithTools = new Set();

for (const file of files) {
  const source = await readFile(file, 'utf8');
  const slug = parseField(source, 'slug');
  const category = parseField(source, 'category');
  const icon = parseField(source, 'icon');

  if (!slug) {
    errors.push(`${path.relative(ROOT, file)}: missing slug`);
    continue;
  }
  if (!icon) {
    errors.push(`${slug}: missing icon field`);
    continue;
  }
  if (icon.startsWith('@/icons/')) {
    errors.push(`${slug}: legacy '@/' icon path "${icon}" — run scripts/generate-real-icons.mjs`);
    continue;
  }
  if (!icon.startsWith('/icons/')) {
    errors.push(`${slug}: icon "${icon}" must be a public '/icons/...svg' path`);
    continue;
  }
  if (!icon.endsWith('.svg')) {
    errors.push(`${slug}: icon "${icon}" must end in .svg`);
  }
  if (!category) {
    errors.push(`${slug}: missing category`);
  } else {
    categoriesWithTools.add(category);
  }

  if (seenSlug.has(slug)) {
    errors.push(`duplicate slug "${slug}" in ${seenSlug.get(slug)} and ${path.relative(ROOT, file)}`);
  } else {
    seenSlug.set(slug, path.relative(ROOT, file));
  }

  const absolute = path.join(PUBLIC_DIR, icon);
  if (!(await fileExists(absolute))) {
    errors.push(`${slug}: icon file missing at public${icon}`);
    continue;
  }
  const content = await readFile(absolute, 'utf8');
  if (content.trim().length < 40 || !/<svg[\s>]/i.test(content)) {
    errors.push(`${slug}: icon file public${icon} does not look like a valid SVG`);
  }
  const hash = crypto.createHash('sha1').update(content).digest('hex');
  if (!hashes.has(hash)) hashes.set(hash, []);
  hashes.get(hash).push(slug);
}

for (const [hash, slugs] of hashes) {
  if (slugs.length > 1) {
    errors.push(`duplicate icon content (${hash.slice(0, 8)}): ${slugs.join(', ')}`);
  }
}

for (const category of categoriesWithTools) {
  const iconPath = path.join(PUBLIC_DIR, 'icons', category, `${category}.svg`);
  if (!(await fileExists(iconPath))) {
    warnings.push(`missing category icon public/icons/${category}/${category}.svg (ToolIcon will fall back)`);
  }
}

const summary = {
  definitions: files.length,
  categoriesWithTools: categoriesWithTools.size,
  uniqueIconHashes: hashes.size,
  errors: errors.length,
  warnings: warnings.length,
};

console.log(JSON.stringify(summary, null, 2));
for (const warning of warnings) console.warn(`warning: ${warning}`);
for (const error of errors) console.error(`error: ${error}`);

if (errors.length > 0) {
  console.error(`\nIcon validation failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log('\nIcon validation passed.');
