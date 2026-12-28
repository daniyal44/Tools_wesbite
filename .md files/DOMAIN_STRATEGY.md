# Domain Strategy

**Date:** 25 November 2026
**Status:** PROPOSAL ONLY. No DNS, domain or canonical change has been made.
**Decision required:** approve, postpone, or reject (see §6).

---

## 1. Verified facts

| Fact | Value | Evidence |
|---|---|---|
| Current origin | `https://leadtools.netlify.app` | `src/app/layout.tsx:20` |
| Canonical source | `process.env.NEXT_PUBLIC_BASE_URL` with a hardcoded fallback to the Netlify URL | `layout.tsx:20`, `sitemap.ts:22`, `robots.ts:4`, `feed.xml/route.ts:6`, `api/indexnow/route.ts:10` |
| Config drift | `src/app/tools/[category]/[slug]/page.tsx:34` hardcodes `'https://leadtools.netlify.app'` and ignores the env var | source inspection |
| `metadataBase` | derived from the same `baseUrl` | `layout.tsx:51` |
| Custom domain owned | **UNKNOWN** — no evidence in the repo, no DNS access | — |
| GSC property | `https://leadtools.netlify.app/` (URL-prefix property) | supplied Search Console link |
| Verification token | Google site verification is a DNS/meta token tied to the current property | `layout.tsx:86-92` |
| AdSense | loader `ca-pub-5869892726772309`, **zero ad units rendered** | `layout.tsx:191`; ad-unit search returns nothing |
| Backlinks | **UNKNOWN** — no referring-domain data available | — |
| Indexed URL count | 842 indexed; deployed sitemap had 1,093 URLs | GSC figures in `MASTER_SEO_AUDIT.md` §6 |

The architecture is already migration-ready: five of six URL sources read
`NEXT_PUBLIC_BASE_URL`. One file does not.

---

## 2. Does a custom domain fix indexing or ranking?

**No.** Google treats a Netlify subdomain as a normal host. `*.netlify.app` pages
index and rank; the 234 non-indexed URLs are a content/architecture problem, not a
subdomain problem. There is no evidence in the supplied data that the hostname is
the cause, and search policy contains no such rule.

What a custom domain does affect:

- **Brand control and trust** — a real benefit for an AdSense-reviewed site.
- **Link equity** — a migration forfeits short-term stability while 301s are
  reprocessed; some ranking fluctuation is expected and is not a bug.
- **Operational risk** — DNS, SSL, property re-verification, AdSense re-review.

Confidence that migration would *improve* rankings: **low**. Confidence that it
would cause temporary fluctuation: **high**.

---

## 3. Recommendation

**Do not migrate now.** Sequence it *after* the current fix batch is deployed and
measured (4–6 weeks), because a migration performed on top of unverified redirects
makes it impossible to attribute a change in performance to either cause.

When ready, the migration is domain-only — no path changes — which keeps the risk
manageable.

---

## 4. Migration plan (if approved later)

### 4.1 Prerequisites

1. Custom domain registered and owned by the site owner (not by an agency).
2. Full inventory of currently-indexed URLs captured from GSC (the 842 figure, as
   a CSV export) — this is the 301 checklist.
3. Current fix batch deployed and `npm run verify:deploy` green.
4. AdSense: confirm the site record before touching DNS.

### 4.2 Code changes (small, because of `NEXT_PUBLIC_BASE_URL`)

| File | Change |
|---|---|
| `src/app/tools/[category]/[slug]/page.tsx:34` | replace hardcoded origin with `process.env.NEXT_PUBLIC_BASE_URL \|\| '<origin>'` — **fix this regardless of migration** |
| Netlify env | set `NEXT_PUBLIC_BASE_URL=https://<domain>` |
| `netlify.toml` | domain handled at the DNS/CDN layer; keep the `/robots.txt` cache header |
| `public/robots.txt` | sitemap line points at the origin (currently `https://leadtools.netlify.app/sitemap.xml`) — must be updated or generated |

Note: `robots.txt` in `public/` is static, so it will not follow the env var. Either
generate it from the route handler at migration time or edit the static file in the
same commit.

### 4.3 Redirects

Path structure is unchanged, so **every old URL maps by hostname substitution
only**:

```
https://leadtools.netlify.app/<path>  ->  301  https://<domain>/<path>
```

Implement at the CDN/DNS layer (Netlify domain alias with a redirect rule), not with
1,000 individual `next.config` entries. The existing internal redirects
(`/articles/*`, `/blog/*`, `/ai-tools/article*`) continue to work unchanged because
they are path-relative.

### 4.4 Search Console and AdSense

1. Add the new domain as a **Domain property** (DNS TXT) — do not delete the old
   property.
2. Keep the old property for 12 months to monitor 301 pickup and catch broken
   redirects.
3. Submit the new sitemap under the new property.
4. AdSense: add the new site, verify ownership, then wait for review. Do not remove
   the old site record until the new one serves ads.

### 4.5 Post-migration monitoring (first 30 days)

| Check | Cadence |
|---|---|
| 301 coverage: sample 50 old URLs, expect exactly one hop | day 1, 3, 7 |
| New property: indexed count trend | weekly |
| Old property: impressions declining to near zero | weekly |
| Rank/impression volatility on the top 20 pages | weekly, no intervention |
| `verify:deploy` against the new origin | after DNS cutover |

---

## 5. Cost of reversal

After 301s have been crawled, moving back is a second migration. Reversal risk is
high and slow; that is why this needs explicit approval rather than an autonomous
decision.

---

## 6. What is needed from the owner

1. Is a domain already owned? (UNKNOWN here.)
2. If not, is the owner willing to register one and keep it for 5+ years?
3. Approval to run the migration after the current batch is measured — or a
   decision to stay on the subdomain permanently (a legitimate choice).

**No action will be taken without an explicit answer to (3).**
