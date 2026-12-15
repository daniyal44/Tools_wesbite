# SEO Monitoring Plan

**Recorded baseline:** 25 November 2026
**Source:** GSC export `...Performance-on-Search-2026-11-24`, Web search, last 3
months, 2026-10-13 → 2026-11-22.

---

## 1. Baseline to compare against

| Metric | Baseline | Note |
|---|---|---|
| Clicks | **8** | 6 desktop, 2 mobile |
| Impressions | **11,707** | 98 % of them between 9–22 Nov |
| CTR | **0.07 %** | Meaningless at this scale; track it, do not optimise it yet |
| Average position | **≈ 50.6** | Desktop 50.59, mobile 53.19 |
| Pages with impressions | 1,000 (export cap) | ~half are retired URL families |
| Queries with impressions | 1,000 (export cap) | 1 query produced clicks |
| Indexed / not indexed | 842 / 233 (per 2026-11-16 coverage export) | Not re-measured; no coverage export supplied |
| Review-snippet impressions | 368 (0 clicks) | Attached to retired review pages |

Save the current GSC export. **Do not overwrite it.** Every later comparison
should use the same filters (Web search, same date window length).

---

## 2. What to check, and when

Assume the fixes in `SEO_CHANGELOG.md` are deployed on **day 0**.

### Day 7 — "did anything break?"
- Run `node scripts/verify-deploy.mjs` against the deployed URL. It checks the
  sitemap count and composition, every `/articles/*`, `/blog/*` and
  `/ai-tools/article/*` redirect, and that each target returns 200. A non-zero
  exit means something regressed.
- `/robots.txt` contains no `/_next/` rule; `/sitemap.xml` returns 200.
- GSC → Sitemaps: re-submit, confirm status "Success", URLs discovered ≈ 567.
- GSC → Page indexing: has "Discovered – currently not indexed" started to fall,
  or is it still 232? *Expect little movement yet.*
- Impressions will likely **drop** in the first week. That is the retired pages
  leaving the index. Do not panic and revert.

### Day 14
- GSC → Performance → Pages: confirm `/articles/*` and `/ai-tools/article/*` have
  been replaced by their targets in the landing-page list.
- Confirm the retired URL families are no longer accumulating impressions.
- Check the four "position ≤ 20" opportunities by hand:
  `/ai-tools/tool/janitor-ai` (converting), `/ai-tools/tool/casetext-cocounsel`
  (position 10.1, 0 clicks), `/ai-tools/tool/nomi-ai`, `/ai-tools/tool/chai-ai`.

### Day 28
- Compare 28 days post-fix against the 28 days before deployment, same filters.
- Track: clicks, impressions, CTR, average position, and **the count of indexed
  canonical URLs** (this is the real success metric for this project, not clicks).
- Page indexing: if "Discovered – currently not indexed" is unchanged after 28
  days, export the URL list and check whether the affected URLs are the retired
  families (expected) or live tool pages (a new problem).

### Day 56
- Re-check the speech-to-text cluster: has position moved at all for
  "speech to text" / "voice to text"? If it is still 65–80, the constraint is
  site authority, and no amount of on-page work will fix it.
- Decide whether file-based transcription shipped; if it did, evaluate that page
  separately from the dictation page.
- Review whether any live tool page is still stuck in "Crawled – currently not
  indexed" — that is the signal for the tool-page boilerplate work.

---

## 3. Metrics that actually matter here, in order

1. **Indexed canonical URLs** (566–567 total, all of them real pages).
2. **Share of impressions landing on live canonical URLs** (target: 100 %; today
   roughly half land on retired families).
3. **Queries with a position ≤ 20** — count them, not clicks. Clicks follow.
4. Clicks.
5. CTR — last, and only for URLs already in the top 20.

## 4. Warning signs that a fix made things worse

| Signal | Likely cause | First thing to check |
|---|---|---|
| Indexed URL count *falls* below ~500 | Redirects chained or 404ing | `curl -I` each redirect target; confirm the tool slug exists |
| Total impressions fall and stay below 1,000/day for 14 days | Retired pages were the entire impression base and the live pages do not replace them | Landing-page report: are `/tools/*` pages gaining, or nothing? |
| A tool page returns 404 | Category/slug mismatch | `getToolBySlug` returns the tool, but `tool.category !== category` in the route → intentional 404 |
| `/blog` still indexed after 56 days | Redirect not deployed | Check the deployed `next.config`, not the repo |
| GSC reports "Page with redirect" for `/articles/*` at scale | Expected and desirable | Nothing — this is the goal |

## 5. Do not do

- Do not request indexing for individual retired URLs.
- Do not re-submit the sitemap more than once per meaningful change.
- Do not use the Indexing API — it is for job postings and livestreams, not
  utility pages.
- Do not attribute every later movement to these changes; the site has almost no
  link equity and its positions will drift on their own.
- Do not promise or expect a specific ranking improvement. Nothing here guarantees
  indexing or traffic.
