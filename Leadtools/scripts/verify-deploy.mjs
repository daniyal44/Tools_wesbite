#!/usr/bin/env node
/**
 * verify-deploy.mjs
 * -------------------------------------------------------------------------
 * Post-deploy checks for LEADTOOLS. Run against the deployed site after the
 * build ships and before touching Search Console.
 *
 *   1. /sitemap.xml       — URL count, host, no retired families, /badges present
 *   2. /articles/:slug          → 308 /tools/:category/:slug
 *   3. /ai-tools/article/:slug  → 308 /ai-tools/tool/:slug
 *   4. /blog/:slug              → 308 /ai-tools/tool/:slug
 *   5. hub redirects + unknown-slug fallbacks
 *   6. every redirect target answers 200 (no chain ending in a 404)
 *
 * The legacy URL set is derived from the live sitemap, so there is no list of
 * 800 URLs to maintain: every tool the sitemap advertises should be reachable
 * from its old /articles address, and every profile from both old addresses.
 *
 * Usage:
 *   node scripts/verify-deploy.mjs
 *   node scripts/verify-deploy.mjs --base=https://deploy-preview-12--leadtools.netlify.app
 *   node scripts/verify-deploy.mjs --expect=567
 *   node scripts/verify-deploy.mjs --limit=40 --concurrency=4
 *
 * Exit code 0 = every check passed, 1 = at least one failure.
 * -------------------------------------------------------------------------
 */

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Usage: node scripts/verify-deploy.mjs [options]

  --base=<url>          Site to check (default: https://leadtools.netlify.app)
  --expect=<n>          Expected sitemap URL count (default: 567)
  --limit=<n>           Check only the first n legacy redirects (smoke test)
  --concurrency=<n>     Parallel requests (default: 8)
  --help                Show this text
`);
  process.exit(0);
}

const BASE = flag('base', process.env.VERIFY_BASE_URL || 'https://leadtools.netlify.app').replace(/\/+$/, '');

// 12 static + 18 tool categories + 23 AI categories + 213 tools + 301 profiles.
// Update this number (or pass --expect) when a tool or profile is added.
const EXPECTED = Number(flag('expect', process.env.SITEMAP_EXPECTED_URLS || 567));
const LIMIT = Number(flag('limit', 0)) || 0;
const CONCURRENCY = Math.max(1, Number(flag('concurrency', 8)) || 8);
const UA = { 'user-agent': 'leadtools-verify-deploy' };

const failures = [];
const notes = [];

const fail = (label, detail) => failures.push({ label, detail });
const note = (msg) => notes.push(msg);

/** Pathname only, trailing slash stripped, so /tools/ and /tools compare equal. */
function pathOf(value) {
  const url = new URL(value, BASE);
  const path = url.pathname.replace(/\/+$/, '');
  return path === '' ? '/' : path;
}

/** Tiny concurrency pool: no dependencies, stable ordering not required. */
async function pool(items, worker) {
  let next = 0;
  const runners = Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      await worker(items[index]);
    }
  });
  await Promise.all(runners);
}

async function fetchSitemap() {
  const res = await fetch(`${BASE}/sitemap.xml`, { headers: UA });
  if (!res.ok) throw new Error(`GET /sitemap.xml returned HTTP ${res.status}`);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);
  if (locs.length === 0) throw new Error('/sitemap.xml contained no <loc> entries');
  return locs;
}

function checkSitemap(locs) {
  const unique = [...new Set(locs)];
  if (unique.length !== locs.length) {
    fail('sitemap: duplicates', `${locs.length - unique.length} duplicate <loc> entries`);
  }

  if (unique.length !== EXPECTED) {
    fail(
      'sitemap: count',
      `expected ${EXPECTED} URLs, got ${unique.length}. If a tool or profile was added ` +
        `deliberately, re-run with --expect=${unique.length}.`
    );
  } else {
    note(`sitemap has the expected ${EXPECTED} URLs`);
  }

  const baseHost = new URL(BASE).host;
  const offHost = unique.filter((u) => {
    try {
      return new URL(u).host !== baseHost;
    } catch {
      return true;
    }
  });
  if (offHost.length) {
    fail('sitemap: host', `${offHost.length} URLs are not on ${baseHost}, e.g. ${offHost[0]}`);
  }

  const paths = unique.map(pathOf);

  // Retired families must never be advertised: they redirect, and listing them
  // was the cause of the 234 non-indexed URLs.
  const retired = paths.filter(
    (p) =>
      p === '/blog' ||
      p.startsWith('/blog/') ||
      p === '/articles' ||
      p.startsWith('/articles/') ||
      p === '/ai-tools/article' ||
      p.startsWith('/ai-tools/article/')
  );
  if (retired.length) {
    fail('sitemap: retired URLs', `${retired.length} retired URLs are listed, e.g. ${retired[0]}`);
  }

  if (!paths.includes('/badges')) {
    fail('sitemap: /badges', '/badges is missing, so the canonical fix cannot be discovered');
  }

  return paths;
}

function deriveLegacyChecks(paths) {
  const checks = [];

  for (const path of paths) {
    const tool = path.match(/^\/tools\/([^/]+)\/([^/]+)$/);
    if (tool) {
      const [, category, slug] = tool;
      checks.push({ from: `/articles/${slug}`, to: `/tools/${category}/${slug}` });
      continue;
    }

    const profile = path.match(/^\/ai-tools\/tool\/([^/]+)$/);
    if (profile) {
      const slug = profile[1];
      checks.push({ from: `/ai-tools/article/${slug}`, to: `/ai-tools/tool/${slug}` });
      checks.push({ from: `/blog/${slug}`, to: `/ai-tools/tool/${slug}` });
    }
  }

  checks.push(
    { from: '/articles', to: '/tools' },
    { from: '/ai-tools/article', to: '/ai-tools' },
    { from: '/blog', to: '/ai-tools' },
    { from: '/articles/__verify-unknown-slug__', to: '/tools' },
    { from: '/blog/__verify-unknown-slug__', to: '/ai-tools' }
  );

  // Deliberately not tested: /ai-tools/article/<unknown>. That redirect is a
  // static config rule, so it fires for any slug and lands on a 404 profile.
  return checks;
}

async function checkRedirect(check) {
  let res;
  try {
    res = await fetch(`${BASE}${check.from}`, { redirect: 'manual', headers: UA });
  } catch (err) {
    fail(check.from, `request failed: ${err.message}`);
    return;
  }

  if (res.status !== 308) {
    fail(check.from, `expected 308, got ${res.status}`);
    return;
  }

  const location = res.headers.get('location');
  if (!location) {
    fail(check.from, '308 with no Location header');
    return;
  }

  const actual = pathOf(location);
  if (actual !== check.to) {
    fail(check.from, `expected ${check.to}, got ${actual}`);
  }
}

async function checkTarget(path) {
  try {
    let res = await fetch(`${BASE}${path}`, { method: 'HEAD', redirect: 'manual', headers: UA });
    if (res.status === 405) {
      // Some routes only implement GET; fall back rather than report a false failure.
      res = await fetch(`${BASE}${path}`, { redirect: 'manual', headers: UA });
    }
    if (res.status !== 200) {
      fail(`target ${path}`, `redirect target returned ${res.status}`);
    }
  } catch (err) {
    fail(`target ${path}`, `request failed: ${err.message}`);
  }
}

async function main() {
  console.log(`verify-deploy → ${BASE}\n`);

  let locs;
  try {
    locs = await fetchSitemap();
    console.log(`[1/3] Sitemap: ${locs.length} <loc> entries`);
  } catch (err) {
    console.error(`FATAL: ${err.message}`);
    console.error('The site did not serve a usable sitemap; nothing else can be derived.');
    return 1;
  }

  const paths = checkSitemap(locs);

  const all = deriveLegacyChecks(paths);
  const checks = LIMIT > 0 ? all.slice(0, LIMIT) : all;
  console.log(
    `[2/3] Legacy redirects: ${checks.length}` +
      (LIMIT > 0 && LIMIT < all.length ? ` (limited from ${all.length})` : '')
  );
  await pool(checks, checkRedirect);

  const targets = [...new Set(checks.map((c) => c.to))];
  console.log(`[3/3] Redirect targets: ${targets.length}`);
  await pool(targets, checkTarget);

  console.log('');
  for (const n of notes) console.log(`  note   ${n}`);

  if (failures.length === 0) {
    console.log(`\nPASS — ${checks.length} legacy redirects and ${targets.length} targets verified.`);
    return 0;
  }

  console.log(`\nFAIL — ${failures.length} problem${failures.length === 1 ? '' : 's'}:`);
  for (const f of failures.slice(0, 40)) {
    console.log(`  ✗ ${f.label}\n    ${f.detail}`);
  }
  if (failures.length > 40) console.log(`  … and ${failures.length - 40} more`);
  return 1;
}

main()
  .then((code) => process.exit(code))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
