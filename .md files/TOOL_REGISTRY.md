# Tool registry

## Source of truth

| Path | Role |
|---|---|
| `src/lib/tools/types.ts` | `ToolDefinition`, `CategoryDefinition`, enums |
| `src/lib/tools/registry.ts` | in-memory `Map`, registration, lookup, search |
| `src/lib/tools/categories.ts` | 63 category definitions; `getActiveCategories()` filters to non-empty ones |
| `src/lib/tools/component-map.tsx` | slug → `next/dynamic` component |
| `src/tools/index.ts` | imports every category index |
| `src/tools/<category>/index.ts` | imports definitions and calls `registerTools` |

## Definition contract

| Field | Type | Notes |
|---|---|---|
| `id` | string | unique; used by `getToolById` |
| `slug` | string | URL segment; unique |
| `name` | string | visible H1 |
| `shortDescription` | string | card copy |
| `longDescription` | string | tool hero paragraph |
| `category` | `ToolCategory` | must exist in `categories.ts` |
| `icon` | string | slug or kebab-case name resolved by `ToolIcon` |
| `keywords`, `searchableText` | string[] / string | search index |
| `version` | string | displayed as `v…` |
| `executionMode` | `client \| server \| hybrid \| external-api \| ai` | drives the privacy panel |
| `requiresAuth`, `requiresUpload`, `supportsBatch`, `supportsDownload`, `supportsShare`, `supportsCopy` | boolean | drive UI and copy |
| `seo.title`, `seo.description` | string | clamped to SERP limits |
| `faq` | `{question,answer}[]` | optional; generated fallbacks otherwise |
| `relatedTools` | string[] | slugs or ids |
| `status` | `active \| beta \| maintenance \| disabled` | only `active` is public |
| `visibility` | `public \| private \| premium` | only `public` is listed |
| `sortOrder` | number | order inside category |
| `component` | string | documentation path; actual loading uses the slug in `component-map.tsx` |

## Lookup helpers

```ts
getAllTools()            // public, non-disabled
getActiveTools()         // status === 'active'
getToolBySlug(slug)
getToolsByCategory(id)
getRelatedTools(id, n)
searchTools(query)
getActiveCategories()    // categories with ≥1 tool
```

`getPopularTools()` exists but returns the first `n` active tools; it is not
usage-ranked. Do not present it as popularity without real analytics.

## Routes

| Route | Content |
|---|---|
| `/tools` | directory |
| `/tools/:category` | hub; 404 if empty |
| `/tools/:category/:slug` | tool page |
| `/categories` | active categories |
| `/sitemap` | HTML index |
| `/activity` | repository commit graph |

## Integrity rules enforced by `npm run check:catalog`

1. Every imported definition file exists.
2. `slug`, `id` and component paths are unique.
3. Every registered slug has a `component-map` entry.
4. Every map entry points at an existing `.tsx` file.
5. Declared category exists in `categories.ts`.

Warnings (not failures): a map entry without a definition, or a component path
reused across definitions.

## Current status

Run `npm run check:catalog` for the authoritative numbers.

**Audited 2026-12-18 (after expansion wave 1):** 273 registered tool definitions across 30 active categories.
Original 245 tools in 23 categories (`image` 39, `developer` 30, `calculators` 22, `text` 22, `ai` 17,
`video` 17, `seo` 14, `converters` 11, `pdf` 11, `audio` 8, `productivity` 8, `generators` 7,
`date-time` 6, `color` 5, `business` 4, `marketing` 4, `translation` 4, `aeo_tools` 3, `education` 3,
`geo_tools` 3, `website_auditing` 3, `keyword_research` 2, `security` 2) plus wave 1:
`physics` 4, `chemical` 4, `electrical_engineer` 4, `civil_engineer` 4, `real_estate` 4,
`mathematics` 4, `physical_fitness` 4.

Note: the declared `category` field in a definition determines the tool's public URL
(`/tools/<category>/<slug>`), even when the definition file sits in a differently named folder
under `src/tools/` (for example `src/tools/developer/prompt-enhancer.definition.ts` declares
`category: 'ai'`). Icon paths currently use `@/icons/...`; the expansion plan migrates them to
`/icons/...` served from `public/icons/` and adds a validation check
(see `MASTER_PROMPT_EXPANSION.md` §7).
