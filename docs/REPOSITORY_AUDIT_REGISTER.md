# Eleanor Ridge Repository Portfolio Audit Register

**Snapshot:** 2026-12-31  
**Owner:** shimrana00-ux  
**Scope:** 100 repositories returned by the connected GitHub repository listing.

This is an inventory and classification register, not a claim that all 100 repositories have passed an individual code, security, or deployment audit. Classification is inferred from repository names and initial README/root-file spot checks. Each repository must receive its own evidence-backed scorecard before it is described as release-ready.

## Initial classification

### Portfolio / platform / orchestration
- apex-stack
- shimrana00-ux.github.io
- -eleanors-ridge
- apex-command-center
- apex-vdom-engine
- autonomous-orchestrator

### AI, automation, and agents
- tokengate
- infernoxbt
- infernoxbt1
- stock-bot
- halite-bot
- edison-puzzle-solver

### Finance and investment education
- option-sandbox
- dividend-yield-calculator
- dividend-income-planner
- dividend-payout-ratio
- affo-payout-checker
- dividend-growth-projector
- yield-on-cost-calculator
- dividend-aristocrat-score
- monthly-dividend-calendar
- dividend-reinvestment-calculator
- dividend-cut-risk-meter
- income-goal-capital
- dividend-tax-drag
- schd-vs-reit-yield
- dividend-safety-checklist
- covered-call-income
- dcf-valuation-calculator
- pe-ratio-analyzer
- peg-ratio-calculator
- ev-ebitda-calculator
- free-cash-flow-yield
- owner-earnings-calculator
- margin-of-safety-calculator
- reverse-dcf-implied-growth
- price-to-book-analyzer
- graham-number-calculator
- earnings-yield-vs-bond
- buyback-yield-calculator
- roic-calculator
- wacc-calculator
- sum-of-parts-valuation
- expected-value-calculator
- kelly-criterion-calculator
- sharpe-ratio-calculator
- sortino-ratio-calculator
- value-at-risk-estimator
- max-drawdown-recovery
- position-size-calculator
- bayes-update-calculator
- monte-carlo-retirement
- beta-adjusted-exposure
- correlation-diversification
- factor-tilt-analyzer
- backtest-overfit-checker
- walk-forward-validator

### Business and operations
- subscription-auditor
- invoice-generator
- quote-builder
- lead-tracker
- margin-calculator
- receipt-vault

### Developer tools
- json-formatter
- regex-tester
- cron-builder
- api-inspector
- workflow-builder
- clipboard-vault
- session-manager
- file-sorter

### Productivity and personal tools
- productivity-apps
- flashcards
- habit-ledger
- markdown-journal
- timestamp-notes

### Games and interactive experiences
- games-2048-collection
- 2048-classic
- 2048-cyber
- fibonacci-2584
- gravity-2048
- zen-256
- blitz-2048
- alchemy-2048
- antimatter-2048
- power-up-2048
- grandmaster-2048
- emberfall-rpg

### Graphics, physics, and creative computing
- graphics-physics-lab
- spatial-physics-canvas
- webgl-depth-distortion
- svg-path-morphing
- glsl-shader-sandbox
- audio-visualizer
- 3d-physics-wireframe
- procedural-particle-storm
- volumetric-raymarching
- fluid-dynamics
- particle-studio

## Spot-check observations

- **apex-stack:** already has a central portfolio, docs, scripts, sitemap, and GitHub Actions. Its latest merge's validation workflow passed; Pages deploy job was still queued at the time of this register.
- **tokengate:** README documents a service and points to a live page; root includes a `tokengate/` source directory and GitHub Actions. Backend security and deployment need a separate technical review.
- **autonomous-orchestrator:** root contains Docker, package metadata, migrations, observability, source, tests, and deployment configuration. It needs service-level setup, security, integration, and deployment checks.
- **option-sandbox:** has a live browser tool and concise product README; strategy correctness, accessibility, and browser testing still need verification.
- **wealth-playbook-toolkit:** has a live calculator and Python utilities; current README already documents limitations and local execution.
- **json-formatter:** README documents browser-local processing and privacy boundaries; test coverage and accessibility still need to be independently verified.

## Required per-repository audit fields

For every repository, record:

- Project type and intended user
- Current maturity and license
- README completeness
- Demo/install/quick-start verified (yes/no + evidence)
- CI and tests verified (yes/no + workflow link)
- Core functionality tested
- Accessibility/platform checks
- Security/privacy review
- SEO/distribution metadata where relevant
- Last verified commit and deployment URL
- Score out of 16
- Defects and next action

## Audit discipline

A repository is not marked complete because a README exists, a workflow file exists, or a URL is written in documentation. Verify the actual behavior and record the evidence. Prioritize projects by user value, technical differentiation, maintainability, and distribution potential—not repository count alone.
