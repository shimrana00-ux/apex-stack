# Eleanor Ridge — a connected portfolio of browser tools and software products

[![Live](https://img.shields.io/badge/Live-shimrana00--ux.github.io-2ea44f)](https://shimrana00-ux.github.io/apex-stack/) [![Eleanor Ridge](https://img.shields.io/badge/Eleanor_Ridge-200_tools-0b3d2e)](https://shimrana00-ux.github.io/fin/) [![Built by Shimran Alam](https://img.shields.io/badge/Built_by-Shimran_Alam-blue)](https://github.com/shimrana00-ux)

**Explore the live portfolio:** https://shimrana00-ux.github.io/apex-stack/portfolio/

**Portfolio milestone:** 102 directory-listed apps, including browser-based financial calculators and the Job-to-Cash Suite. Each runs locally in the browser; this count describes portfolio entries, not 102 independently hosted SaaS businesses.

**200 Financial Products catalog:** https://shimrana00-ux.github.io/fin/ — the full Eleanor Ridge financial-tools catalog (dividend, valuation, quant, 13F, portfolio, personal finance, bonds, options, macro, tax, real estate, crypto risk). Education only, not financial advice.

Eleanor Ridge is an independent software company building a connected portfolio of browser applications across business, quantitative finance, developer tooling, productivity, games, and creative computing. The directory includes direct links to each product, with additional productivity tools available within the Productivity Apps hub.

## Product principles
- **Free access:** all currently published app features are available without premium tiers or paywalls.
- **Privacy-aware defaults:** browser-only tools should process data locally where practical and clearly disclose any network transfer.
- **Evidence over hype:** financial and quantitative tools must disclose data sources, timestamps, assumptions, fees, slippage, and model limitations. No simulated result is presented as verified investment performance.
- **Quality before claims:** automated smoke tests are a baseline, not a substitute for app-specific functional, security, accessibility, and reliability reviews.

## Explore product families
- **Business:** pricing, margins, invoices, quotes, lead tracking, subscriptions, spreadsheet audits, and option payoff education.
- **Developer:** JSON, regular expressions, cron schedules, API inspection, orchestration, and software experiments.
- **Quantitative finance:** option payoff modeling and the developing research toolkit; live market connectivity and production-grade backtesting are not implied unless explicitly documented in each product.
- **Productivity:** notes, habits, files, receipts, flashcards, workflows, and session tools.
- **Games & creative:** puzzle games, graphics, physics, audio visualization, shaders, and procedural experiments.

## Customer acquisition workspace

**[Eleanor Ridge Growth Desk](https://shimrana00-ux.github.io/apex-stack/portfolio/apps/growth-desk/)** is a free, browser-local workspace for prospect qualification, outreach stages, follow-up queues, funnel counts, personalized message drafting, and CSV/JSON export. It does not send messages or upload prospect data. Its conversion metrics describe only the records entered locally; they are not independent analytics or evidence of market demand.

## Featured business workflow

**[Eleanor Ridge Job-to-Cash Suite](https://shimrana00-ux.github.io/apex-stack/portfolio/apps/job-to-cash-suite/)** connects lead capture, cost-plus quote creation, quote acceptance, invoice generation, payment-status tracking, customer records, and portable JSON/CSV backups. It is free and browser-local by default; it does not provide cloud sync or process payments.

See [Job-to-Cash Suite Architecture and Data Handling](docs/JOB_TO_CASH_SUITE.md) for the workflow, shared local data model, backup/restore behavior, privacy boundaries and verification scope.

## Local publishing utilities

**[Eleanor Ridge X Poster](tools/x-poster/)** is a local Streamlit utility for publishing a single post through the user's own X developer credentials. Credentials stay in the user's local environment or untracked `.env` file; the app is not hosted on GitHub Pages and does not store credentials in an Eleanor Ridge account. See its setup and limitations in [tools/x-poster/README.md](tools/x-poster/README.md).

## Commercial strategy and customer validation
See [Commercial Strategy & Product-Market-Fit Operating Plan](docs/COMMERCIAL_STRATEGY.md) for the initial service-business beachhead, customer discovery plan, pilot metrics, monetization hypotheses, unit economics, and evidence gates. Use the [Job-to-Cash Customer Acquisition Playbook](docs/JOB_TO_CASH_OUTREACH.md) for personalized outreach, discovery interviews, pilot qualification, and weekly evidence tracking. All current features remain free and unlocked; no revenue or product-market-fit claims are made without evidence.

## Engineering and research standards
See [Quantitative Research Standards](docs/QUANT_RESEARCH_STANDARDS.md), [SaaS Architecture](docs/SAAS_ARCHITECTURE.md), and [Release Quality Gates](docs/RELEASE_GATES.md). The portfolio-wide [Repository Excellence Standard](docs/REPOSITORY_EXCELLENCE_STANDARD.md) defines product-specific quality and launch requirements, while the [100-repository Audit Register](docs/REPOSITORY_AUDIT_REGISTER.md) tracks the rollout honestly.

## Build and test
The repository uses GitHub Actions to validate app entry points, directory coverage, inline JavaScript syntax, and browser smoke tests before publishing GitHub Pages. See `.github/workflows/pages.yml` and `scripts/smoke.mjs`.

## Core links
- Portfolio: https://shimrana00-ux.github.io/apex-stack/portfolio/
- Repository: https://github.com/shimrana00-ux/apex-stack
- Sitemap: https://shimrana00-ux.github.io/apex-stack/sitemap.xml

## APEX STACK game
The repository also contains APEX STACK, a precision tower-stacking game. Play: https://shimrana00-ux.github.io/apex-stack/

MIT License.


## Job-to-Cash Suite pilot
- Product: https://shimrana00-ux.github.io/apex-stack/portfolio/apps/job-to-cash-suite/
- Pilot overview and interactive quote example: https://shimrana00-ux.github.io/apex-stack/portfolio/apps/job-to-cash-pilot/
- Discovery interview guide, pilot metrics and consent checklist: [docs/JOB_TO_CASH_PILOT.md](docs/JOB_TO_CASH_PILOT.md)

The pilot introduction form creates a local text file only; it does not submit or transmit participant information. No interviews, pilot participants, testimonials or commercial outcomes are claimed until they actually occur.
