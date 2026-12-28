# Generative engine optimization (GEO)

## What the site does for generative retrieval

1. **Crawlable HTML.** Tool copy, FAQs and steps are server-rendered. The tool
   widget is client-side, but the explanation is not.
2. **Entity clarity.** `<title>`, Organization schema, About page and the
   consistent brand name make the site's identity unambiguous.
3. **Machine-readable description.** `public/llms.txt` lists the site purpose,
   categories with real counts, endpoints and a citation line. `llms-full.txt`
   provides a longer summary. Both are maintained by hand and excluded from
   claims the site cannot support.
4. **Stable URLs.** Tool slugs do not change; retired sections redirect.
5. **Source-friendly content.** Limits and caveats are stated explicitly
   (lossy re-encoding reduces quality, very large files may fail, AI directory
   entries are compiled public information).
6. **Dates.** llms.txt records a "content last reviewed" date. Do not add fake
   review dates to tool pages.
7. **Consistent terminology.** One name per concept: category, tool, input,
   download, copy.

## What is deliberately not done

- No fabricated statistics, author credentials or citations.
- No "guaranteed inclusion in ChatGPT/Perplexity" claims.
- No cloaking or hidden text for AI crawlers.
- No thousands of auto-generated pages to farm long-tail queries.

## Maintenance

- When a category gains its first tool, regenerate `llms.txt` counts (they are
  currently written by hand and must match `npm run check:catalog`).
- When a new public page type is added, add it to `llms.txt` and the sitemap.
- Review the "What the site does not claim" list whenever a tool changes its
  processing mode.
- 2026-12-18: `public/llms.txt` and `public/llms-full.txt` were synchronized to 245 tools / 23 active
  categories (later 273 / 30 after wave 1). The expansion GEO playbook (entity consistency, sources,
  blog hierarchy) is in [MASTER_PROMPT_EXPANSION.md](./MASTER_PROMPT_EXPANSION.md) §8–§9.

## Entity & keyword enrichment (2026-12-18)

- Tool `WebApplication` JSON-LD now exposes `alternateName`, `applicationSubCategory`, `keywords`,
  `about` Thing entities, `audience`, `isPartOf` (WebSite), `mainEntityOfPage` and `speakable`.
- Every tool page and category hub has a unique, visible keyword/entity section so generative engines
  can map the page to the right concepts without hidden text.
- `npm run check:seo` audits unique titles/descriptions, keyword counts, FAQ coverage and category copy
  on every build in CI.
