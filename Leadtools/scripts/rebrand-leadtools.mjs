#!/usr/bin/env node
/**
 * One-shot rebrand codemod: replaces the retired storefront brand with
 * LEADTOOLS inside source files, and rewrites the retired host.
 *
 * Run once after a clone that still contains the old name:
 *
 *     node scripts/rebrand-leadtools.mjs --dry-run
 *     node scripts/rebrand-leadtools.mjs
 *
 * Files that must keep the old name for migration purposes are listed in
 * SKIP: `src/lib/site.ts` (render-time normaliser) and `src/lib/storage.ts`
 * (legacy storage-key fallback). Re-running the script is safe; it reports
 * "0 files changed" when there is nothing left to replace.
 */

import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(process.cwd(), 'src');
const dryRun = process.argv.includes('--dry-run');

const SKIP = new Set(
  ['lib/site.ts', 'lib/storage.ts'].map((relative) => path.resolve(ROOT, relative))
);

const TEXT_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.md', '.json', '.css']);

const RULES = [
  // Host first: it appears inside seo canonicals and sample text.
  [/https?:\/\/leadtools\.netlify\.app/gi, 'https://leadtools.netlify.app'],
  // Then the brand, longest variants first so "leadtools Tools" does not become
  // "LEADTOOLS Tools".
  [/leadtools\s+Tools/g, 'LEADTOOLS'],
  [/leadtools/g, 'LEADTOOLS'],
  [/leadtools/g, 'LEADTOOLS'],
];

async function collect(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue;
      files.push(...(await collect(full)));
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

function rebrand(text) {
  let output = text;
  for (const [pattern, replacement] of RULES) {
    output = output.replace(pattern, replacement);
  }
  return output;
}

const files = await collect(ROOT);
let changed = 0;
let replacements = 0;

for (const file of files) {
  if (SKIP.has(file)) continue;

  const info = await stat(file);
  if (!info.isFile()) continue;

  const original = await readFile(file, 'utf8');
  const updated = rebrand(original);
  if (updated === original) continue;

  changed += 1;
  const before = original.match(/leadtools/gi)?.length ?? 0;
  replacements += before;

  if (dryRun) {
    console.log(`would rewrite ${path.relative(process.cwd(), file)} (${before} occurrence${before === 1 ? '' : 's'})`);
  } else {
    await writeFile(file, updated, 'utf8');
    console.log(`rewrote ${path.relative(process.cwd(), file)} (${before} occurrence${before === 1 ? '' : 's'})`);
  }
}

console.log(
  `\n${dryRun ? 'Dry run' : 'Rebrand'} complete: ${changed} file(s), ${replacements} occurrence(s).`
);
if (changed > 0) {
  console.log('Next: run `npm run check:banned-strings` to confirm nothing was missed.');
}
