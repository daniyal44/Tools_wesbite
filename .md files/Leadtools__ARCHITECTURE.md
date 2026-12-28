# Architecture

## Rendering model

Next.js App Router with React Server Components.

- **Server components:** layout, home, tool pages, category hubs, AI directory
  pages, sitemap, robots, feed.
- **Client components:** header, footer (labels only), search dialog, tool
  interfaces, locale provider, language selector, comparison widgets.
- **Static output:** tool and category routes use `generateStaticParams` over
  the registry; the registry is populated at module load by `import '@/tools'`.
- **Dynamic:** `/activity?year=…` reads `searchParams` and a cached fetch.

## Directory map

```
src/
  app/
    layout.tsx                 brand shell, JSON-LD Organization/WebSite
    page.tsx                  home
    tools/page.tsx            directory with client filters
    tools/[category]/page.tsx category hub (404 when empty)
    tools/[category]/[slug]/  tool page + generateMetadata
    categories/page.tsx       active categories only
    ai-tools/…                AI directory and profiles
    activity/page.tsx         GitHub commit graph
    sitemap.ts robots.ts      generated SEO endpoints
    feed.xml/ rss/            syndication
    contact/ privacy/ terms/  static pages + Netlify form
    api/                      health, tools JSON, indexnow
  components/
    layout/                   header, footer, sidebar
    tools/                    tool shell, renderer, icons, interactive bar
    i18n/                     locale provider, language selector
    ui/                       primitives (button, input, dialog, toast…)
  lib/
    site.ts                   host, brand, absoluteUrl, legacy normaliser
    storage.ts                storage keys + legacy migration
    i18n/                     locale config and dictionaries
    language/                 detector, bidi, Unicode, Arabic helpers
    github/activity.ts        commit history aggregation
    tools/                    types, registry, categories, component map
    seo/meta.ts               title/description clamping
    image/ pdf/ crypto/ utils/ shared processing helpers
  tools/<category>/           definitions + components
```

## Tool resolution

```
URL /tools/:category/:slug
  → getToolBySlug(slug)             (registry lookup)
  → category mismatch? notFound()
  → ToolPage(definition)            (server)
       ├─ generateMetadata from definition.seo
       ├─ JSON-LD from definition flags
       └─ ToolRenderer(slug, id)    (client)
             └─ component-map[slug] → next/dynamic → tool component
```

`ToolRenderer` shows a maintenance notice if a slug has no component, so the
catalogue check exists to make that state unreachable in production.

## Registry lifecycle

`registry.ts` holds a module-level `Map`. `src/tools/index.ts` imports each
category index, and each category index calls `registerTools([...])`. Import
order therefore defines registration order; `sortOrder` controls display.

Server and client each have their own module instance. Client components that
need the registry must import `@/tools` themselves. The footer avoids this by
receiving counts as props from the server layout.

## Categories

`types.ts` lists category IDs; `categories.ts` maps them to definitions. Since
this release, public surfaces call `getActiveCategories()` (categories with at
least one tool). Reserved categories remain defined so a new tool immediately
activates its hub.

## SEO pipeline

1. `src/lib/site.ts` — host, brand, `absoluteUrl`, legacy copy normaliser.
2. `generateMetadata` per route — title/description clamped, canonical,
   Open Graph, Twitter, keywords.
3. JSON-LD — global graph in layout; per-tool `WebApplication`, `BreadcrumbList`,
   `HowTo`, `FAQPage`; per-category `ItemList`.
4. `sitemap.ts` — static pages, active category hubs, AI hubs, tool pages, AI
   profiles. `lastModified` deliberately omitted.
5. `robots.ts` — allow all, disallow `/api/`; sitemap and feed advertised.
6. `public/llms.txt` / `llms-full.txt` — curated descriptions for automated
   readers.

## Internationalisation

`LocaleProvider` (client) keeps the interface language in `localStorage`
(`leadtools_locale`), sets `document.documentElement.lang` and `dir`, and
exposes a typed dictionary. English renders on the server; the stored locale is
applied after hydration. Tool copy remains English, and no hreflang is emitted
(see MULTILINGUAL_GUIDE.md).

## Expansion plan (2026-12-18)

New tools, real per-tool icons (served from `public/icons/` at `/icons/...`), category expansion
waves, and the authored blog hierarchy (`/blog` → `/blog/<sub-blog>` → `/blog/<sub-blog>/<article>`
→ `/blog/<sub-blog>/<article>/<sub-article>`) are specified in
[MASTER_PROMPT_EXPANSION.md](./MASTER_PROMPT_EXPANSION.md). The 2026-12-18 audit snapshot is in
[EXPANSION_AUDIT.md](./EXPANSION_AUDIT.md).

## Failure behaviour

| Failure | Behaviour |
|---|---|
| Unknown tool slug | 404 via `notFound()` |
| Category without tools | 404, excluded from sitemap |
| Missing component | maintenance notice (should never ship; caught by check) |
| GitHub API unavailable | `/activity` shows the reason and links GitHub |
| Netlify form unreachable | contact form shows email fallback |
| `localStorage` unavailable | preferences fall back to defaults, no crash |
