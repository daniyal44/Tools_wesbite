#!/usr/bin/env node
/**
 * Guards the rebrand: fails when the retired brand or host appears anywhere in
 * shipped source, public assets or configuration.
 *
 * Some files legitimately mention the old name:
 *   - src/lib/site.ts        render-time normaliser for stored copy
 *   - src/lib/storage.ts     storage-key migration fallback
 *   - docs and reports       historical record of the migration
 * Those are allow-listed explicitly and by path, not by blanket exception.
 *
 * Usage: node scripts/check-banned-strings.mjs [--verbose]
 */

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const verbose = process.argv.includes('--verbose');

const SCAN_TARGETS = ['src', 'public', 'scripts', 'netlify.toml', 'next.config.ts', 'package.json'];
const SKIP_DIRS = new Set(['node_modules', '.next', '.git', 'reports', 'docs']);
const TEXT_EXTENSIONS = new Set([
  '.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.json', '.md', '.mdx',
  '.txt', '.html', '.css', '.toml', '.yml', '.yaml', '.xml', '.svg',
]);

/** Files allowed to name the retired brand for migration reasons. */
const ALLOWLIST = new Set(
  [
    'src/lib/site.ts',
    'src/lib/storage.ts',
    'scripts/check-banned-strings.mjs',
    'scripts/rebrand-leadtools.mjs',
  ].map((file) => path.normalize(file))
);

const BANNED = [
  { label: 'retired brand', pattern: /Leadtools/i },
  { label: 'retired host', pattern: /Leadtools\.netlify\.app/i },
  { label: 'retired twitter handle', pattern: /@Leadtools/i },
];

async function collect(target) {
  const absolute = path.join(ROOT, target);
  const files = [];

  async function walk(current) {
    let entries;
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        await walk(path.join(current, entry.name));
      } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
        files.push(path.join(current, entry.name));
      }
    }
  }

  try {
    const info = await readFile(absolute, 'utf8');
    // A file target: scan it directly.
    return [{ file: absolute, content: info }];
  } catch {
    await walk(absolute);
  }

  const result = [];
  for (const file of files) {
    result.push({ file, content: await readFile(file, 'utf8') });
  }
  return result;
}

const hits = [];

for (const target of SCAN_TARGETS) {
  const files = await collect(target);
  for (const { file, content } of files) {
    const relative = path.normalize(path.relative(ROOT, file));
    if (ALLOWLIST.has(relative)) continue;

    const lines = content.split(/\r?\n/);
    lines.forEach((line, index) => {
      for (const rule of BANNED) {
        if (rule.pattern.test(line)) {
          hits.push({ file: relative, line: index + 1, label: rule.label, text: line.trim().slice(0, 160) });
        }
      }
    });
  }
}

if (hits.length === 0) {
  console.log('No retired brand or host references found.');
  process.exit(0);
}

for (const hit of hits) {
  console.error(`${hit.file}:${hit.line} [${hit.label}] ${verbose ? hit.text : ''}`.trim());
}

console.error(
  `\nFound ${hits.length} reference(s) to the retired brand in shipped files.` +
    '\nRun `node scripts/rebrand-leadtools.mjs` or fix them by hand.'
);
process.exit(1);
