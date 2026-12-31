# Eleanor Ridge Repository Excellence Standard

**Purpose:** make every public repository a credible, useful, discoverable software product or engineering project—not merely a code dump.

This standard is applied by repository type. A browser app, Rust library, game, CLI, and backend service must not be forced into the same launch pattern.

## 1. Product and repository identity

Every repository must state, near the top of its README:

- What it does, who it is for, and the problem it solves.
- Its current maturity: prototype, experimental, beta, or stable.
- The primary action: open the live demo, install the package, run the CLI, or read the research.
- The license and supported platforms.
- Honest limitations, dependencies, and data-handling behavior.

Use Eleanor Ridge branding consistently where the project is part of the company portfolio. Preserve original project identity where it has independent technical value; do not rename libraries or break package identity merely for uniform branding.

## 2. Working experience

Choose the right experience for the project:

| Repository type | Required primary experience |
|---|---|
| Browser app / calculator | Live demo, sample input, clear output, mobile layout, keyboard access |
| Library / SDK | Install instructions, minimal working example, API reference, supported targets |
| CLI / developer tool | Copy-paste quick start, sample command, expected output, error guidance |
| Backend / service | Architecture diagram, local setup, environment-variable example, health check, safe demo path |
| Game / interactive experiment | Playable demo, controls, objective, screenshots or short capture |
| Research / quant tool | Methodology, datasets and sources, reproducible example, assumptions, limitations |

A demo link must point to a working experience. Never label a preview, static screenshot, or unverified route as a live product.

## 3. Evidence and benchmarks

- Include tests that cover the product's critical behavior, not just syntax.
- Publish benchmarks only when the benchmark procedure, hardware, dataset, version, and comparison method are documented.
- Keep benchmark results reproducible and distinguish measured results from estimates.
- Include sample inputs and expected outputs.
- Do not fabricate users, downloads, stars, performance, security certifications, or customer results.

## 4. Documentation

README minimum structure:

1. One-sentence value proposition.
2. Status and demo/install link.
3. Screenshot or demo capture when it adds value.
4. Key features.
5. Quick start.
6. Examples and expected output.
7. Tests.
8. Architecture or methodology where relevant.
9. Privacy/security and limitations.
10. License, attribution, and contribution path.

Avoid filler badges. Badges must link to real workflows, releases, license files, or live endpoints.

## 5. Distribution and discovery

- Use a clear repository description and relevant GitHub topics.
- Add a canonical project URL when one exists.
- Provide social preview artwork that accurately represents the product.
- Use search-friendly page titles and descriptions for hosted demos.
- Link related Eleanor Ridge tools without keyword stuffing.
- Add a clear issue/feedback path and contribution guide where contributions are welcome.
- Make sharing the demo and its useful output straightforward where appropriate.

## 6. Quality and security gates

Before a release:

- Run project-specific unit and integration tests.
- Run formatting, lint, type checks, and build checks when applicable.
- Check links and demo routes.
- Test core workflows in a real browser for web products.
- Verify mobile layout and keyboard navigation.
- Review dependency and secret exposure risks.
- Document permissions, network calls, local storage, telemetry, and data retention.
- Verify the deployed URL after release.

No blanket claim that every repository is production-ready. Record what was tested and what remains unverified.

## 7. Release scorecard

Score each applicable dimension 0–2:

- Identity and README clarity
- Working demo or install path
- Functional tests
- CI/build reliability
- Security and privacy disclosure
- Accessibility / platform support
- Distribution metadata
- Reproducibility / benchmark evidence

Interpretation:
- **0–5:** incomplete foundation
- **6–10:** usable project, gaps remain
- **11–14:** strong release candidate
- **15–16:** flagship-quality candidate

A score is an internal checklist, not proof of market demand or commercial success.

## 8. Rollout sequence

1. Inventory and classify every repository.
2. Audit README, demo/install path, license, tests, CI, security, and distribution metadata.
3. Fix foundational issues and establish a reusable standard.
4. Upgrade high-potential flagship projects first.
5. Roll the standard across remaining repositories by type.
6. Verify every changed repository independently and publish a truthful portfolio status.

**Free-access policy:** do not add paywalls, subscriptions, or payment processing without explicit approval.
