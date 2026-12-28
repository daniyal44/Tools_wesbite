# GA4 Event Plan

**Date:** 25 November 2026
**Status:** PLAN ONLY. No analytics code exists in the project.

---

## 1. Verified current state

| Check | Result | Evidence |
|---|---|---|
| GA4 / gtag installed | **No** — no `gtag`, `dataLayer`, `G-` measurement ID or `googletagmanager` anywhere in `src/` | full-source search |
| Other analytics (Plausible, Umami, PostHog) | **No** | full-source search |
| Third-party scripts | AdSense loader only (`pagead2.googlesyndication.com`, client `ca-pub-5869892726772309`) | `src/app/layout.tsx:191` |
| Privacy policy position | "Leadtools does not currently run a separate analytics product, session recorder, or …" | `src/app/privacy/page.tsx:203` |

Consequence: **Search Console is currently the only measurement source**, and it
measures impressions and clicks only. Nothing measures whether a visitor actually
used a tool. That is the largest measurement gap in this project — the site cannot
tell a 1,000-impression page that never completed a task from one that works.

**Do not deploy tracking code without a consent decision** (§6). Adding GA4 to a
site under AdSense review, while the privacy policy says no analytics product is
run, would make that policy statement false.

---

## 2. Event schema

Naming follows GA4 recommended-event conventions (snake_case, `object_action`).
All events fire client-side. **Never** send file contents, file names, user text,
prompts, passwords or any tool input/output.

### 2.1 Tool funnel

| Event | When | Parameters | GA4 mapping |
|---|---|---|---|
| `tool_view` | tool page mounts, once per page view | `tool_slug`, `tool_category`, `execution_mode` | `page_view` custom param |
| `tool_start` | first user input/valid submit in a tool | `tool_slug`, `input_kind` (`text`/`file`/`none`) | `begin_checkout`-style funnel step → custom |
| `tool_complete` | a successful output is produced | `tool_slug`, `duration_bucket` (`<2s`, `2-10s`, `>10s`) | custom |
| `tool_error` | validation or processing failure surfaced to the user | `tool_slug`, `error_class` (`validation`/`decode`/`memory`/`unsupported`) | custom — **no error text** |
| `tool_download` | user saves an output file | `tool_slug`, `file_kind` (`image`/`pdf`/`audio`/`video`/`text`) | `file_download` |
| `tool_copy` | user copies output to clipboard | `tool_slug` | custom |

`execution_mode` matters: 212 tools run in the browser and 1 (`ai-utility`) sends
input to a server. The distinction is already in the data model and should be a
reporting dimension, not a guess.

### 2.2 Discovery and navigation

| Event | When | Parameters |
|---|---|---|
| `site_search` | AI-directory filter or any search box submits | `search_term` (**strip** anything resembling a person or email), `result_count`, `surface` (`ai-tools`/`tools`) |
| `category_filter` | a category/pricing/platform filter is applied | `category_slug`, `filter_type`, `surface` |
| `tool_card_click` | a tool tile is clicked from a hub or related-tools block | `tool_slug`, `source_module` (`hub`/`related`/`search`/`footer`) |

### 2.3 AI directory

| Event | When | Parameters |
|---|---|---|
| `ai_profile_view` | AI tool profile mounts | `ai_slug`, `ai_category`, `has_pricing` |
| `ai_provider_outbound_click` | "Visit Official Site" is clicked (`src/app/ai-tools/tool/[slug]/page.tsx`) | `ai_slug`, `destination_domain` |

This is the AI directory's only real conversion: a visit that ends on the vendor's
site. It is currently unmeasured.

### 2.4 Content

| Event | When | Parameters |
|---|---|---|
| `article_related_tool_click` | a related tool is opened from an article or guide body | `source_path`, `tool_slug` |
| `scroll_75` | 75 % scroll depth on article/guide pages | `page_path` |

Do not use ad interactions as conversion or growth events. Do not fire anything on
`adsbygoogle` elements.

---

## 3. Funnels to build

**Utility:** impression (GSC) → organic click (GSC) → `tool_view` → `tool_start` →
`tool_complete`.
The drop from `tool_start` to `tool_complete` is the product-quality metric that
matters. A page with 785 impressions (voice-to-text) and zero completions is a
different problem from one with zero starts.

**AI directory:** organic click → `ai_profile_view` →
`ai_provider_outbound_click`.

**Content:** organic click → `scroll_75` / article engagement →
`article_related_tool_click` → `tool_start`.

GSC and GA4 join only at aggregate dimensions (landing page, date, country,
device). Never attempt to attribute an individual query to a user.

---

## 4. Implementation sketch (when approved)

- One module, e.g. `src/lib/analytics.ts`, exporting a single `track(event,
  params)` that no-ops when `window.gtag` is absent. No duplicate event systems.
- Instrumentation points:
  - `src/components/tools/tool-page.tsx` — page view, and the shared shell for
    start/complete where the shell owns the interaction.
  - Individual tool components — emit `tool_complete` / `tool_error` at the
    point where the result is actually produced, because the definitions
    (`executionMode`, `requiresUpload`) differ per tool.
  - `src/app/ai-tools/tool/[slug]/page.tsx` — outbound click.
  - `src/app/ai-tools/ai-tools-client.tsx` — filters and search.
- Load GA4 with `strategy="afterInteractive"` and only after consent resolves.
- Consent: the site has **no CMP**. AdSense for EEA/UK/CH traffic requires a
  Google-certified CMP; analytics consent must be wired into the same decision.

---

## 5. What must not happen

- No file names, no uploaded content, no prompts, no chat text, no emails in event
  parameters.
- No user IDs, no cross-site identifiers added by hand.
- No event fired on ad clicks or ad impressions.
- No analytics before the privacy policy is updated to match reality.

---

## 6. Blocked on

| Item | Owner decision needed |
|---|---|
| GA4 property + measurement ID | Create/authorise |
| Consent management platform | Choose a certified CMP (shared with AdSense requirement) |
| Privacy policy wording | Update §8 of `src/app/privacy/page.tsx` once tracking exists |

Until these are settled, treat Search Console as the measurement baseline and do not
claim the site measures tool completion — it does not.
