/**
 * prune-blog-stubs.mjs
 *
 * One-shot cleanup for the retired /blog section.
 *
 * Removes:
 *   - public/blog/*.md                (314 auto-generated thin stubs, incl. index.md)
 *   - src/app/blog/page.tsx           (the /blog hub that listed them)
 *   - src/app/robots.ts               (dead: shadowed by public/robots.txt)
 *   - .github/workflows/blog-generation.yml      (regenerates the stubs on every push)
 *   - scripts/generate-blog.mjs                  (the generator itself)
 *   - src/app/api/blog/generate/route.ts         (second generator)
 *   - the "blog" entry in package.json
 *   - the `npm run blog` line in .github/workflows/automatic-updates.yml
 *
 * Then rewrites the "not done yet" statements in the SEO docs with the numbers it
 * actually measured, so the audit reflects reality instead of a plan.
 *
 * Keeps src/app/blog/[slug]/route.ts — that handler 308s the legacy
 * /blog/<slug> URLs to the matching AI profile and must stay.
 *
 * Usage (from the repo root):
 *   node scripts/prune-blog-stubs.mjs          # dry run, prints the plan
 *   node scripts/prune-blog-stubs.mjs --yes    # actually delete
 *
 * The script deletes itself once the real run succeeds.
 * Build and deploy verification are separate: `npm run build`, `npm run verify:deploy`.
 */

import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const apply = process.argv.includes('--yes');
const today = new Date().toISOString().slice(0, 10);

const FILES = [
  'src/app/blog/page.tsx',
  'src/app/robots.ts',
  '.github/workflows/blog-generation.yml',
  'scripts/generate-blog.mjs',
  'src/app/api/blog/generate/route.ts',
];

const KEEP = 'src/app/blog/[slug]/route.ts';

const packagePath = path.join(root, 'package.json');
if (!fs.existsSync(packagePath)) {
  console.error(`Not at the repo root: no package.json in ${root}`);
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
if (pkg.name !== 'leadtools') {
  console.error(`Unexpected package "${pkg.name}" — expected leadtools. Aborting.`);
  process.exit(1);
}

const log = (msg) => console.log(msg);
log(apply ? '=== APPLYING ===' : '=== DRY RUN (re-run with --yes to apply) ===');
log(`repo: ${root}\n`);

/* 1. public/blog/*.md -------------------------------------------------- */
const blogDir = path.join(root, 'public', 'blog');
const stubs = fs.existsSync(blogDir)
  ? fs.readdirSync(blogDir).filter((f) => f.toLowerCase().endsWith('.md'))
  : [];
let deleted = 0;
log(`public/blog/*.md .......... ${stubs.length} file(s)`);
if (apply) {
  for (const f of stubs) {
    fs.unlinkSync(path.join(blogDir, f));
    deleted += 1;
  }
}

/* 2. individual files -------------------------------------------------- */
const removed = [];
for (const rel of FILES) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) {
    log(`${rel} .......... already gone`);
    continue;
  }
  log(`${rel} .......... delete`);
  if (apply) {
    fs.unlinkSync(abs);
    removed.push(rel);
  }
}

/* 3. package.json "blog" script --------------------------------------- */
if (pkg.scripts && 'blog' in pkg.scripts) {
  log(`package.json "blog" script .......... remove`);
  if (apply) {
    delete pkg.scripts.blog;
    const crlf = fs.readFileSync(packagePath, 'utf8').includes('\r\n');
    const out = JSON.stringify(pkg, null, 2) + '\n';
    fs.writeFileSync(packagePath, crlf ? out.replace(/\n/g, '\r\n') : out);
    removed.push('package.json "blog" script');
  }
} else {
  log(`package.json "blog" script .......... already gone`);
}

/* 4. automatic-updates.yml `npm run blog` step ------------------------- */
const autoPath = path.join(root, '.github', 'workflows', 'automatic-updates.yml');
if (fs.existsSync(autoPath)) {
  const src = fs.readFileSync(autoPath, 'utf8');
  const lines = src.split(/\r?\n/);
  const kept = lines.filter((l) => !/^\s*npm run blog\b/.test(l));
  if (kept.length === lines.length) {
    log(`automatic-updates.yml "npm run blog" .......... already gone`);
  } else {
    log(`automatic-updates.yml "npm run blog" .......... remove ${lines.length - kept.length} line(s)`);
    if (apply) {
      fs.writeFileSync(autoPath, kept.join(src.includes('\r\n') ? '\r\n' : '\n'));
      removed.push('automatic-updates.yml "npm run blog" step');
    }
  }
} else {
  log(`automatic-updates.yml .......... not found (skipped)`);
}

/* 5. empty public/blog directory --------------------------------------- */
if (apply && fs.existsSync(blogDir) && fs.readdirSync(blogDir).length === 0) {
  fs.rmdirSync(blogDir);
  log('public/blog/ (now empty) .......... remove directory');
}

/* 6. guard rails ------------------------------------------------------- */
const stillThere = stubs.filter((f) => fs.existsSync(path.join(blogDir, f)));
if (apply && stillThere.length) {
  console.error(`\n${stillThere.length} stub(s) survived. Docs left untouched; script left in place.`);
  process.exit(1);
}
if (!fs.existsSync(path.join(root, KEEP))) {
  console.error(`\nWARNING: ${KEEP} is missing — it must be kept. Restore it from git.`);
}

/* 7. rewrite the "not done" statements with measured results ----------- */
const DOC_PATCHES = [
  {
    file: 'docs/seo/ADSENSE_COMPLIANCE_AUDIT.md',
    from: '**Files remain on disk — owner should delete them.**',
    to: `**Deleted ${today} — ${deleted} stub files removed.**`,
  },
  {
    file: 'docs/seo/MASTER_SEO_AUDIT.md',
    from: '**Not done — cannot**',
    to: `**Done ${today}**`,
  },
  {
    file: 'docs/seo/MASTER_SEO_AUDIT.md',
    from: 'No shell on this host, so files cannot be deleted. They are now unreachable (redirected) but still on disk. **Owner action.**',
    to: `\`scripts/prune-blog-stubs.mjs\` deleted ${deleted} stubs, \`src/app/blog/page.tsx\`, \`src/app/robots.ts\` and the 4 regenerators. Verified absent by the script.`,
  },
  {
    file: 'docs/seo/SEO_QA_REPORT.md',
    from: 'still on disk. No shell here → could not delete. **Owner action.**',
    to: `deleted ${today} by \`scripts/prune-blog-stubs.mjs\` (${deleted} files).`,
  },
  {
    file: 'docs/seo/SEO_CHANGELOG.md',
    from: '**Not done:** `public/blog/*.md` and `src/app/blog/page.tsx` still exist on disk.',
    to: `**Done ${today}:** \`scripts/prune-blog-stubs.mjs\` deleted ${deleted} \`public/blog/*.md\` files and \`src/app/blog/page.tsx\`.`,
  },
  {
    file: 'docs/seo/CHANGELOG.md',
    from: 'The pruner has not been run — the 314 stubs, `page.tsx`, `robots.ts` and the four',
    to: `The pruner ran on ${today}: ${deleted} stubs, \`page.tsx\`, \`robots.ts\` and the four`,
  },
  {
    file: 'docs/seo/CHANGELOG.md',
    from: 'regenerators are **all still on disk**.',
    to: 'regenerators were removed. `npm run build` and `npm run verify:deploy` still pending.',
  },
];

if (apply) {
  log('');
  for (const patch of DOC_PATCHES) {
    const abs = path.join(root, patch.file);
    if (!fs.existsSync(abs)) {
      log(`doc ${patch.file} .......... not found (skipped)`);
      continue;
    }
    const text = fs.readFileSync(abs, 'utf8');
    if (!text.includes(patch.from)) {
      log(`doc ${patch.file} .......... pattern already updated or changed (skipped)`);
      continue;
    }
    fs.writeFileSync(abs, text.replace(patch.from, patch.to));
    log(`doc ${patch.file} .......... updated`);
  }
}

log('\n' + (apply
  ? `Done. ${deleted} stub(s) in this run; ${removed.length} file/step change(s).`
  : 'Dry run only — nothing changed.'));
if (apply) log('Next: npm run build && npm run verify:deploy');

/* 8. retire this script ------------------------------------------------ */
if (apply) {
  try {
    fs.unlinkSync(new URL(import.meta.url));
    log('scripts/prune-blog-stubs.mjs .......... removed itself');
  } catch {
    log('scripts/prune-blog-stubs.mjs .......... could not self-delete, remove it manually');
  }
}
