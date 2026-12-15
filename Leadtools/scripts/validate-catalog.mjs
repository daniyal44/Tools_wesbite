#!/usr/bin/env node
/**
 * Catalogue integrity check used by CI and by `npm run check:catalog`.
 *
 * Verifies, without a build:
 *   1. every tool definition imported by a category index resolves to a file;
 *   2. every definition has a unique slug, id and component path;
 *   3. every registered slug has an entry in the lazy component map, so the
 *      route renders a real interface instead of the maintenance notice;
 *   4. no component-map entry points at a missing file;
 *   5. categories referenced by definitions exist in the category registry.
 *
 * Exits with a non-zero status when a check fails, so it can gate a deploy.
 */

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const TOOLS_DIR = path.join(ROOT, 'src', 'tools');
const COMPONENT_MAP = path.join(ROOT, 'src', 'lib', 'tools', 'component-map.tsx');
const CATEGORIES_FILE = path.join(ROOT, 'src', 'lib', 'tools', 'categories.ts');

const errors = [];
const warnings = [];

async function readText(file) {
  return readFile(file, 'utf8');
}

async function listCategoryDirs() {
  const entries = await readdir(TOOLS_DIR, { withFileTypes: true });
  return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
}

function extractImportMap(source) {
  const map = new Map();
  const regex = /import\s*\{([^}]+)\}\s*from\s*'\.\/([\w.-]+?)\.definition'/g;
  let match;
  while ((match = regex.exec(source)) !== null) {
    const identifiers = match[1]
      .split(',')
      .map((value) => value.trim().split(/\s+as\s+/).pop())
      .filter(Boolean);
    const file = `${match[2]}.definition.ts`;
    for (const identifier of identifiers) map.set(identifier, file);
  }
  return map;
}

function extractField(source, field) {
  const regex = new RegExp(`\\b${field}:\\s*'([^']+)'`);
  return regex.exec(source)?.[1];
}

const categoryNames = new Set();
const categoriesSource = await readText(CATEGORIES_FILE);
{
  const blockRegex = /^\s{2}'?([a-z0-9_-]+)'?:\s*\{/gm;
  let match;
  while ((match = blockRegex.exec(categoriesSource)) !== null) {
    categoryNames.add(match[1]);
  }
}

const tools = [];
const seenSlugs = new Map();
const seenIds = new Map();
const seenComponents = new Map();

const dirs = await listCategoryDirs();
for (const dir of dirs) {
  const indexPath = path.join(TOOLS_DIR, dir, 'index.ts');
  let source;
  try {
    source = await readText(indexPath);
  } catch {
    continue; // category directory with shared components only
  }

  if (!/registerTools\s*\(/.test(source)) continue;

  const importMap = extractImportMap(source);
  if (importMap.size === 0) {
    warnings.push(`${dir}/index.ts calls registerTools but imports no definitions`);
    continue;
  }

  for (const [identifier, definitionFile] of importMap) {
    const filePath = path.join(TOOLS_DIR, dir, definitionFile);
    let definitionSource;
    try {
      definitionSource = await readText(filePath);
    } catch {
      errors.push(`${dir}/index.ts imports ${identifier} from missing ${definitionFile}`);
      continue;
    }

    const slug = extractField(definitionSource, 'slug');
    const id = extractField(definitionSource, 'id');
    const component = extractField(definitionSource, 'component');
    const category = extractField(definitionSource, 'category');

    if (!slug) {
      errors.push(`${dir}/${definitionFile} has no slug`);
      continue;
    }
    if (!id) errors.push(`${dir}/${definitionFile} has no id`);
    if (!component) errors.push(`${dir}/${definitionFile} has no component path`);

    if (seenSlugs.has(slug)) {
      errors.push(`duplicate slug "${slug}" in ${dir}/${definitionFile} and ${seenSlugs.get(slug)}`);
    } else {
      seenSlugs.set(slug, `${dir}/${definitionFile}`);
    }

    if (id) {
      if (seenIds.has(id)) {
        errors.push(`duplicate id "${id}" in ${dir}/${definitionFile} and ${seenIds.get(id)}`);
      } else {
        seenIds.set(id, `${dir}/${definitionFile}`);
      }
    }

    if (component) {
      if (seenComponents.has(component)) {
        warnings.push(`component path "${component}" reused by ${slug} and ${seenComponents.get(component)}`);
      } else {
        seenComponents.set(component, slug);
      }
    }

    if (category && !categoryNames.has(category)) {
      errors.push(`"${slug}" declares unknown category "${category}"`);
    }

    tools.push({ slug, id, component, category, file: `${dir}/${definitionFile}` });
  }
}

// ── Component map coverage ────────────────────────────────────────────────
const mapSource = await readText(COMPONENT_MAP);
const mapEntries = new Map();
{
  const regex = /'([a-z0-9-]+)':\s*dynamic\(\(\)\s*=>\s*import\('@\/([^']+)'\)/g;
  let match;
  while ((match = regex.exec(mapSource)) !== null) {
    mapEntries.set(match[1], match[2]);
  }
}

for (const tool of tools) {
  if (!mapEntries.has(tool.slug)) {
    errors.push(`no component-map entry for slug "${tool.slug}" (${tool.file})`);
  }
}

for (const [slug, modulePath] of mapEntries) {
  const absolute = path.join(ROOT, 'src', `${modulePath}.tsx`);
  try {
    await readText(absolute);
  } catch {
    errors.push(`component-map entry "${slug}" points at missing file src/${modulePath}.tsx`);
  }
  if (!seenSlugs.has(slug)) {
    warnings.push(`component-map entry "${slug}" has no registered definition`);
  }
}

// ── Report ────────────────────────────────────────────────────────────────
const summary = {
  registeredTools: tools.length,
  componentMapEntries: mapEntries.size,
  categoriesWithTools: new Set(tools.map((tool) => tool.category)).size,
  errors: errors.length,
  warnings: warnings.length,
};

console.log(JSON.stringify(summary, null, 2));

for (const warning of warnings) console.warn(`warning: ${warning}`);
for (const error of errors) console.error(`error: ${error}`);

if (errors.length > 0) {
  console.error(`\nCatalogue validation failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log('\nCatalogue validation passed.');
