# Release Quality Gates

A successful static build and browser smoke test prove only the checks they execute. They do not establish full feature completeness, security, accessibility conformance, or SaaS readiness.

## Gate 0 — Inventory
- Every published route has an owner, purpose, category, status, and support/documentation path.
- The live directory, sitemap, repository, and app count agree.
- Each app is labeled accurately: prototype, functional tool, beta, or production-ready.

## Gate 1 — Functional correctness
- Happy path, invalid input, boundary values, empty state, reset, import/export, and error states tested.
- Calculations independently checked against known test vectors.
- Browser console and network failures reviewed.
- Mobile and desktop layouts checked; keyboard-only path verified.

## Gate 2 — Security and privacy
- No secrets in source or browser bundles.
- Imported content is escaped and validated.
- Storage scope and network transfers disclosed.
- Cross-origin, injection, file parsing, and unsafe URL cases tested.
- If accounts/cloud data exist: authorization and row-level security tested for both allow and deny cases.

## Gate 3 — Accessibility and performance
- Semantic landmarks, labels, accessible names, focus visibility, contrast, and reduced-motion behavior reviewed.
- Automated accessibility scan plus manual keyboard and screen-reader spot checks.
- Core Web Vitals measured on representative mobile and desktop pages; avoid fabricated performance scores.

## Gate 4 — SEO and discoverability
- Unique title, meta description, canonical URL, social metadata, and indexable page content for every app.
- XML sitemap and robots.txt valid and consistent with published routes.
- Structured data validates and matches visible content.
- No doorway pages, keyword stuffing, duplicate titles, or unsupported claims.
- Search Console ownership and indexing status checked by the site owner.

## Gate 5 — Quantitative research
- Data source, timestamp, adjustment method, assumptions, fees, slippage, benchmark, and limitations visible.
- Out-of-sample and walk-forward methodology documented.
- Leakage and reproducibility checks pass.
- Metrics independently validated; simulated results never presented as realized returns.

## Gate 6 — Release
- Required checks green on the exact release commit.
- Deployment succeeds and public routes are checked after propagation.
- Rollback commit or known-good deployment is available.
- Release notes state what is implemented, changed, tested, and still limited.

## Status vocabulary
- **Verified:** exact test or external check passed.
- **Implemented:** code exists; this alone does not imply verification.
- **Planned:** not yet implemented.
- **Limited:** works only within stated constraints.
- **Blocked:** requires credentials, provider access, infrastructure, or a decision not available to the project.
