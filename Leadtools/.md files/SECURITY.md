# Security

## Model

The application has no accounts, no database and no user-generated content that
is rendered for other users. The attack surface is therefore:

1. the static/SSR site itself (XSS through injected content),
2. file processing in the browser (crafted files against client libraries),
3. the contact form (spam, malformed submissions),
4. the server route handlers (`/api/*`),
5. the optional GitHub token used by the activity page,
6. third-party scripts (Google AdSense).

## Controls in place

| Area | Control |
|---|---|
| Headers | `netlify.toml`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin` |
| HTML injection | React escapes by default. `dangerouslySetInnerHTML` is used only for `JSON.stringify` of schema objects and static strings — never for user input. |
| File handling | Files are processed in the browser. No upload endpoint stores files. Tools validate type and size before decoding. |
| Resource limits | Per-tool caps on file size, page count and video duration; very large inputs are rejected with a message rather than freezing the tab. |
| Secrets | Only `NEXT_PUBLIC_BASE_URL` is exposed (by design). `GITHUB_TOKEN`, if set, is read in a server module and never returned in a response. |
| Form | Netlify Forms with a honeypot and server-side validation; email and message length checked client-side too. |
| Dependencies | Installed from the committed lockfile; `npm audit` should be run before a release. |
| Redirects | Fixed 308 redirects for retired routes; no open redirect parameter. |
| External links | Share/directory links use `rel="noopener noreferrer"`. |

## Known gaps

- **No CSP.** AdSense injects scripts and the site has inline JSON-LD, so a
  policy needs testing in report-only mode first. A strict policy is on the
  roadmap.
- **No CSRF tokens.** No state-changing authenticated endpoints exist; the
  contact form is handled by Netlify.
- **No rate limiting of our own.** Netlify protects the form; `/api/*` handles
  are read-only or submission-only.
- **Client libraries parse untrusted files.** `pdfjs-dist`, `pdf-lib`,
  `ffmpeg.wasm` and image decoders are exposed to crafted input. They are kept
  current; a malformed file can still crash a tab, which is contained by the
  browser sandbox.

## Reporting

Security reports: `m.daniyalkhan490@gmail.com`. Include the tool, browser and a
reproduction. Do not include third-party personal data.

## Release checklist

- [ ] `npm audit --omit=dev` reviewed.
- [ ] No new `dangerouslySetInnerHTML` with non-static data.
- [ ] New tools validate file type and size.
- [ ] No secret added to a `NEXT_PUBLIC_*` variable.
- [ ] Headers unchanged unless reviewed.
