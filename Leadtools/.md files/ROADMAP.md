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

6. **Authored guides**, one per high-demand tool, only where they add
   information beyond the tool page. Target an initial set of five, written and
   reviewed, not generated.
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

## Explicitly not planned

- Generated blog articles or per-tool review stubs.
- Claims of AI-detector accuracy or "humanising" guarantees.
- Rank tracking, backlink or search-volume data without a licensed API.
- Translation without a translation engine.
- A new brand or domain until the trademark question in DOMAIN_MIGRATION.md is
  resolved.
