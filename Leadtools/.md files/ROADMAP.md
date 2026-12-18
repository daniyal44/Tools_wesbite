# Roadmap

Ordered by user value and dependency. Items are not shipped until they are in
the changelog.

## Next

1. **Verify the currency converter's rate source.** The tool exists; confirm it
   uses a documented, licensed endpoint and fails visibly when the source is
   unavailable. If it has no source, mark it maintenance rather than let it show
   stale values.
2. **Add a CSP in report-only mode**, then enforce after reviewing AdSense and
   inline JSON-LD requirements.
3. **Accessibility pass**: keyboard traps in modals, focus rings, colour
   contrast on category badges, screen-reader check of the language selector.
4. **Lighthouse baseline** on home, category, a text tool, a video tool and
   `/activity`, recorded with device and throttling.
5. **Browser tests** for the new language tools using a headless runner.

## Later

6. **Authored blog hierarchy**: build `/blog`, `/blog/<sub-blog>`, `/blog/<sub-blog>/<article>`,
   and `/blog/<sub-blog>/<article>/<sub-article>` with original, reviewed content (see
   `MASTER_PROMPT_EXPANSION.md` §9). The retired templated stubs stay retired; only authored
   content is published. Target an initial set of five pillar articles written and reviewed,
   not generated.
7. **Localized tool pages** behind `/[locale]/` with reviewed translations,
   hreflang and localized sitemaps (see INTERNATIONAL_SEO.md).
8. **Server-side page fetching for the SEO checker**, with SSRF protection,
   timeouts and rate limits. Until then the checker stays paste-based.
9. **Use a persistable cache for `/activity`** if GitHub rate limits become a
   problem (e.g. a scheduled job writing a JSON snapshot).
10. **Tool request triage**: a lightweight, Netlify-hosted list of submissions
    with status labels, replacing email-only review.
11. **Search quality**: synonyms and typo tolerance in `searchTools`.
12. **Web Workers** for text analysis on very large documents.
13. **Icon pipeline migration**: serve unique per-tool SVGs from `public/icons/` at `/icons/...`,
    add `check:icons` validation, and replace placeholder category shapes.
14. **Category expansion waves**: follow `MASTER_PROMPT_EXPANSION.md` §5–§6 — canonical category
    mapping, duplicate policy, and phased tool additions with tests and real icons.

## Explicitly not planned

- Generated thin blog articles or per-tool review stubs (only authored, reviewed blog content is allowed).
- Claims of AI-detector accuracy or "humanising" guarantees.
- Rank tracking, backlink or search-volume data without a licensed API.
- Translation without a translation engine.
- A new brand or domain until the trademark question in DOMAIN_MIGRATION.md is
  resolved.
