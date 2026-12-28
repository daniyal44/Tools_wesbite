# Domain and brand migration

## Target identity

- Brand: **LEADTOOLS**
- Production host: `https://leadtools.netlify.app`
- Single source of truth: `src/lib/site.ts` (`SITE_URL`, `SITE_NAME`,
  `absoluteUrl()`)
- Environment override: `NEXT_PUBLIC_BASE_URL`

## What was migrated

| Surface | Action |
|---|---|
| Tool `seo.title` / `seo.description` / FAQs | Replaced at source (`scripts/rebrand-leadtools.mjs`) |
| Sample copy, barcode defaults, download filenames | Replaced at source |
| Storage keys | New `leadtools*` keys with one-time migration from legacy keys (`src/lib/storage.ts`) |
| Privacy policy key list | Updated to the new names |
| `public/__forms.html` title | Updated |
| `public/blog/*.md` (314 retired stubs) | Deleted; `/blog` already retired |
| `public/robots.txt` | Deleted; `src/app/robots.ts` is the only robots source |
| Sitemap, canonicals, Open Graph, schema | Already read `SITE_URL`; verified |
| Documentation and scripts | Retired host replaced where it described production |

## Render-time normaliser

`src/lib/site.ts` keeps `withBrand()` / `withBrandAndAssets()`, which rewrite the
retired brand and logo paths in any stored string at render time. It is a
safety net, not the primary fix: the source strings were rewritten so new copy
does not depend on it. New files must not rely on it.

## Verification

```bash
npm run check:banned-strings    # scans src, public, scripts and config
```

The checker allow-lists exactly three files, each for a stated reason:
`src/lib/site.ts` and `src/lib/storage.ts` (migration logic) and the checker /
codemod scripts themselves. Everything else must be clean.

`npm run verify:sitemap -- --base https://leadtools.netlify.app` confirms no
old-host URL is served.

## History

Git history is not rewritten. Old commits contain the previous brand; that is
expected and is not a leak in the shipped site.

## Trademark caution

"LEADTOOLS" is also the name of an established commercial imaging SDK vendor.
A domain being available does not mean the name is clear for use. Before any
large paid campaign or app-store listing, obtain a trademark search in the
relevant jurisdictions and classes, and be prepared to rename if advised. This
document records the risk; it does not clear it.

## Rollback of the brand change

1. Set `SITE_NAME`, `SITE_URL` and `SITE_LOGO` in `src/lib/site.ts`.
2. Add the new retired brand to `RETIRED_BRANDS`.
3. Run the codemod in reverse (or update definitions directly) and
   `check:banned-strings`.
4. Rebuild; all canonicals and sitemap entries follow `SITE_URL`.
