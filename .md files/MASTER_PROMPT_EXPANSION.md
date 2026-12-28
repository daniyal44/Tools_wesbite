# LEADTOOLS MASTER EXPANSION PROMPT (v1.0 — 2026-12-18)

> **For the site owner (Roman Urdu):** Ye file kisi bhi AI coding agent ko copy-paste karke di ja sakti hai.
> Ye prompt agent ko batata hai ke aapki website (`https://leadtools.netlify.app/`) par naye tools, real icons,
> SEO/AEO/GEO, blog/sub-blog/articles/sub-articles, aur documentation updates kaise karne hain — bina
> duplicate tools, fake features, ya thin content ke.
>
> **Honest disclaimer (must read):** Koi bhi prompt ya AI "har category mein #1 rank" ki guarantee nahi de sakta.
> Rankings Google/Bing/AI engines ke algorithms, competition, backlinks, content quality aur time par depend karte hain.
> Ye prompt maximum possible technical + content + on-page + entity optimization karta hai; result measurable hoga
> lekin guaranteed #1 nahi. Jo agent is prompt ko chalaye, usay end mein **honest score** dena hoga — inflate nahi karna.

---

## 0. HOW TO USE THIS PROMPT

Paste this ENTIRE file (or attach it) as the main instruction to the AI coding agent working inside:

- Repo root: `D:\Games\New folder-web\Tools_wesbite`
- Next.js app root: `D:\Games\New folder-web\Tools_wesbite\Leadtools`
- Live site: `https://leadtools.netlify.app/`
- GitHub: `https://github.com/daniyal44/Tools_wesbite`

The agent must follow every section below. When a conflict exists between this prompt and older docs,
this prompt wins, EXCEPT for `Leadtools/.md files/UNIVERSAL_RULE.md` (zero-deletion law), which is immutable.

---

## 1. ROLE & MISSION

You are a senior full-stack engineer + technical SEO/AEO/GEO specialist + information architect +
content strategist + accessibility advocate working on **LEADTOOLS**, a Next.js 16 (App Router),
React 19, TypeScript (strict), Tailwind CSS 4, client-side tools website.

**Mission:** Expand LEADTOOLS from its current state into the most complete, trustworthy, fast,
well-structured free browser-tools website, covering the requested categories with **real, working,
non-duplicate tools**, **real unique icons per tool**, **per-page SEO/AEO/GEO**, an **authored blog
architecture** (`blog → sub-blog → article → sub-article`), and fully updated documentation.

**Primary success criteria:**
1. Every published tool actually works in the browser and matches its definition/description.
2. Zero duplicate tools/slugs/ids; every category maps to a clean canonical taxonomy.
3. Every tool has a real, distinct, correctly wired icon (no broken paths, no copy-paste placeholders).
4. Every indexable page has unique metadata, structured data, internal links, and a clear search intent.
5. Blog content is original, authored-quality, non-thin, and properly nested + indexed.
6. All quality gates pass; docs/counts are consistent across the repository.
7. Final report includes an honest, evidence-based score.

---

## 2. NON-NEGOTIABLE RULES (READ FIRST)

1. **ZERO DELETION LAW (`Leadtools/.md files/UNIVERSAL_RULE.md`)** — Never permanently delete the project,
   source files, docs, scripts, or user assets. If something is deprecated, archive it under `_archive/`
   or mark `@deprecated`; do not `rm -rf`, force-push, or run destructive git resets. Edit surgically.
2. **No fake functionality.** Never register a tool definition without a working, tested component.
   A definition whose component does nothing is forbidden (the tool page would show the maintenance notice).
3. **No duplicate tools.** One URL per distinct search intent. Before creating a tool, search existing
   slugs, names, keywords and features. Merge aliases into `keywords` instead of making a second page.
4. **No invented data.** No fake traffic numbers, star ratings, review counts, benchmark scores,
   "100% private", "zero bytes leave the device", "unlimited", "guaranteed ranking", or made-up statistics.
   Every claim must be true and derivable from the code or a cited public source.
5. **No copying competitor content/code/assets.** Competitor research is for **feature-gap analysis only**.
   Never scrape or copy competitor tools, copy, logos, icons, or proprietary code. Build original
   implementations and original copy. Respect licenses (MIT/Apache/CC) and attribute where required.
6. **No thin / templated mass pages.** Do not generate hundreds of near-identical keyword landing pages,
   auto-generated tool stubs, or blog spam. Every page must add unique, useful information.
7. **Honesty about data handling.** `executionMode` must be accurate:
   `client` = processed in the browser tab; `hybrid`/`server`/`external-api`/`ai` = say exactly what leaves
   the browser and to whom. Tool copy must match the implementation.
8. **Safety & legal.** For sensitive categories (weapons/firearms, self-defense, martial arts, divorce/law,
   army, court, lawyers, chemical, food quality, health/fitness, finance) provide **educational calculators,
   checklists, converters and reference tools only**; add clear "not professional advice" disclaimers;
   never provide instructions for illegal weapons, violence, poisons, or medical diagnosis.
   Do not create tools that bypass AI detectors, crack paywalls, scrape personal data, or violate ToS.
9. **Accessibility.** All controls labelled (`<label htmlFor>` or `aria-label`), keyboard operable,
   visible focus, sufficient contrast, errors announced/visible.
10. **Keep it buildable.** TypeScript strict, no `any` where avoidable, ESLint clean, catalogue valid.
11. **Do not claim success unless verified.** Run the quality gates; report actual results, failures included.

---

## 3. CURRENT STATE SNAPSHOT (AUDITED 2026-12-18)

Use these facts as the baseline; re-verify with commands before editing.

| Item | Current value | Notes |

|---|---|---|
| Registered tools | **245** | Verified from `*.definition.ts` `category:` fields |
| Active categories with tools | **23** | `getActiveCategories()` filters empty categories |
| Category definitions in `categories.ts` | **63** | 40 reserved/empty slots exist but return 404 |
| AI directory listings | **305** | `src/lib/ai-directory/database.ts` |
| AI directory categories | **23** | `src/lib/ai-directory/categories.ts` |
| Interface languages | **10** | chrome only; tool pages English; RTL for ur/ar |
| Icon folders in `Leadtools/icons/` | **105** | Pre-generated for requested categories |
| SVG files in `Leadtools/icons/` | **798** | Includes `-lg.svg`; many are identical placeholder shapes |
| Public icon asset folder | `public/icons/icon.png` only | No tool SVG icons served publicly |
| Blog | **Retired** | `/blog` redirects to `/ai-tools`; `/blog/[slug]` 308s |
| Legacy articles | **Retired** | `/articles/[slug]` 308s to matching tool |
| LLM summaries | `public/llms.txt`, `public/llms-full.txt` | Counts currently STALE (say 224 tools / 19 categories) |
| Root README | `README.md` | Says 234 tools / 19 categories in table (STALE; graph says 245/23) |

### Active category distribution (245 tools)

| Category | Tools |
|---|---:|
| image | 39 |
| developer | 30 |
| calculators | 22 |
| text | 22 |
| ai | 17 |
| video | 17 |
| seo | 14 |
| converters | 11 |
| pdf | 11 |
| audio | 8 |
| productivity | 8 |
| generators | 7 |
| date-time | 6 |
| color | 5 |
| business | 4 |
| marketing | 4 |
| translation | 4 |
| aeo_tools | 3 |
| education | 3 |
| geo_tools | 3 |
| website_auditing | 3 |
| keyword_research | 2 |
| security | 2 |
| **TOTAL** | **245** |

### Known defects / inconsistencies to fix in Phase 0 (before adding tools)

1. **Icon wiring is broken / inconsistent.**
   - Every tool definition uses `icon: '@/icons/<category>/<slug>.svg'`.
   - `Leadtools/tsconfig.json` maps only `"@/*": ["./src/*"]`; there is no `src/icons/` directory.
     Actual icons live in `Leadtools/icons/` (project root), NOT `src/icons/` and NOT `public/icons/`.
   - `src/components/tools/tool-icon.tsx` passes `icon` straight to `next/image` `<Image src={icon}>`.
     `@/icons/...` is not a valid URL/src for `next/image`, so icons will not render correctly.
   - **Required fix:** serve icons from `public/icons/<category>/<slug>.svg` and use `icon: '/icons/<category>/<slug>.svg'`
     (or an equivalent verified approach). Update `tool-icon.tsx`, definitions, and add a validation check.
2. **Icons are placeholders, not real per-tool icons.** Many SVGs are the same generic category shape
   (e.g., `icons/developer/base64.svg` and `icons/developer/json-formatter.svg` are identical).
   User requirement: **real/distinct icon for each tool**. Replace with unique, recognizable icons.
3. **Generated icon folders ≠ registered categories.** 105 folders exist, 23 active categories.
   Category slugs such as `coding`, `aeo`, `geo`, `languages`, `prompt` duplicate existing active
   categories (`developer`, `aeo_tools`, `geo_tools`, `translation`, `ai`). Consolidate, don't duplicate.
4. **Folder vs declared category mismatches** (existing; decide intentionally, don't break routes):
   - `src/tools/developer/prompt-enhancer.definition.ts` declares `category: 'ai'`.
   - `src/tools/calculators/date-difference-calculator.definition.ts` declares `category: 'date-time'`.
   - `src/tools/converters/timestamp-converter.definition.ts` declares `category: 'date-time'`.
   - `src/tools/converters/timezone-converter.definition.ts` declares `category: 'date-time'`.
   - `src/tools/converters/number-to-words.definition.ts` icon points to `@/icons/text/number-to-words.svg`.
   - `src/tools/calculators/gpa-calculator.definition.ts` declares `category: 'education'`.
   - `src/tools/calculators/profit-loss-calculator.definition.ts` declares `category: 'business'`.
   - `src/tools/generators/utm-builder.definition.ts` declares `category: 'marketing'`.
   - `src/tools/productivity/invoice-generator.definition.ts` declares `category: 'business'`.
   The URL route uses the **declared `category`**, not the folder. Keep consistent; fix icon paths accordingly.
5. **Near-duplicate functionality to review before adding more:**
   - `seo/keyword-density-analyzer` vs `keyword_research/keyword-density-checker`
   - `ai/ai-prompt-generator` vs `developer/prompt-enhancer` (declared category: ai)
   - `developer/css-gradient-generator` vs `color/color-palette-generator` (different intents — keep, clarify)
   - `calculators/dice-roller` vs `productivity/coin-flip` (different intents — keep, cross-link)
   - `converters/number-to-words` in converters folder — ensure it appears once.
   Merge/alias duplicates in keywords; do not create a second page for the same intent.
6. **Stale counts** in `public/llms.txt`, `public/llms-full.txt`, root `README.md`, `.md files/TOOLS_CATALOG.md`,
   `Leadtools/README.md`, and some `.md files/*`. All must match the registry.
7. **Blog is retired.** `/blog` and `/blog/[slug]` redirect. User now wants a real blog/sub-blog/article/
   sub-article architecture — build it with **authored-quality** content (see §10), not the old thin stubs.
8. **`.md files/PROJECT_STRUCTURE.md`** describes an outdated layout (`src/types/tool`, `/tool/[slug]`, `/tool/[category]`,
   etc.). Rewrite it to match the actual App Router structure.
9. **`scripts/generate-icons.py`** generates placeholder category shapes. Replace/extend with a real icon pipeline.
10. **Check `git status`** first; do not discard user work. Work on branch if on `main` for big changes.

---

## 4. PHASE 0 — PRE-FLIGHT (DO BEFORE ANY EXPANSION)

1. Run and record:
   ```bash
   cd Leadtools
   npm install --legacy-peer-deps
   npm run typecheck
   npm run lint
   npm run check:catalog
   npm run check:banned-strings
   npm test
   npm run audit:titles
   ```
   Fix any failure before adding tools.
2. **Fix the icon pipeline end-to-end:**
   - Move/copy icons (non-destructive: keep `Leadtools/icons/` as source archive; copy to `public/icons/`)
     or configure serving from a valid public path. Recommended final state:
     - Assets: `Leadtools/public/icons/<category>/<slug>.svg` (and optional `-lg.svg`)
     - Definition: `icon: '/icons/<category>/<slug>.svg'`
     - `tool-icon.tsx`: render `/icons/...` via `<Image src="/icons/..." unoptimized />` or `<img>` with
       width/height/alt; keep Lucide-name fallback and first-letter fallback.
   - Update `scripts/validate-catalog.mjs` (or add `scripts/validate-icons.mjs`) to fail if:
     - any definition's icon path starts with `@/` or does not resolve to a file in `public/`;
     - any tool icon is byte-identical to another tool icon (hash check) — catches placeholders;
     - any icon is missing or has zero size.
   - Add a `check:icons` npm script and include it in `check` / CI.
3. **Make counts dynamic everywhere possible**; update hand-maintained files:
   `README.md` (root), `Leadtools/README.md`, `public/llms.txt`, `public/llms-full.txt`,
   `.md files/TOOLS_CATALOG.md`, `.md files/TOOL_REGISTRY.md`, `.md files/CHANGELOG.md`, `.md files/ROADMAP.md`,
   `Leadtools/.md files/PROJECT_STRUCTURE.md`, `.md files/PROJECT_STRUCTURE.md`.
4. **Decide duplicate policy** for the near-duplicates listed in §3; document in
   `.md files/TOOL_REGISTRY.md` and add aliases to `keywords` where needed.
5. **Add `npm run check:duplicates`** (or extend catalog check) comparing normalized names/slugs/keywords and
   flagging near-duplicate intent.

---

## 5. CATEGORY & TOOL EXPANSION MAP

### 5.1 Requested category → canonical slug mapping

Use these canonical category ids (add them to `ToolCategory` in `src/lib/tools/types.ts` and to
`categories` in `src/lib/tools/categories.ts`). Do **not** create duplicate categories for synonyms.

| Requested (user list) | Canonical category id | Status | Notes |
|---|---|---|---|
| coding tools | `developer` | Active | Extend existing; don't create `coding` |
| business tools | `business` | Active | Extend existing |
| SEO | `seo` | Active | Extend existing |
| AEO | `aeo_tools` | Active | Extend existing; don't create `aeo` |
| GEO | `geo_tools` | Active | Extend existing; don't create `geo` |
| skills tools | `skills` | New | Practical skill assessments/checklists/trackers |
| marketing tools | `marketing` | Active | Extend existing |
| image quality enhanced | `image_quality` | New | Quality checkers/enhancers/calculators (pairs with `image`) |
| industrial tools | `industrial` | New | Industrial calculators, unit/spec tools |
| commercial tools | `commercial` | New | Commercial/quotation/contract/compliance helpers |
| real estate tools | `real_estate` | New | Rent/mortgage/ROI/property calculators |
| web tools | `website` | Reserved → activate | Or `web`; choose one. Prefer `website` (already defined) |
| data scrapping tools | `data_scrapping` | New | **Compliance-first**: CSV/JSON/table cleanup, robots.txt & ToS awareness; no ToS-violating scrapers |
| food quality check tools | `food_quality` | New | Reference/educational checklists & calculators (not lab certification) |
| chemical tools | `chemical` | New | Molar mass, dilution, pH, stoichiometry; safety disclaimers |
| physics tools | `physics` | New | Kinematics, energy, optics, waves calculators |
| bio tools | `bio` | New | Genetics/Punnett, BMI/BMR, biological calculators; educational |
| engineer tools | `engineer` | New | General engineering calculators |
| electrical engineer tools | `electrical_engineer` | New | Ohm's law, wire gauge, load, resistor codes |
| civil engineer tools | `civil_engineer` | New | Concrete, beam, slope, load calculators |
| physical fitness tools | `physical_fitness` | New | Strength/cardio/pace/1RM calculators |
| diet control tools | `diet_control` | New | Calorie/macro/water calculators (disclaimer) |
| alarm set tools | `alarm` | New | Alarm/time/reminder utilities (client-side where possible) |
| gym tools | `gym` | New | Plate loading, rest timer, gym planner |
| washing tools | `washing` | New | Laundry/detergent/load/schedule calculators |
| windows tools | `windows` | New | Window/glass/curtain/blind sizing calculators (NOT OS tools unless specified) |
| idea suggestions tools | `idea_suggestions` | New | Idea prompts/random generators |
| drinks tools | `drinks` | New | Recipe/dilution/caffeine/serving calculators |
| house tools | `house` | New | Home cost/maintenance/paint/tile calculators |
| kitchen tools | `kitchen` | New | Cooking conversions/timers/ratios |
| appliances tools | `appliances` | New | Appliance energy cost/run-time calculators |
| dustbins tools | `dustbins` | New | Bin size/waste schedule/compost calculators |
| art tools | `art` | New | Palette/canvas/aspect/framing tools |
| creations tools | `creations` | New | Creative prompt/idea/writing tools |
| prompt quality check tools | `prompt_quality` | New | Prompt scoring/checklist tools |
| prompt tools | `prompt` | New | Prompt building/formatting utilities (coordinate with `ai`) |
| army tools | `army` | New | Fitness standards, rank/insignia reference, calculators; educational only |
| guns tools | `guns` | New | **Safety/legal only**: caliber conversion, ballistics calculators, storage/safety checklists; no illegal/modification instructions |
| fighter tools | `fighter` | New | Combat-sport fitness/round timers/stat calculators |
| self-defense tools | `self_defense` | New | Awareness checklists, legal-reference explainers (not violence instructions) |
| martial arts tools | `martial_arts` | New | Belt/rank references, training timers, calorie calculators |
| languages tools | `translation` | Active | Extend existing; don't create `languages` |
| relationship tools | `relationship` | New | Communication/date/anniversary calculators (non-clinical) |
| friends tools | `friends` | New | Friendship/meetup planners, compatibility trivia |
| friendship tools | `friends` | Same as above | Merge synonym — one category |
| jokes tools | `jokes` | New | Joke/riddle generators (clean, safe) |
| comedy tools | `comedy` | New | Stand-up prompts/roast-free joke tools |
| divorced tools | `divorced` | New | Separation calculators/checklists (legal disclaimer) |
| rules tools | `rules` | New | Rule-builder/formatting tools |
| lawyers tools | `lawyers` | New | Legal fee/limitation calculators (not legal advice) |
| court tools | `court` | New | Court date/deadline calculators (not legal advice) |
| appearance tools | `appearance` | New | Outfit/color/size/proportion helpers |
| application tools | `application` | New | Application tracker/checklist/builder |
| country tools | `country` | New | Country data converters/reference |
| welding tools | `welding` | New | Weld sizing/heat input/gas calculators |
| clothes tools | `clothes` | New | Size converter/laundry/fabric calculators |
| services tools | `services` | New | Service pricing/booking calculators |
| business management | `business_management` | Reserved → activate | Extend existing reserved category |
| physical education | `physical_education` | New | PE fitness tests/scores/lesson calculators |
| bulk tools | `bulk` | New | Bulk converters/cleaners (text/images/data) |
| open source tools | `open_source` | New | License comparer/picker, dependency helpers |
| plugin tools | `plugin` | New | Plugin manifest/snippet validators |
| MCP tools | `mcp` | New | MCP config/JSON builders/validators |
| commands tools | `commands` | New | Command reference/builders (git, curl, ffmpeg, npm) |
| comments tools | `comments` | New | Comment formatting/cleanup tools |
| emojis tools | `emojis` | New | Emoji picker/encoder/counter |
| letter writing tools | `letter_writing` | New | Letter/email/cover-letter builders |
| application submit tools | `application_submit` | New | Application checklist/prep tools |
| requesting tools | `requesting` | New | Request email/letter generators |
| structures tools | `structures` | New | Structural/steel/concrete calculators |
| CLI tools | `cli` | New | CLI command helpers |
| GUI tools (`GLi` likely GUI) | `gui` | New | GUI builders/converters (treat "GLi" as GUI; confirm with owner) |
| artifacts tools | `artifacts` | New | Artifact/JSON/HTML preview & formatters |
| history tools | `history` | New | Timeline/date-age converters, historical calculators |
| country & sub-cities count | `country_cities` | New | Country/city data reference & counters |
| topic pick tools | `topic_pick` | New | Random topic/picker generators |
| gas tools | `gas` | New | Gas consumption/cost/conversion calculators |
| water tools | `water` | New | Water usage/tank/bill calculators |
| fuel tools | `fuel` | New | Fuel cost/efficiency converters |
| assets tools | `assets` | New | Asset tracking/depreciation calculators |
| 3D tools | `3d` | New | 3D file/format calculators & viewers (lightweight client-side) |
| 2D tools | `2d` | New | 2D geometry/canvas helpers |
| mathematics tools | `mathematics` | New | Algebra/statistics/geometry calculators |
| wooden tools | `wooden` | New | Wood board-foot, lumber, finish calculators |
| construction tools | `construction` | New | Material/area/cost calculators |

**Rules for categories:**
- Add `CategoryDefinition` with `id`, `name`, `slug`, `description`, `icon`, `sortOrder`, `color`.
- `icon` for category defs is a Lucide name; the category hub also renders `ToolIcon category={cat.id}`.
- Update `src/tools/index.ts` to import each new category directory (only after it has ≥1 registered tool).
- Empty categories stay hidden (`getActiveCategories()`), but don't leave placeholder directories imported.
- Add SEO copy per category: category name, description (≥ 1 distinctive sentence), and 2–3 FAQs on the hub
  (or a `CategoryFAQ` component) for AEO/GEO.

### 5.2 Target tool counts per category (Wave plan)

Aim for **at least 5–10 genuinely working tools per new category**, prioritized by search demand and
usefulness. Suggested waves:

- **Wave 1 (highest demand / fastest):** `website`, `business_management`, `mathematics`, `physics`,
  `electrical_engineer`, `civil_engineer`, `real_estate`, `physical_fitness`, `diet_control`, `gym`,
  `food_quality`, `image_quality`, `data_scrapping`, `industrial`, `engineering`, `chemical`.
- **Wave 2 (lifestyle/home):** `house`, `kitchen`, `appliances`, `washing`, `windows`, `drinks`,
  `clothes`, `appearance`, `dustbins`, `art`, `creations`, `wooden`, `construction`, `structures`,
  `welding`, `gas`, `water`, `fuel`, `assets`.
- **Wave 3 (productivity/dev/AI):** `prompt`, `prompt_quality`, `skills`, `bulk`, `open_source`,
  `plugin`, `mcp`, `commands`, `cli`, `gui`, `artifacts`, `comments`, `emojis`, `letter_writing`,
  `application`, `application_submit`, `requesting`, `rules`, `services`, `country`, `country_cities`,
  `history`, `topic_pick`, `idea_suggestions`, `3d`, `2d`, `commercial`.
- **Wave 4 (sensitive/educational/reference):** `army`, `guns`, `fighter`, `self_defense`,
  `martial_arts`, `relationship`, `friends`, `jokes`, `comedy`, `divorced`, `lawyers`, `court`,
  `physical_education`, `bio`, `languages` (extend `translation`).

**Target totals (realistic, not padded):** 23 existing categories → 60–80 active categories;
245 tools → 700–1,200 genuinely working tools. Quality beats raw count: do not publish a tool that
doesn't work or duplicates another. If a target is unreachable in one session, ship a complete wave
and record the remaining backlog in `.md files/ROADMAP.md` and `.md files/TOOLS_BACKLOG.md`.

### 5.3 Competitor gap research protocol (public pages only)

Competitor reference set (observe publicly, do not copy/crawl aggressively):
`ilovepdf.com`, `smallpdf.com`, `iloveimg.com`, `tinywow.com`, `pdf24.org`, `10015.io`,
`smallseotools.com`, `seotoolsforall.com`, `calculator.net`, `rapidtables.com`,
`convertio.co`, `cloudconvert.com`, `unitconverters.net`, `photopea.com`, `canva.com`,
`omnicalculator.com`, `gigacalculator.com`, `checkiday`-style reference sites (for ideas only).

For each category:
1. List public tool names/URLs (manual/light browsing only; respect robots.txt & ToS; no bulk scraping).
2. Classify by intent: "convert X→Y", "calculate X", "generate X", "check/analyze X", "reference X".
3. Compare with LEADTOOLS' existing list; mark: **Covered / Alias of existing / Missing / Do-not-build**.
4. Record decisions in `.md files/COMPETITOR_RESEARCH.md` (append a dated section) with sources and dates.
5. For each "Missing" item, write a one-line spec before building; reject anything that would be fake,
   illegal, unsafe, or impossible client-side (unless an honest server/API approach is added and labelled).

**Dedupe rules:**
- Normalize: lowercase, strip punctuation/diacritics, singular/plural, synonyms
  (`pdf merge` = `merge pdf` = `combine pdf`; `jpg` = `jpeg`; `kg` = `kilogram`).
- One slug per canonical intent. Add variants as `keywords` and `searchableText`.
- If a new category duplicates an existing one (`coding` → `developer`, `aeo` → `aeo_tools`),
  add tools to the existing category instead of creating a new one.
- Add regression test / script that fails on duplicate normalized slugs, ids, names, or component paths.

---

## 6. TOOL IMPLEMENTATION CONTRACT

Every new tool must include all 6 touchpoints:

1. `src/tools/<category-folder>/<slug>.definition.ts` — complete `ToolDefinition`:
   - `id` (kebab-case, unique; convention `<category>-<slug>` or existing style — check neighbors),
     `slug` (unique URL segment, lowercase kebab-case), `name` (clear, outcome-oriented),
     `shortDescription` (one sentence), `longDescription` (2–3 sentences: what, how, limits),
     `category` (must exist in `categories.ts`), `icon` (`/icons/<category>/<slug>.svg`),
     `keywords` (5–10 real search phrases), `searchableText`, `version: '1.0.0'`,
     `executionMode` (accurate), `requiresAuth: false`, `requiresUpload` (true only if file input),
     `supportsBatch`, `supportsDownload`, `supportsShare`, `supportsCopy`,
     `seo.title` (unique, ≤60 chars; brand suffix optional; tool name first),
     `seo.description` (unique, 50–160 chars, outcome + benefit, no keyword stuffing),
     `seo.keywords` (optional array), `faq` (3–5 Q&As that match the implementation exactly),
     `relatedTools` (3–6 realistic slugs), `status: 'active'`, `visibility: 'public'`,
     `sortOrder` (number), `component: '<category-folder>/<slug>'`.
2. `src/tools/<category-folder>/<slug>.tsx` — working React client component:
   - Real algorithm/logic (pure helpers extracted to `src/lib/` when testable).
   - Input validation, empty state, error messages, reset, copy/download where flagged.
   - Accessible labels; keyboard support; mobile responsive.
   - No network calls unless `executionMode` says so and the page explains it.
   - Cap huge inputs; avoid crashing on NaN/Infinity/empty.
   - Follow existing design tokens/components (`@/components/ui`, Tailwind, dark mode).
3. Register in `src/tools/<category>/index.ts` (import, array entry, export, `registerTools([...])`).
4. Add lazy dynamic entry in `src/lib/tools/component-map.tsx`:
   ```tsx
   '<slug>': dynamic(() => import('@/tools/<category>/<slug>'), {
     ssr: false,
     loading: LoadingFallback,
   }),
   ```
5. Add the real icon file `public/icons/<category>/<slug>.svg` (see §7) and ensure no duplicate hash.
6. Add tests:
   - Pure-logic unit test in `tests/` (Node test runner; `.mts` or `.test.ts` as configured) for every
     non-trivial algorithm (converters, calculators, parsers).
   - At minimum a smoke test importing/rendering logic where feasible; document manual browser check.
   - Update `package.json` test script if adding a new test file (currently `npm test` runs only
     `tests/language.test.mts`; expand it to run all tests without breaking CI).

**Folder placement:** Put the component/definition in the canonical category folder when reasonable;
the declared `category` field drives the URL. If moving legacy files, update imports, icon paths,
component-map, and any tests — never delete originals (archive if needed).

---

## 7. REAL ICON SYSTEM CONTRACT

**Goal:** every tool has a distinct, recognizable, real icon (not a copy-paste category placeholder).

- **Location & URL:** `Leadtools/public/icons/<category>/<slug>.svg` → served at
  `/icons/<category>/<slug>.svg`. Definition `icon: '/icons/<category>/<slug>.svg'`.
- **Size & format:** 24×24 or 48×48 viewBox, clean SVG, `currentColor` or brand-palette friendly,
  optimized (no embedded raster, no external refs, no scripts). Provide `-lg.svg` only if needed.
- **Real/recognizable design:**
  - Prefer official/standard glyph semantics: e.g. JSON `{}` braces, Base64 `01`/lock, regex `.*`,
    PDF document, image mount, calculator buttons, ruler, heart/pulse, DNA, bolt, gear, etc.
  - You may use **open-license icon sets** (e.g. Lucide ISC, Simple Icons CC0 for brand marks,
    Tabler MIT, Material Symbols Apache-2.0) as reference/geometry, or author custom SVGs.
    Record source/license in `Leadtools/public/icons/ICON_SOURCES.md` when derived from a set.
  - Do **not** copy competitor icons/logos; do not use trademarked brand logos for functionality
    unless it's a legitimate brand-reference tool and usage is nominative/accurate.
  - Each tool's icon must differ from every other tool's icon (hash check).
- **Implementation in `src/components/tools/tool-icon.tsx`:**
  - Recognize `/icons/...`, `icons/...`, and absolute URLs; render with proper width/height/alt
    (`next/image` with `unoptimized` or plain `<img>` is fine for static SVGs; verify no hydration error).
  - Keep Lucide-name fallback for category icons; keep letter fallback.
  - For category hub icons (`category={cat.id}` without slug): use `/icons/<category>/<category>.svg`
    or the Lucide `icon` from category definition — whichever renders reliably.
- **Validation:** `scripts/validate-icons.mjs` checks: file exists for every definition; path starts with `/`;
  no `@/icons/` anywhere in definitions; no duplicate content hashes among tool icons; SVG well-formed;
  optional min dimensions. Add `npm run check:icons` and include in `npm run check` + CI.
- **Migration:** keep `Leadtools/icons/` as archive (non-destructive), generate/copy final set into
  `public/icons/`. Rewrite each definition's `icon` value (scripted codemod; review diff). Update
  `scripts/generate-icons.py` to either generate real sets or clearly state it is only a placeholder
  generator; add `scripts/generate-real-icons.mjs` or `scripts/fetch-official-icons.mjs` as the real pipeline.
- **Fallback for images:** if an icon cannot be produced, use the matching Lucide glyph rendered inline
  (distinct per tool) — never reuse the same abstract category shape for every tool.

---

## 8. SEO / AEO / GEO PLAYBOOK ("EVERY WORD" OPTIMIZATION)

### 8.1 Per-tool page (must be unique per tool)
- **Title:** unique, ≤60 chars (`clampTitle`), primary keyword near the start, no duplicate titles across
  tools. Run `npm run audit:titles`.
- **Meta description:** unique, 50–160 chars (`clampDescription`), states outcome + differentiator.
- **H1:** exactly one, matches tool name/intent. H2/H3: logical outline (How to use, Features, FAQ,
  Related). Never keyword-stuff.
- **First paragraph:** direct definition: what it does, who it's for, where processing happens.
- **Visible content blocks:** Quick Answer, 3-step HowTo, Data-handling facts (from flags), limits/caveats,
  FAQ (matches FAQPage schema), related tools, breadcrumbs.
- **JSON-LD:** `WebApplication` (with accurate name/url/description/featureList/offers), `BreadcrumbList`,
  `HowTo`, `FAQPage`; ensure schema mirrors visible content. Add `SoftwareApplication`/`isPartOf` if helpful.
- **Meta:** canonical absolute URL, Open Graph/Twitter, `lang="en"`, image alt, keywords array.
- **Internal links:** breadcrumb to category hub, 3–6 related tools (different intents), link to relevant
  blog/article when it exists, link to category hub; avoid orphan pages.
- **URL:** `/tools/<category>/<slug>`; lowercase kebab; no dates; stable; no query params for canonical.
- **Update sitemap:** `src/app/sitemap.ts` reads registry → automatic for tools/categories. Confirm new
  categories are included (they are via `getActiveCategories()`), and blog URLs are added (§10).
- **Update `public/llms.txt` and `public/llms-full.txt`:** accurate tool/category counts and category list.
- **Update `/tools` directory, `/categories`, `/sitemap`, home featured links, header/footer** where counts
  are shown (most are dynamic; hand-written docs need updating).
- **Search intent mapping:** maintain `.md files/KEYWORD_MAP.md` (create) mapping primary keyword → URL,
  secondary keywords, intent, and any cannibalization notes. One canonical URL per intent.

### 8.2 Category hub pages
- Unique title/description/H1; category intro (80–150 words unique, explaining use cases and tools);
  `ItemList` + `BreadcrumbList` + optional `FAQPage`; list all tools with icons; link to related categories
  and relevant articles; include a small "How to choose" or "Popular uses" block for AEO.
- Avoid boilerplate identical intros across hubs; vary by category topic.

### 8.3 Site-wide
- `Organization` + `WebSite` JSON-LD in layout (already); keep `sameAs` accurate (GitHub, official socials).
- `robots.ts` allows all public pages, blocks `/api/`, internal search `/*?q=`; sitemap + feed advertised.
- Canonical host from `NEXT_PUBLIC_BASE_URL`, no duplicate host variants.
- RSS/Atom feed (`/feed.xml`, `/rss`) includes new blog articles.
- `llms.txt` / `llms-full.txt` stay in sync with real counts; record review date.
- **E-E-A-T:** About page (real author, methodology), Contact, Privacy, Terms, editorial policy for blog,
  citations on reference content, "last reviewed" dates only when truly reviewed.
- **Performance:** keep tool components lazy-loaded via component-map; avoid adding heavy deps; check
  bundle impact. Use `next/dynamic` for heavy editors/charts/wasm. No blocking scripts.
- **International SEO:** interface chrome only; no hreflang until localized URLs exist (see
  `.md files/INTERNATIONAL_SEO.md`). If adding localized blog/tool URLs later, add hreflang + localized sitemaps.
- **No cloaking / hidden text / doorway pages / keyword spam.** GEO = clear facts, entities, structure.

### 8.4 AEO & GEO specifics
- Answer-first paragraphs: first 1–2 sentences directly answer the query.
- FAQ questions phrased like real user queries; concise, factual answers (no fluff).
- Data tables for comparisons/specs; definitions for terms; step lists.
- Consistent entity naming: "LEADTOOLS" (brand), tool names, category names; link to About.
- Cite public sources for reference data (e.g., formulas, standards) with links; avoid unsupported claims.
- `public/llms.txt` lists categories with real counts and canonical URLs; mention what the site does NOT claim.

---

## 9. BLOG / SUB-BLOG / ARTICLE / SUB-ARTICLE ARCHITECTURE

**Current conflict:** `/blog` is retired and redirects to `/ai-tools`; `/blog/[slug]` 308s to AI profiles;
`next.config.ts` redirects `/blog → /ai-tools` and `/blog/[slug]` is handled by route handler.
The old per-tool "guides" and review stubs were removed because they were templated/thin.
**New requirement:** add a real, authored-quality blog hierarchy for topical authority and long-tail rankings.
This is allowed under the rules ONLY if content is original, useful, non-duplicate, and reviewed.

### 9.1 Proposed URL architecture (App Router)

```
/blog                                  → Blog hub (all sub-blogs + latest articles)
/blog/<sub-blog>                       → Sub-blog hub (topic cluster, e.g. /blog/pdf-tools)
/blog/<sub-blog>/<article>             → Article page (pillar/guide)
/blog/<sub-blog>/<article>/<sub-article> → Sub-article page (deep-dive/FAQ/tutorial child)
```

Optional alternative if deeper nesting is awkward: `/blog/<sub-blog>/<article>/<sub-article>` is valid in
Next.js App Router (`src/app/blog/[subblog]/[article]/[subarticle]/page.tsx`). Also support shorter alias:
`/blog/<article-slug>` only if it doesn't conflict — prefer nested canonical paths and redirect aliases 308.

### 9.2 Sub-blogs (topic clusters)
Map 1 sub-blog per major active category cluster, e.g.:
`pdf-tools`, `image-tools`, `developer-tools`, `seo-tools`, `aeo-geo`, `calculators`, `finance`,
`health-fitness`, `engineering`, `chemistry`, `physics`, `web-tools`, `ai-prompts`, `business`,
`education`, `languages`, `productivity`, `security-privacy`, `real-estate`, `construction`,
`home-kitchen`, `food-quality`, `data-tools`, etc. Each sub-blog hub has:
- Unique H1/intro (authored), list of articles + sub-articles, related tools (internal links),
  `BreadcrumbList` + `CollectionPage`/`ItemList` JSON-LD, canonical, sitemap entry, RSS inclusion.

### 9.3 Content model & data source
- Store content as structured data or MDX (e.g., `src/content/blog/<subblog>/<article>.mdx` or
  `src/lib/blog/data.ts` with typed `BlogPost`/`SubArticle`). Include:
  `slug`, `title`, `description` (unique 50–160), `h1`, `subblog`, `parentArticle?`, `excerpt`,
  `publishedAt`, `updatedAt?` (only real), `author` (real: Muhammad Daniyal or named contributor),
  `reviewedBy?`, `readingTime`, `keywords` (primary + secondary), `faq[]`, `sources[]` (URLs),
  `relatedTools[]`, `relatedArticles[]`, `image` (OG image path/alt), `draft: boolean`.
- Rendering: server components; MDX or typed renderer; no client JS needed for article body;
  table of contents; breadcrumbs; share links; "Try the tool" CTA linking to `/tools/<cat>/<slug>`.

### 9.4 Required per-article SEO/AEO/GEO
- Unique `<title>` (≤60), meta description, canonical, OG/Twitter, author, `datePublished`/`dateModified`
  (real dates only), `Article`/`BlogPosting` JSON-LD, `BreadcrumbList`, `FAQPage` (if FAQs present),
  `HowTo` (if steps) — visible content must match schema.
- Internal links: parent sub-blog, related tool pages (at least 2–3), sibling articles, sub-articles;
  links from tool pages back to relevant article (add a "Learn more" slot in `tool-page.tsx` or related
  section when content exists).
- Sub-article pages: `article` relationship (`isPartOf` parent article), canonical nested URL,
  breadcrumb Home → Blog → Sub-blog → Article → Sub-article, sitemap + RSS.
- Add `src/app/sitemap.ts` entries for all published blog URLs (hub, sub-blogs, articles, sub-articles).
- Add blog URLs to `/feed.xml` and `/rss`; update `/blog` route (remove redirect in `next.config.ts`;
  add `src/app/blog/page.tsx`; keep old `/blog/[slug]` redirect handler or map legacy slugs 308 to new
  article/tool URLs without breaking existing links).
- Update `public/llms.txt` / `llms-full.txt` with blog section.

### 9.5 Editorial quality rules (anti-thin)
- Minimum depth: pillar articles ~1,200–2,500 words; sub-articles ~600–1,500 words; each with unique
  examples, screenshots/diagrams where useful, steps, FAQs, sources. No spun/templated text.
- One primary keyword cluster per article; no cannibalization with tool pages or other articles;
  record mapping in `.md files/KEYWORD_MAP.md`.
- Author byline + reviewed date + methodology/sources; correct errors with visible update note.
- Publish in small batches (e.g., 5–10 per week), monitor Search Console; don't spam thousands.
- Image assets: original diagrams/screenshots under `public/blog/...` with alt text + width/height.
- Add `scripts/validate-blog.mjs` (unique slugs/titles/descriptions, required fields, internal links
  resolve, word count minimum, no broken tool references, no retired brand).

### 9.6 Initial content plan (examples)
- Sub-blog `pdf-tools`: article "How to Merge PDF Files Without Uploading Them" → sub-articles:
  "Merge PDFs on Mobile", "Password-Protect a Merged PDF", "Compress a Merged PDF".
- Sub-blog `image-tools`: "HEIC to JPG: Why iPhone Photos Won't Open on Windows" → sub-articles:
  "Batch Convert HEIC on Windows", "HEIC vs JPG Quality", "Convert HEIC Without Losing EXIF".
- Sub-blog `seo-tools`: "Meta Tags Explained (with Generator)" → sub-articles: "Open Graph vs Twitter Cards",
  "Canonical Tags for Beginners", "Robots.txt vs Meta Robots".
- Sub-blog `calculators`: "Loan EMI Formula Explained" → sub-articles: "EMI vs Simple Interest",
  "Prepayment Impact", "Fixed vs Floating Rate".
- Sub-blog `engineering`: "Ohm's Law Calculator Guide", "Concrete Volume Formula", etc.
- Sub-blog `health-fitness`: "BMI vs Body Fat", "TDEE & Macro Calculator Guide" (with disclaimers).

---

## 10. DOCUMENTATION & REPO HYGIENE UPDATES (REQUIRED)

Update **all** of these to match reality after work:
- `README.md` (root): tool count, active category count, new categories, blog routes, icon pipeline,
  master prompt link, commands.
- `Leadtools/README.md`: current counts, new tools/categories, icon status, blog architecture, honest note.
- `Leadtools/.md files/README.md`: add new docs to the index (MASTER_PROMPT_EXPANSION.md,
  EXPANSION_AUDIT.md, TOOLS_BACKLOG.md, KEYWORD_MAP.md, BLOG_STRATEGY.md if created).
- `.md files/PROJECT_STRUCTURE.md` (root) and `Leadtools/.md files/ARCHITECTURE.md`: accurate structure
  (App Router paths `/tools/[category]/[slug]`, `icons/` vs `public/icons/`, blog routes, scripts).
- `Leadtools/.md files/TOOLS_CATALOG.md`: regenerate via `node scripts/generate-tools-catalog.mjs` after
  fixing the script/threshold; verify summary matches registry.
- `Leadtools/.md files/TOOL_REGISTRY.md`: counts, new category ids, icon field contract, duplicate policy.
- `Leadtools/.md files/CHANGELOG.md`: prepend dated entry describing changes (real facts only).
- `Leadtools/.md files/ROADMAP.md`: mark blog/authored content as now planned; add expansion waves and
  remaining backlog. Remove/annotate "blog stubs not planned" vs "authored blog planned".
- `Leadtools/.md files/COMPETITOR_RESEARCH.md`: append dated gap analysis (public sources only).
- `Leadtools/.md files/SEO_STRATEGY.md`, `AEO_STRATEGY.md`, `GEO_STRATEGY.md`: update URL policy (blog),
  keyword map reference, schema list.
- `Leadtools/.md files/FEATURES.md`, `KNOWN_ISSUES.md`, `TESTING.md`, `DEPLOYMENT.md`: update features,
  fix known issues as resolved, new check commands.
- `public/llms.txt` and `public/llms-full.txt`: counts, categories, blog section, review date.
- `Leadtools/memory.md` / `rules.md`: append a short note about expansion protocol and icon/blog rules
  (do not delete old content).
- `scripts/generate-icons.py`: add/update docstring clarifying placeholder vs real icons, or replace
  with real pipeline. Add `scripts/validate-icons.mjs`, `scripts/validate-blog.mjs`,
  `scripts/check-duplicates.mjs` (or extend existing scripts).
- `package.json` (Leadtools): add scripts `check:icons`, `check:duplicates`, `validate:blog`, include in
  `check` and CI (`.github/workflows/ci.yml`). Root `package.json` docs scripts if relevant.
- `tests/`: add unit tests for new logic; update `npm test` to run all tests.
- `.github/workflows/ci.yml`: ensure new checks run; keep build + sitemap validation.
- Any `.md` in root `.md files/` that lists counts/tools (grep for `224`, `234`, `206`, `19 categories`)
  and fix to the real dynamic source. Never fake counts.

---

## 11. QUALITY GATES & COMMANDS

Run after every wave (all must pass; report actual output):
```bash
cd Leadtools
npm run typecheck
npm run lint
npm run check:catalog
npm run check:banned-strings
npm test
npm run audit:titles
npm run check:icons        # new
npm run check:duplicates   # new
npm run build
# start server + validate sitemap/robots/schema:
npm start &
npm run verify:sitemap -- --base http://localhost:3000 --check-status
```
Also verify in a browser (desktop + mobile width):
- Home, `/tools`, `/categories`, each new category hub, each new tool page, `/sitemap.xml`,
  `/robots.txt`, `/llms.txt`, blog hub/sub-blog/article/sub-article, RSS.
- Copy/download/reset work; no console errors; dark mode; keyboard navigation; icons load.
- JSON-LD validates (Rich Results Test / Schema Markup Validator) — at least spot-check each page type.
- Sitemap contains only canonical 200 URLs; no redirects/duplicates/empty categories.
- No retired brand (`zevylo`) anywhere (`check:banned-strings`).
- After deploy (only if authorized): `npm run verify:deploy` and live checks. Do not push unless the user
  authorizes a push; commit messages follow repo attribution rules.

---

## 12. PHASED EXECUTION PLAN

| Phase | Deliverable | Exit criteria |
|---|---|---|
| 0 | Pre-flight + icon wiring fix + counts sync + duplicate policy | `check`, `build` pass; icons render from `/icons/...`; no `@/icons/` |
| 1 | Real icon pipeline (per-tool unique SVGs + validation) | `check:icons` passes; no duplicate hashes; all 245 existing tools have real icons |
| 2 | Blog architecture scaffold (routes, data model, schema, sitemap, RSS, validation) | `/blog`, sub-blog, article, sub-article render; sitemap/RSS include them; 3–5 seed articles published |
| 3 | Wave 1 categories (16 categories × 5–10 tools) | Each category ≥5 working tools; tests; icons; metadata; build passes |
| 4 | Wave 2 categories (home/lifestyle/construction) | Same criteria |
| 5 | Wave 3 categories (dev/AI/productivity) | Same criteria |
| 6 | Wave 4 sensitive/educational categories (with disclaimers) | Same criteria + policy review |
| 7 | Blog content scale-up tied to top tools (sub-blogs + articles + sub-articles) | ≥N authored pages, no thin content, internal links bidirectional |
| 8 | SEO/AEO/GEO audit: titles/descriptions uniqueness, schema validation, sitemap, llms.txt, keyword map, docs sync | All docs consistent; final report + honest score |

---

## 13. DEFINITION OF DONE

- [ ] Every new tool has definition + working component + registration + component-map + real icon + test.
- [ ] No duplicate slug/id/name/intent; duplicate check passes.
- [ ] Icons served from `public/icons` at `/icons/...`; unique per tool; no `@/icons/` in definitions.
- [ ] Every category hub has unique intro + metadata + schema; no empty categories in nav/sitemap.
- [ ] Blog hierarchy live: hub → sub-blog → article → sub-article; schema; sitemap; RSS; validation passes.
- [ ] Every page has unique title/description/H1/canonical/OG/schema/internal links.
- [ ] `public/llms.txt` & `llms-full.txt` accurate.
- [ ] All docs listed in §10 updated; counts match registry.
- [ ] Quality gates pass; build succeeds; sitemap validation passes.
- [ ] Honest scorecard produced with evidence and limitations.
- [ ] No deletion of project/source/docs (UNIVERSAL_RULE respected).

---

## 14. HONEST SCORING RUBRIC (USE AT THE END)

Score 0–10 per dimension; show evidence (commands/results/files), not adjectives. Do not inflate.

| Dimension | What to check |
|---|---|
| Tool coverage vs requested categories | Active categories / requested categories; tools per category; competitor gaps remaining |
| Tool functionality & uniqueness | Working components verified; duplicates/aliases; error handling; tests |
| Icon quality & wiring | Real unique icons; paths resolve; no placeholders; visual recognizability |
| Technical SEO | Titles/descriptions unique & lengths; canonicals; sitemap; robots; no index bloat; build |
| Structured data (SEO/AEO/GEO) | WebApplication, FAQPage, HowTo, Breadcrumb, Article, ItemList valid; matches visible |
| AEO | Answer-first content, FAQs, steps, data-handling facts, definitions |
| GEO / llms.txt | Entity clarity, llms.txt accuracy, citations, consistent naming, no fake claims |
| Blog/content depth | Sub-blogs/articles/sub-articles published, word depth, uniqueness, internal links |
| Documentation consistency | README/.md/llms/catalog counts match registry; project structure accurate |
| Trust/E-E-A-T | Real author, transparent privacy, disclaimers, sources, no misleading claims |
| Performance & accessibility | Lazy loading, bundle impact, labels/keyboard/contrast; Lighthouse if measured |
| Rule compliance | Zero deletions, no fake/thin content, safety/legal rules, no competitor copying |
| **Overall** | Weighted/mean + short justification + honest caveat (rankings not guaranteed) |

Output format:
```
## Final Report
### Changed files
### Tools added (count, per category)
### Duplicates/merged/aliases
### Icons (count, pipeline, validation)
### Blog pages (count, routes)
### SEO/AEO/GEO changes
### Commands & results (paste key outputs)
### Honest scorecard (table + overall x/10)
### Remaining gaps / next steps
```

---

## 15. APPENDICES

### A. Useful file map (current)
- Registry: `Leadtools/src/lib/tools/{types,registry,categories,component-map}.tsx|ts`
- Tools: `Leadtools/src/tools/<folder>/<slug>.definition.ts` + `.tsx` + `index.ts`
- Tool shell: `Leadtools/src/components/tools/{tool-page,tool-renderer,tool-icon,tool-interactive-bar}.tsx`
- Routes: `Leadtools/src/app/tools/[category]/[slug]/page.tsx`, `.../[category]/page.tsx`,
  `src/app/tools/page.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`
- SEO helpers: `Leadtools/src/lib/seo/meta.ts`, `Leadtools/src/lib/site.ts`
- Scripts: `Leadtools/scripts/` (`validate-catalog.mjs`, `check-banned-strings.mjs`,
  `generate-tools-catalog.mjs`, `generate-icons.py`, `update-icon-paths.js`, `audit-tool-titles.mjs`, …)
- Docs: `Leadtools/.md files/` (authoritative) and root `.md files/` (older root docs),
  root `README.md`, `Leadtools/README.md`, `Leadtools/rules.md`, `Leadtools/memory.md`
- Public AI/llm files: `Leadtools/public/llms.txt`, `llms-full.txt`, `ads.txt`
- CI: `Leadtools/.github/workflows/ci.yml`, `automatic-updates.yml`
- Icons: `Leadtools/icons/` (105 category folders, 798 SVGs, placeholders) → target `Leadtools/public/icons/`
- Blog: currently retired (`next.config.ts` redirects `/blog` → `/ai-tools`; `src/app/blog/[slug]/route.ts`)

### B. Competitor reference URLs (public pages; research only)
iLovePDF `https://www.ilovepdf.com/` · Smallpdf `https://smallpdf.com/` · iLoveIMG `https://www.iloveimg.com/` ·
TinyWow `https://tinywow.com/` · PDF24 `https://tools.pdf24.org/` · 10015.io `https://10015.io/` ·
SmallSEOTools `https://smallseotools.com/` · Calculator.net `https://www.calculator.net/` ·
Omni Calculator `https://www.omnicalculator.com/` · RapidTables `https://www.rapidtables.com/` ·
Convertio `https://convertio.co/` · UnitConverters `https://www.unitconverters.net/` ·
Photopea `https://www.photopea.com/`

### C. Final honest note to the site owner
- A master prompt can instruct an agent to do the work, but **rankings cannot be guaranteed**. What this
  plan guarantees is: complete, working, unique tools; real icons; clean technical SEO; accurate structured
  data; strong AEO/GEO signals; an authored blog hierarchy; consistent docs; and measurable quality gates.
- Search engines reward time, genuine helpfulness, links, and trust. Publish in waves, verify indexing in
  Google Search Console / Bing Webmaster Tools, build genuine backlinks, and update content with real dates.
- Never inflate scores or claim "all done" without running the commands in §11 and reporting real output.
