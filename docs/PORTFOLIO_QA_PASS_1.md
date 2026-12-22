# Portfolio functional QA — pass 1

## Scope

This first QA pass covers the 50 standalone portfolio products and all 3 nested Productivity tools: **53 HTML entry points total**.

This is an engineering baseline, not a claim that all products are production-ready. Automated browser probes cannot replace deeper product-specific acceptance testing, security review, accessibility review, or testing against real user workflows.

## Automated checks in the current suite

- Repository and build checks validate the 50 unique portfolio records, 50 standalone app entry points, all 53 total HTML pages, and embedded JavaScript syntax.
- Browser smoke checks open each of the 53 pages and verify HTTP success, a document title, visible page content, and no uncaught browser errors.
- Product-specific interaction checks cover the portfolio search and filters; the 2048 game family; spreadsheet CSV import, XSS-safe preview and export; JSON formatting; regex matching/replacement; cron preview; API Inspector sample responses; invoice and quote editing; lead pipeline search; timestamp notes; and margin calculations/export.
- Remaining products receive a safe generic interaction probe against an editable control, an appropriate visible action, a range control, or a canvas where available.
- Mobile horizontal-overflow checks now include all 53 pages, including the three nested Productivity tools.
- Game smoke tests seed a deterministic random source so a random initial board cannot create false failures.

## Static audit observations

The source inspection of all 53 HTML pages found:

- All 53 pages have a document title.
- 25 pages lack a meta description:
  - API Inspector
  - Audio Visualizer
  - Clipboard Vault
  - Cron Builder
  - File Sorter
  - Spaced Repetition Flashcards
  - Fluid Dynamics
  - GLSL Shader Sandbox
  - Habit Ledger
  - Invoice Generator
  - JSON Formatter
  - Lead Tracker
  - Markdown Journal
  - Particle Studio
  - Procedural Particle Storm
  - Quote Builder
  - Receipt & Warranty Vault
  - Regex Tester
  - Session Manager
  - Spatial Physics Canvas
  - SVG Path Morphing Suite
  - Timestamp Notes
  - Volumetric Raymarching Studio
  - WebGL Depth Distortion Engine
  - Visual Workflow Builder
- 52 pages lack a canonical URL tag.
- 51 pages lack Open Graph title metadata.
- A byte-for-byte content comparison found that `infernoxbt1` and `wealth-playbook-toolkit` are exact duplicate HTML files, even though they are listed as separate products. This needs a product-identity decision and should not be counted as two distinct functional products until differentiated.\n- A simple static source scan found explicit browser network API usage in PulseCheck (the endpoint monitor). This should be reviewed to ensure endpoint requests are user-initiated, explained, and safely handled.
- No direct `eval()` or `new Function()` usage was found by the same static scan. This is a narrow scan, not a security certification.
- Many tools use local browser storage. Their persistence, data-loss, import/export, and privacy behavior needs app-specific verification.

## Known limitations and next fixes

1. The generic interaction probe is not a full workflow test. Each product needs a defined happy path, invalid-input test, edge-case test, persistence test where applicable, and export/import test where applicable.
2. Visual and keyboard accessibility need a dedicated pass: semantic labels, focus order, keyboard operability, contrast, reduced motion, and screen-reader behavior.
3. Mobile overflow is checked automatically, but touch gestures and mobile-specific workflows still need manual or targeted automated tests.
4. Local-only tools must say when data stays on the device and what happens if browser storage is cleared. Any network-enabled behavior must disclose its destination and purpose.
5. Financial calculators must have independent known-answer tests, boundary tests, and clearly stated assumptions. They must not imply live market data or investment execution without verified integrations.
6. Security-sensitive workflows need dedicated tests for untrusted input, CSV/HTML injection, URL validation, storage boundaries, and data export.

## Fixes identified in pass 1\n\n- Fixed a 288px mobile horizontal overflow in ApplyTrack by allowing the responsive grid child and table wrapper to shrink and scroll within the viewport. The mobile overflow check now covers all 53 pages.\n- Added a focused ApplyTrack browser workflow test for creating an application, verifying browser-local persistence after reload, and exporting CSV.\n- Corrected the spreadsheet-audit test to wait for the asynchronous local file read before asserting escaped preview text.\n- Added known-answer option payoff regressions and corrected short-call maximum profit and short-put maximum loss calculations.\n\n## Release status

The portfolio is still under active QA. Passing the smoke suite means only that the tested baseline checks passed for the current commit. It does not certify the product as production-ready.

All current features remain free and unlocked. This QA effort does not add subscriptions, paywalls, or premium restrictions.


## Decision 4A — Infernox Tools differentiation

The duplicate `infernoxbt1` page has been replaced on the QA branch with an independent local-first developer workbench. Wealth Playbook remains at `wealth-playbook-toolkit`.

The new Infernox page implements Base64 UTF-8 encode/decode, URL component encode/decode, SHA-256 checksums, JWT payload decoding (explicitly not signature verification), and UUID v4 generation. The portfolio listing and CollectionPage item metadata now identify Infernox Tools as a Developer product.

A dedicated product specification records the scope, privacy boundaries, known non-goals, and next quality improvements in `docs/INFERNOX_TOOLS_PRODUCT_SPEC.md`.

The product-specific Playwright checks are being validated on the current branch. Until the full workflow is green, this implementation is committed but not approved for merge or production deployment.


## Decision 5A — expanded 53-page static audit

A follow-up source audit inspected all 53 HTML entry points on the QA branch. It reconfirmed the existing metadata backlog: 25 pages without meta descriptions, 52 without canonical tags, and 51 without Open Graph titles. These remain tracked defects; this pass does not claim the SEO backlog is fixed.

A narrow source scan found no direct `eval()` or `new Function()` usage in the inspected pages. This is not a security certification and does not rule out other injection, DOM, storage, or dependency risks.

Browser storage is used by multiple tools. Those apps require product-specific verification of persistence, import/export validation, corruption recovery, and safe handling of untrusted imported content. PulseCheck contains network functionality and needs focused review of user consent, destination validation, and clear disclosure before any endpoint request.

The next functional QA wave should prioritize data-bearing tools (ApplyTrack, OpenLedger, Receipt & Warranty Vault, Clipboard Vault, File Sorter, Habit Ledger, Flashcards, Invoice Generator, Quote Builder, Lead Tracker, and Workflow Builder), then finance calculators and creative tools. Each needs explicit happy-path, invalid-input, persistence, export/import, and mobile acceptance checks rather than a generic page-open test.

The expanded static audit is diagnostic only. It does not establish that all 50 products are feature-complete or production-ready.
