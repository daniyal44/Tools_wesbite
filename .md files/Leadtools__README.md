# LEADTOOLS documentation

This folder holds the project documentation. Files that tooling requires at the
repository root (`README.md`, `AGENTS.md`, `CLAUDE.md`, `LICENSE`) stay there.

| Document | What it covers |
|---|---|
| [PRD.md](./PRD.md) | Product requirements, users, journeys, acceptance criteria |
| [AUDIT_REPORT.md](./AUDIT_REPORT.md) | Repository audit at the start of this transformation |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Runtime architecture, data flow, rendering model |
| [TECH_STACK.md](./TECH_STACK.md) | Dependencies, versions and why each is used |
| [FEATURES.md](./FEATURES.md) | User-facing capabilities that exist today |
| [TOOLS_CATALOG.md](./TOOLS_CATALOG.md) | Generated catalogue of every registered tool |
| [TOOL_REGISTRY.md](./TOOL_REGISTRY.md) | Registry contract, routes, categories |
| [TOOL_DEVELOPMENT_GUIDE.md](./TOOL_DEVELOPMENT_GUIDE.md) | How to add a working tool |
| [SEO_STRATEGY.md](./SEO_STRATEGY.md) | Technical and on-page SEO |
| [AEO_STRATEGY.md](./AEO_STRATEGY.md) | Answer-engine content rules |
| [GEO_STRATEGY.md](./GEO_STRATEGY.md) | Generative-engine discoverability |
| [INTERNATIONAL_SEO.md](./INTERNATIONAL_SEO.md) | hreflang status and language plan |
| [MULTILINGUAL_GUIDE.md](./MULTILINGUAL_GUIDE.md) | Interface languages and translation policy |
| [PERFORMANCE.md](./PERFORMANCE.md) | Loading strategy and measurement notes |
| [SECURITY.md](./SECURITY.md) | Threat model, headers, file handling |
| [PRIVACY.md](./PRIVACY.md) | Data handling, cookies, storage keys |
| [TESTING.md](./TESTING.md) | Automated checks and how to run them |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Netlify, environment variables, release steps |
| [DOMAIN_MIGRATION.md](./DOMAIN_MIGRATION.md) | Rebrand and domain migration record |
| [COMPETITOR_RESEARCH.md](./COMPETITOR_RESEARCH.md) | Public competitor observation and gaps |
| [CHANGELOG.md](./CHANGELOG.md) | Changes made in this release |
| [ROADMAP.md](./ROADMAP.md) | Planned work, clearly separated from shipped work |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Contribution rules |
| [KNOWN_ISSUES.md](./KNOWN_ISSUES.md) | Known limitations and open questions |
| [FINAL_QA_REPORT.md](./FINAL_QA_REPORT.md) | What was tested in this release and the results |
| [MASTER_PROMPT_EXPANSION.md](./MASTER_PROMPT_EXPANSION.md) | Master expansion prompt: new categories/tools, real icons, blog hierarchy, SEO/AEO/GEO, phased waves, honest scoring |
| [EXPANSION_AUDIT.md](./EXPANSION_AUDIT.md) | Read-only audit snapshot (2026-12-18): counts, icon wiring defect, mismatches, duplicates, stale docs |

## Ground rules used throughout

1. **No invented numbers.** Counts come from the registry (`npm run check:catalog`).
2. **No fake functionality.** A tool ships only with a working component.
3. **No thin content.** Retired per-tool review stubs stay retired.
4. **No unverifiable claims.** Processing location comes from each tool's
   `executionMode`, not from marketing copy.
5. **Measurements are labelled.** Anything not measured this release is listed
   as not measured, not estimated.
