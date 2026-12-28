# Performance

## Design decisions that matter most

1. **Per-tool code splitting.** Every tool is a `next/dynamic` import with
   `ssr: false` in `src/lib/tools/component-map.tsx`. Opening `/tools/text/word-counter`
   does not download PDF, FFmpeg or image-processing code.
2. **No tool definitions in the layout.** The footer receives counts as props,
   so the shared chrome never imports the registry.
3. **Server-rendered content.** Tool explanations, FAQs, category pages and the
   sitemap are HTML at response time; the tool widget hydrates separately.
4. **Static routes.** Tool and category pages are generated with
   `generateStaticParams`. Reading cookies in the layout would make every page
   dynamic, which is why the locale is client-side.
5. **Image handling.** The two brand images are served with explicit
   dimensions and `unoptimized` (they are already small PNGs); no other large
   imagery is used on content pages.
6. **Fonts.** Geist and Geist Mono load through `next/font` with the `latin`
   subset only.
7. **Caching.** `netlify.toml` sets immutable caching for `/_next/static/*`, a
   day for images, and short revalidation for robots/sitemap/llms.txt.
8. **Activity page.** GitHub responses are cached for one hour
   (`next: { revalidate: 3600 }`), so a visitor never waits on pagination of the
   full history.

## Known heavy routes

| Route | Why | Mitigation |
|---|---|---|
| `/tools/video/*` | FFmpeg WASM is tens of megabytes | Loaded only after a video is chosen; never in the initial bundle |
| `/tools/pdf/*` | `pdfjs-dist` worker | Dynamic import; worker fetched on first use |
| `/tools/image/heic-to-jpg` | `heic2any` | Dynamic; only on that route |
| `/tools` | ~224 cards rendered | Static HTML; filter is client-side over already-rendered data |

## Release targets (goals, not measurements)

- Lighthouse Performance ≥ 90 on home, category, tool and activity pages.
- Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on real-user data.

**No Lighthouse or Web Vitals numbers are claimed in this release.** Nothing was
measured in a controlled environment here; the figures above are the acceptance
targets, not results. When measured, record the device, throttling and date.

## How to measure

```bash
npm run build
npm start
# then run Lighthouse (Chrome DevTools) against:
#   /                      /tools                 /tools/text/word-counter
#   /tools/developer/json-formatter               /activity
```

Use mobile emulation with throttling for the primary score; compare the same
run before and after a change.

## Regression rules

- Do not import a tool component outside `component-map.tsx`.
- Do not add a client component to the root layout unless it is small and
  required on every page (theme and locale are the only two).
- Do not add `unstable_noStore` or cookie reads to shared layouts.
- Keep `next/dynamic` `ssr: false` for anything that touches `window`,
  `canvas`, `WebAssembly` or large libraries.
