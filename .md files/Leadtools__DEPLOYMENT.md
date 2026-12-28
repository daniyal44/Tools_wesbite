# Deployment

## Host

Netlify, building from `main` of `daniyal44/Tools_wesbite`.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `.next` |
| Node | 22 |
| Plugin | `@netlify/plugin-nextjs` |
| `NPM_FLAGS` | `--legacy-peer-deps` |

Configuration lives in `netlify.toml`, including security headers and cache
policy.

## Environment variables

| Variable | Required | Scope | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_BASE_URL` | Recommended | build + runtime (public) | Canonical origin, read only by `src/lib/site.ts`. Defaults to `https://leadtools.netlify.app`. |
| `GITHUB_TOKEN` | Optional | server only | Raises GitHub API limits for `/activity` and allows a private repository. Never exposed to the browser. |

Do not commit `.env` files. `.env` and `.env.production` are ignored.

## Release procedure

1. `npm run check` — typecheck, lint, catalogue, brand check, tests.
2. `npm run build` locally.
3. `npm run verify:sitemap -- --base http://localhost:3000 --check-status`
   after `npm start`.
4. Push to `main`; Netlify builds.
5. `npm run verify:deploy` against production (routes, redirects, host).
6. `npm run verify:sitemap -- --base https://leadtools.netlify.app --check-status`.
7. Submit changed URLs with `npm run indexnow` if its key is configured.

## Post-deploy smoke test

- `/` renders the LeadTools logo and a tool count matching the registry.
- `/tools` filters work; a category with no tools returns 404.
- One text tool and one upload tool process input.
- `/activity` shows real dates or the explicit unavailable state.
- `/robots.txt` lists the production sitemap; `/sitemap.xml` uses the
  production host only.
- `/llms.txt` returns text/plain.

## Rollback

Netlify keeps previous deploys: publish an earlier successful deploy from the
Netlify UI. No database migration is involved, so rollback is safe.

## Domain migration

If the production host changes, set `NEXT_PUBLIC_BASE_URL` in Netlify and
rebuild — the sitemap, canonicals, Open Graph URLs and schema all read from it.
`/robots.txt` is generated, so it needs no edit. `public/llms.txt` contains the
host in prose and must be updated by hand.
