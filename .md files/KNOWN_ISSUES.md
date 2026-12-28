# Known issues and limitations

## Product

1. **Interface translation is partial.** Only header and footer chrome are
   translated. Tool pages, tool names and all explanatory content are English.
   The selector says so. There are no localized URLs and no hreflang.
2. **No machine translation.** The site has language utilities but no translator.
3. **No OCR.** Scanned PDFs cannot be converted to text; `pdf-to-text` extracts
   an existing text layer.
4. **No PDF→Office conversion.** Not shipped rather than shipped broken.
5. **Currency converter.** Its rate source must be verified; if the endpoint is
   dead the tool may show stale or unavailable values. See ROADMAP item 1.
6. **AI tools are prompt utilities, not model calls** where no provider is
   configured. Each page states its behaviour; do not describe them as live AI.
7. **Video processing is memory-bound.** Large files can fail on low-memory
   devices even when they are under the stated size cap.
8. **SEO checkers analyse pasted markup**, not live URLs. No crawling, no
   ranking or indexing data.

## Infrastructure

9. **`/activity` depends on the GitHub API.** Unauthenticated requests are
   limited to 60/hour per IP; the page caches for an hour and shows an explicit
   unavailable state. Setting `GITHUB_TOKEN` raises the limit.
10. **No CSP yet.** AdSense plus inline JSON-LD need testing in report-only mode.
11. **No end-to-end browser tests.** Unit tests cover the DOM-free logic only.
12. **No Lighthouse baseline recorded** in this release; targets are documented,
    not measured results.

## Content

13. **`public/llms.txt` counts are maintained by hand.** They must be compared
    with `npm run check:catalog` after adding tools.
14. **AI directory listings are compiled from public information** and can go
    out of date. They are not benchmarked.
15. **`docs/` contains older planning documents**, including generated per-tool
    docs. They are retained for history but may not reflect the current
    catalogue; `.md files/` is authoritative for this release.

## Repository

16. **Some reserved category modules register no tools.** This is intentional
    (they activate when the first tool lands), but it means `src/tools/index.ts`
    imports empty modules.
17. **Root-level reports** (`ADSENSE-READINESS-REPORT.md`,
    `website-performance-summary.md`, `memory.md`, `rules.md`) are historical and
    have not been merged into `.md files/`. Treat them as archive, not current
    guidance.
18. **Trademark risk** for the LEADTOOLS name is documented, not resolved.

## How to report

Open an issue or use `/contact` with the topic "Bug Report". Include the tool,
browser, input size and steps. Do not paste private data.
