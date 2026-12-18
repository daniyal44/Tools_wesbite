#!/usr/bin/env node
/**
 * Audits tool icon references against the repository layout.
 * Run from the Leadtools directory: node scripts/audit-icons.mjs
 */
import { readFile, readdir, access, stat } from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const TOOLS_DIR = path.join(ROOT, 'src', 'tools');
const ICON_ROOTS = [path.join(ROOT, 'icons'), path.join(ROOT, 'public', 'icons')];

async function walk(dir, ext = '.definition.ts', out = []) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walk(full, ext, out);
    else if (e.name.endsWith(ext)) out.push(full);
  }
  return out;
}

const defs = await walk(TOOLS_DIR);
const rows = [];
const missing = [];
const hashes = new Map();
let atPrefixed = 0;

for (const file of defs) {
  const src = await readFile(file, 'utf8');
  const iconMatch = /icon:\s*['"]([^'"]+)['"]/.exec(src);
  const slug = /slug:\s*['"]([^'"]+)['"]/.exec(src)?.[1] ?? path.basename(file, '.definition.ts');
  const category = /category:\s*['"]([^'"]+)['"]/.exec(src)?.[1] ?? 'unknown';
  const icon = iconMatch?.[1] ?? '';
  if (icon.startsWith('@/')) atPrefixed++;
  const rel = icon.replace(/^@\//, '').replace(/^\//, '');
  let found = null;
  for (const root of ICON_ROOTS) {
    const candidate = path.join(root, rel.replace(/^icons\//, ''));
    try { await access(candidate); found = candidate; break; } catch {}
  }
  if (!found) missing.push({ slug, category, icon });
  else {
    const content = await readFile(found);
    const hash = crypto.createHash('sha1').update(content).digest('hex');
    if (!hashes.has(hash)) hashes.set(hash, []);
    hashes.get(hash).push(slug);
  }
  rows.push({ slug, category, icon, found: !!found });
}

const dupGroups = [...hashes.entries()].filter(([, slugs]) => slugs.length > 1);
const dupFiles = dupGroups.reduce((n, [, slugs]) => n + slugs.length, 0);

console.log(JSON.stringify({
  definitions: defs.length,
  atPrefixedIconPaths: atPrefixed,
  missingIcons: missing.length,
  existingUniqueHashes: hashes.size,
  duplicateHashGroups: dupGroups.length,
  toolsSharingDuplicateIcons: dupFiles,
}, null, 2));
if (missing.length) console.log('Missing examples:', missing.slice(0, 25));
console.log('Duplicate examples:', dupGroups.slice(0, 8).map(([h, s]) => ({ hash: h.slice(0, 8), count: s.length, slugs: s.slice(0, 6) })));
