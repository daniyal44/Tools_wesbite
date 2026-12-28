# Decision Log

One entry per irreversible-or-costly choice. Format: decision, why, what was
rejected, what it would cost to reverse.

---

**D-01 — Redirect retired URLs to their exact replacement, not to a hub.**
The old rules sent `/articles/<slug>` to `/tools`. A hub passes almost no topical
relevance and hands the visitor a list instead of the tool they searched for. The
route handler resolves the slug in the existing registry.
*Rejected:* bulk 301 to `/tools` (cheap, but wastes the strongest remaining
positions — e.g. `/articles/fuel-cost-calculator` at 10.43).
*Reversal:* restore one `next.config.ts` redirect; handler can stay dormant.

---

**D-02 — Retire the `/blog` hub rather than populate it.**
The 314 stubs were auto-generated review templates ("Company: Unknown", template
pricing line). Populating them would mean mass-generated thin content, which is
explicitly prohibited and is an AdSense risk.
*Rejected:* rewriting 314 stubs; noindex-only (leaves a 404-ing hub in the sitemap).
*Reversal:* cheap — the redirect is one config line, but the content problem returns.

---

**D-03 — Drop `lastModified` from the sitemap entirely.**
It was `new Date()` for every URL, i.e. a false freshness signal for all 1,093
entries. Google ignores `lastModified` it cannot trust. Omitting it is honest and
carries no penalty.
*Rejected:* per-page real timestamps — requires a content-modification store the
project does not have.
*Reversal:* trivial to re-add once real timestamps exist.

---

**D-04 — Keep both `public/robots.txt` and `src/app/robots.ts` only until the
pruner runs.**
Next serves the static file first, so `robots.ts` is dead code. The static file is
the one that was wrong (`Disallow: /_next/`), so it was fixed; the route gets
deleted rather than kept in sync forever.
*Rejected:* deleting the static file and fixing the route (equivalent result, but
loses the static file's `netlify.toml` cache header contract).
*Reversal:* `git checkout src/app/robots.ts`.

---

**D-05 — Derive tool-page copy from tool flags, not per-tool prose.**
`executionMode`, `requiresUpload`, `supportsBatch`, `requiresAuth` and the category
noun produce accurate, non-duplicated copy for 213 pages without inventing claims
about tools nobody tested. Per-tool prose would either be template text again or
require 213 manual reviews.
*Rejected:* a 200-word unique paragraph per tool (that is the thin-content pattern
being removed).
*Reversal:* revert `src/components/tools/tool-page.tsx`.

---

**D-06 — Document the 234 non-indexed URLs as an inference, not an audit.**
`1,093 deployed sitemap URLs − 842 indexed = 251`, and the dominant reason in
Google's documentation for that shape is "Discovered – currently not indexed". No
Page Indexing export was ever supplied.
*Rejected:* writing a 234-row register with fabricated Google statuses.
*Reversal:* none needed; replace with real data when the export arrives.

---

**D-07 — No translated pages, no hreflang, despite non-English queries.**
The export shows query impressions in several scripts, but no evidence of a market
worth localising (8 clicks in total). Machine-translating 213 pages would create
the exact thin-content profile the site is trying to shed.
*Rejected:* `/es/`, `/de/`, `/vi/` subfolders.
*Reversal:* n/a — nothing built.

---

**D-08 — Never assert competitor rankings or volumes.**
No rank tracker is connected. Competitor evidence is limited to pages fetched live
and SERP composition. Numbers would be invented.
*Rejected:* third-party traffic estimates presented as measurements.
*Reversal:* n/a.

---

**D-09 — AdSense: keep pages ad-free until content quality is resolved.**
The loader is present but zero ad units render, so there is no ad-over-content risk
today. Adding units now, while 314 thin stubs and duplicated tool copy are still on
disk, would be self-inflicted.
*Rejected:* monetising existing traffic (there are 8 clicks; it is not worth the
eligibility risk).
*Reversal:* n/a — no units exist.

---

**D-10 — Provide a Node pruner instead of a shell script.**
This host has no bash; a `.mjs` file needs no shell and is auditable before it
runs. It refuses to run outside a `Leadtools` package root and deletes itself on
success.
*Rejected:* leaving the deletion as instructions only (second session where the
files survive), and editing files to a no-op (still leaves 314 public `.md` files
served).
*Reversal:* `git revert` the pruner commit.

---

**D-11 — Do not touch the domain until approval.**
`NEXT_PUBLIC_BASE_URL` is the intended switch and five files honour it, one does
not. A migration is a DNS + AdSense + GSC + 1,000-URL 301 operation; it is not
required for indexing or ranking.
*Rejected:* migrating now "because a subdomain looks unprofessional".
*Reversal:* large — see `DOMAIN_STRATEGY.md` §5.
