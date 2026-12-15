#!/usr/bin/env node
/**
 * Validates the generated XML sitemap against the live (or local) server.
 *
 *   node scripts/validate-sitemap.mjs
 *   node scripts/validate-sitemap.mjs --base http://localhost:3000 --check-status
 *
 * Checks:
 *   - the sitemap responds with XML;
 *   - every <loc> is an absolute HTTPS URL on the expected host;
 *   - no duplicate URLs;
 *   - no sitemap entry points at /api/, /_next/ or a query string;
 *   - with --check-status, every URL (concurrency-limited) returns 200.
 *
 * Exits non-zero on failure. Run it after `npm run build && npm start`, or
 * against production with --base https://leadtools.netlify.app.
 */

const args = process.argv.slice(2);
const baseIndex = args.indexOf('--base');
const BASE_URL = (
  baseIndex >= 0 && args[baseIndex + 1] ? args[baseIndex + 1] : 'http://localhost:3000'
).replace(/\/+$/, '');
const CHECK_STATUS = args.includes('--check-status');
const CONCURRENCY = 6;

const errors = [];
const warnings = [];

function extractLocs(xml) {
  const matches = xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi);
  return Array.from(matches, (match) => match[1].trim());
}

async function checkStatus(url) {
  try {
    const response = await fetch(url, { method: 'GET', redirect: 'follow' });
    return response.status;
  } catch (error) {
    return `request failed: ${error.message}`;
  }
}

async function runPool(urls, worker, concurrency) {
  const results = [];
  let index = 0;
  async function next() {
    while (index < urls.length) {
      const current = index;
      index += 1;
      results[current] = await worker(urls[current]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, next));
  return results;
}

const sitemapUrl = `${BASE_URL}/sitemap.xml`;
let response;
try {
  response = await fetch(sitemapUrl);
} catch (error) {
  console.error(`Could not reach ${sitemapUrl}: ${error.message}`);
  process.exit(1);
}

if (!response.ok) {
  console.error(`${sitemapUrl} returned HTTP ${response.status}.`);
  process.exit(1);
}

const contentType = response.headers.get('content-type') ?? '';
const xml = await response.text();

if (!/xml/i.test(contentType) && !xml.trimStart().startsWith('<?xml')) {
  errors.push(`sitemap content-type is "${contentType}" and the body does not look like XML.`);
}

const urls = extractLocs(xml);
if (!Array.isArray(urls)) {
  errors.push('Could not read <loc> entries from the sitemap.');
}

const seen = new Set();
const expectedHost = new URL(BASE_URL).host;

for (const url of urls) {
  if (!/^https:\/\//i.test(url)) errors.push(`not an absolute HTTPS URL: ${url}`);
  if (url.includes('?')) errors.push(`query string is not allowed in a sitemap entry: ${url}`);
  if (/\/(api|_next)\//.test(url)) errors.push(`private path listed in the sitemap: ${url}`);

  try {
    const parsed = new URL(url);
    if (parsed.host !== expectedHost) {
      errors.push(`host ${parsed.host} does not match ${expectedHost}: ${url}`);
    }
  } catch {
    errors.push(`invalid URL: ${url}`);
  }

  if (seen.has(url)) errors.push(`duplicate URL: ${url}`);
  seen.add(url);
}

console.log(`Sitemap: ${sitemapUrl}`);
console.log(`URLs: ${urls.length} (${seen.size} unique)`);
console.log(`Content-Type: ${contentType || 'not set'}`);

const prefixes = ['/tools/', '/ai-tools/', '/activity', '/badges', '/sitemap', '/resources'];
for (const prefix of prefixes) {
  const count = urls.filter((url) => new URL(url).pathname.startsWith(prefix)).length;
  console.log(`  ${prefix.padEnd(12)} ${count}`);
}

if (CHECK_STATUS) {
  console.log(`\nChecking HTTP status for ${urls.length} URLs (concurrency ${CONCURRENCY})…`);
  const statuses = await runPool(urls, checkStatus, CONCURRENCY);
  const failures = [];
  statuses.forEach((status, index) => {
    if (status !== 200) failures.push(`${status} ${urls[index]}`);
  });
  if (failures.length > 0) {
    for (const failure of failures) errors.push(`non-200 response: ${failure}`);
  } else {
    console.log('All URLs returned HTTP 200.');
  }
}

if (warnings.length > 0) {
  for (const warning of warnings) console.warn(`warning: ${warning}`);
}
if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  console.error(`\nSitemap validation failed with ${errors.length} error(s).`);
  process.exit(1);
}

console.log('\nSitemap validation passed.');
