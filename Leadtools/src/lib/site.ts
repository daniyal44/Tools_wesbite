/**
 * Single source of truth for the site's public identity.
 *
 * Every canonical URL, sitemap entry, Open Graph image, structured-data `@id`
 * and robots directive must read from here. Hardcoding the host in individual
 * pages is what let the previous brand linger in `layout.tsx`, `sitemap.ts`,
 * `robots.ts`, `feed.xml` and ~200 tool definitions at the same time.
 *
 * The host is read from `NEXT_PUBLIC_BASE_URL` so a domain change is a single
 * environment variable on Netlify rather than a repository-wide edit. The
 * fallback below must stay in step with the deployed production domain.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://leadtools.netlify.app'
).replace(/\/+$/, '');

/** Public brand name used in titles, schema and visible copy. */
export const SITE_NAME = 'LEADTOOLS';

/** Short slogan, used in the footer and share cards. */
export const SITE_TAGLINE = 'One Place. Every Useful Tool.';

export const SITE_DESCRIPTION =
  'Free browser-based tools for converting, calculating, generating and analyzing — no account required.';

/** Primary logo (1200x630-friendly). Used for Open Graph / Twitter cards. */
export const SITE_LOGO = '/images/Leadtools_logo.png';

/** Square icon used for favicons and the PWA manifest. */
export const SITE_ICON = '/images/Leadtools.png';

/**
 * Absolute form of `path`, robust against both leading-slash and
 * no-leading-slash inputs so callers cannot accidentally emit `https://hosttools`.
 */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Brand names used before the current one. Stripped from stored copy at render time. */
const RETIRED_BRANDS = /leadtools/gi;

/**
 * Normalises a stored string (tool SEO title, description, FAQ answer …) so it
 * carries the current brand and host.
 *
 * The source strings were rewritten by `scripts/rebrand-leadtools.mjs` and the
 * registry normalises definitions as they register. This function remains as
 * the final guard for copy that predates the migration or is restored from
 * history, so a single legacy string cannot leak the old brand to a page.
 */
export function withBrand(input: string): string {
  return input
    .replace(RETIRED_BRANDS, SITE_NAME)
    .replace(/https:\/\/leadtools\.netlify\.app/gi, SITE_URL);
}

/** Same as {@link withBrand} but also neutralises references to retired logo files. */
export function withBrandAndAssets(input: string): string {
  return withBrand(input)
    .replace(/\/images\/leadtools_logo\.png/gi, SITE_LOGO)
    .replace(/\/images\/leadtools_tab_logo\.png/gi, SITE_ICON);
}
