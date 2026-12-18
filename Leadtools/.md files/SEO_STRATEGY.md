# SEO strategy

## Technical foundation

| Element | Implementation |
|---|---|
| Canonicals | Absolute, built with `absoluteUrl()` in `src/lib/site.ts`; one per indexable route |
| Host | `NEXT_PUBLIC_BASE_URL`, fallback `https://leadtools.netlify.app` |
| Sitemap | `src/app/sitemap.ts` from the registry; active category hubs only |
| robots.txt | `src/app/robots.ts`; the static `public/robots.txt` duplicate has been removed |
| Titles | `clampTitle()` — brand suffix dropped first when too long |
| Descriptions | `clampDescription()` — trailing clauses removed at sentence boundaries |
| Structured data | Organization, WebSite, WebApplication, BreadcrumbList, HowTo, FAQPage, ItemList |
| Feeds | `/feed.xml`, `/rss` |
| AI description | `/llms.txt`, `/llms-full.txt` |
| Language | `lang="en"` on `<html>`; no hreflang until localized URLs exist |

## URL policy

```
/                              home
/tools                         directory
/tools/:category               hub (only when it has tools)
/tools/:category/:slug         one page per tool
/categories                    category index
/ai-tools, /ai-tools/:category, /ai-tools/tool/:slug
/sitemap, /activity, /about, /contact, /privacy, /terms, /badges, /resources
```

Retired: `/articles/*` and `/blog/*` redirect (config + route handlers). They are
not in the sitemap.

## On-page rules

1. Exactly one H1 matching the tool name.
2. The first paragraph states what the tool does and where it runs.
3. How-to steps are visible text and repeated in `HowTo` JSON-LD.
4. FAQs are visible and match `FAQPage` exactly.
5. Related tools are contextual, not a link dump.
6. No duplicated intro paragraph across tools: the shell derives copy from the
   definition's category, flags and name.

## Keyword and intent policy

- One page per distinct intent. Do not create `pdf-to-jpg` and
  `convert-pdf-to-jpg` as separate tools; use aliases in `keywords`.
- Titles describe the result, not a ranking promise.
- No invented search volumes. If keyword research is added later, record the
  source and date in `docs/SEO_KEYWORD_STRATEGY.md`.

## What this release fixed

- ~45 empty category URLs removed from the sitemap and navigation.
- Static/dynamic robots conflict removed.
- Visible category counts aligned with the registry.
- Per-tool titles purged of the retired brand at source, not only at render.

## Measurement

No search-console or ranking data is published on the site. Indexing must be
monitored in Google Search Console and Bing Webmaster Tools; listing a URL in a
sitemap does not guarantee indexing.

## Expansion (2026-12-18)

The full per-tool keyword/intent, schema, AEO/GEO and blog hierarchy plan is in
[MASTER_PROMPT_EXPANSION.md](./MASTER_PROMPT_EXPANSION.md) §8–§9. Current registry snapshot:
273 tools across 30 active categories. Blog URLs (`/blog`, `/blog/<sub-blog>`,
`/blog/<sub-blog>/<article>`, `/blog/<sub-blog>/<article>/<sub-article>`) are planned; only
authored, reviewed content may be published.

### Per-page keyword coverage (implemented 2026-12-18)

- Every tool page generates its keyword set via `src/lib/seo/tool-keywords.ts` (tool name variants,
  online/free modifiers, guide/alternatives phrases, definition keywords, category terms) and uses it in
  metadata and JSON-LD.
- Every tool renders a visible "Key Terms & Related Searches" list — natural terms only, no hidden
  text or keyword stuffing.
- Every active category hub has unique intro copy, keyword chips and FAQ content from
  `src/lib/seo/category-seo.ts`, plus `FAQPage` JSON-LD alongside `ItemList` and `BreadcrumbList`.
- `npm run check:seo` (`scripts/audit-seo.mjs`) enforces unique titles/descriptions, ≥3 keywords,
  ≥2 FAQs, ≥1 related tool and category SEO copy coverage in CI.
