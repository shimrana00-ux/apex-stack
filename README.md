# Eleanor Ridge — Independent Digital Products

**Explore the live portfolio:** https://shimrana00-ux.github.io/apex-stack/portfolio/

Eleanor Ridge is the parent company and portfolio owner for a growing collection of independently branded digital products. Products retain their own names, positioning, audiences, product roadmaps, and customer experiences. The parent company provides shared ownership, standards, infrastructure, and long-term strategic direction.

The portfolio currently indexes 50 browser applications across business software, quantitative finance education, developer tooling, productivity, games, and creative computing. Three additional productivity sub-tools are available within the Productivity Apps hub.

## Company and product architecture

- **Parent:** Eleanor Ridge.
- **Product brands:** Each product may develop an independent brand, domain, audience, and go-to-market strategy.
- **Shared foundation:** Products may reuse common engineering, privacy, accessibility, analytics, support, and quality standards.
- **Ownership:** The intended portfolio model is parent-owned independent brands. This repository documents the product architecture; it does not by itself establish legal subsidiaries or corporate entities.
- **Product freedom:** A product does not need “Eleanor Ridge” in its customer-facing name. Parent attribution can appear in appropriate legal, about, or portfolio contexts.

See [Brand Architecture](docs/BRAND_ARCHITECTURE.md).

## Product principles

- **Free access:** all currently published app features remain available without premium tiers or paywalls.
- **Privacy-aware defaults:** browser-only tools should process data locally where practical and clearly disclose any network transfer.
- **Evidence over hype:** financial and quantitative tools must disclose data sources, timestamps, assumptions, fees, slippage, and model limitations. No simulated result is presented as verified investment performance.
- **Quality before claims:** automated smoke tests are a baseline, not a substitute for app-specific functional, security, accessibility, and reliability reviews.
- **Independent product identity:** naming, visual identity, messaging, and growth strategy should fit each product's actual audience.

## Explore product families

- **Business:** pricing, margins, invoices, quotes, lead tracking, subscriptions, spreadsheet audits, and option payoff education.
- **Developer:** JSON, regular expressions, cron schedules, API inspection, orchestration, and software experiments.
- **Quantitative finance:** option payoff modeling and the developing research toolkit; live market connectivity and production-grade backtesting are not implied unless explicitly documented in each product.
- **Productivity:** notes, habits, files, receipts, flashcards, workflows, and session tools.
- **Games & creative:** puzzle games, graphics, physics, audio visualization, shaders, and procedural experiments.

## Engineering and research standards

See [Quantitative Research Standards](docs/QUANT_RESEARCH_STANDARDS.md), [SaaS Architecture](docs/SAAS_ARCHITECTURE.md), and [Release Quality Gates](docs/RELEASE_GATES.md).

## Build and test

The repository uses GitHub Actions to validate app entry points, directory coverage, inline JavaScript syntax, and browser smoke tests before publishing GitHub Pages. See `.github/workflows/pages.yml` and `scripts/smoke.mjs`.

## Core links

- Portfolio: https://shimrana00-ux.github.io/apex-stack/portfolio/
- Repository: https://github.com/shimrana00-ux/apex-stack
- Sitemap: https://shimrana00-ux.github.io/apex-stack/sitemap.xml

## APEX STACK game

The repository also contains APEX STACK, a precision tower-stacking game. Play: https://shimrana00-ux.github.io/apex-stack/

MIT License.
