/**
 * audit-tool-titles.mjs
 *
 * Read-only measurement of tool titles against the ~60 character SERP limit.
 *
 *   node scripts/audit-tool-titles.mjs          # summary + examples
 *   node scripts/audit-tool-titles.mjs --list   # every title over the limit
 *
 * Exits 1 if any title is still over the limit after `clampTitle`, so it can be
 * used as a check. Nothing is written to disk.
 *
 * `clampTitle` below is a plain-JS mirror of the one in `src/lib/seo/meta.ts`
 * (that module is TypeScript and cannot be imported without a loader). Keep the
 * two in sync if the rule changes.
 */

import fs from 'node:fs';
import path from 'node:path';

const MAX = 60;
const showList = process.argv.includes('--list');
const root = process.cwd();

const TITLE_SEPARATOR = /(\s+[|—–-]\s+)/;

function clampTitle(input, max = MAX) {
  const clean = input.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;

  const tokens = clean.split(TITLE_SEPARATOR);
  for (let count = tokens.length - 2; count >= 1; count -= 2) {
    const candidate = tokens.slice(0, count).join('').trim();
    if (candidate.length <= max) return candidate;
  }

  let withoutParens = tokens[0];
  while (/\([^()]*\)\s*$/.test(withoutParens)) {
    withoutParens = withoutParens.replace(/\s*\([^()]*\)\s*$/, '').trim();
    if (withoutParens.length <= max) return withoutParens;
  }

  const cut = withoutParens.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  const body = lastSpace > 30 ? cut.slice(0, lastSpace) : cut;
  return body.replace(/[.,;:!?—–-]+$/, '').trim();
}

/* Collect definition files (plus the inline AI tool in ai_powered_utilities). */
const toolsDir = path.join(root, 'src', 'tools');
if (!fs.existsSync(toolsDir)) {
  console.error(`No src/tools directory in ${root} — run from the project root.`);
  process.exit(1);
}

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.definition.ts')) {
      files.push(full);
    } else if (entry.name === 'index.ts' && dir.endsWith('ai_powered_utilities')) {
      files.push(full);
    }
  }
})(toolsDir);

/* A definition's SEO title is the first `title: '...'` in the file. */
const TITLE_RE = /^\s+title:\s*'((?:[^'\\]|\\.)*)'/m;
const ESCAPES = { "\\'": "'", '\\\\': '\\', '\\n': ' ', '\\t': ' ' };

const rows = [];
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const match = src.match(TITLE_RE);
  if (!match) continue;
  const raw = match[1].replace(/\\['\\nt]/g, (m) => ESCAPES[m] ?? ' ');
  rows.push({
    rel: path.relative(root, file),
    raw,
    clamped: clampTitle(raw),
  });
}

const over = rows.filter((r) => r.raw.length > MAX);
const stillOver = rows.filter((r) => r.clamped.length > MAX);
const avg = (list) =>
  list.length ? Math.round(list.reduce((s, r) => s + r.raw.length, 0) / list.length) : 0;
const avgClamped = (list) =>
  list.length ? Math.round(list.reduce((s, r) => s + r.clamped.length, 0) / list.length) : 0;

console.log(`files scanned .......... ${files.length}`);
console.log(`titles found ........... ${rows.length}`);
console.log(`over ${MAX} chars ........ ${over.length}`);
console.log(`over ${MAX} after clamp .. ${stillOver.length}`);
console.log(`avg length (all) ....... ${avg(rows)} -> ${avgClamped(rows)}`);
console.log(`longest before ......... ${Math.max(0, ...rows.map((r) => r.raw.length))}`);
console.log(`longest after .......... ${Math.max(0, ...rows.map((r) => r.clamped.length))}`);

const examples = (over.length ? over : rows).slice(0, 5);
if (examples.length) {
  console.log('\nexamples:');
  for (const r of examples) {
    console.log(`  ${r.raw.length} -> ${r.clamped.length}  ${r.clamped}`);
    console.log(`           was: ${r.raw}`);
  }
}

if (showList) {
  console.log('\nall titles over the limit (before -> after):');
  for (const r of over) {
    console.log(`${r.raw.length} -> ${r.clamped.length}  ${r.rel}`);
    console.log(`   ${r.clamped}`);
  }
}

if (stillOver.length) {
  console.log('\nSTILL OVER THE LIMIT:');
  for (const r of stillOver) console.log(`  ${r.clamped.length}  ${r.rel}: ${r.clamped}`);
  process.exit(1);
}

console.log('\nOK — every title is within the limit after clampTitle.');
