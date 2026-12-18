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
245 tools across 23 active categories. Blog URLs (`/blog`, `/blog/<sub-blog>`,
`/blog/<sub-blog>/<article>`, `/blog/<sub-blog>/<article>/<sub-article>`) are planned; only
authored, reviewed content may be published.
