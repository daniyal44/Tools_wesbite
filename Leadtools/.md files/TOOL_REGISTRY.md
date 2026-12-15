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

Run `npm run check:catalog` for the authoritative numbers. At the end of this
release it reported 224 registered tools across 19 categories with tools.
