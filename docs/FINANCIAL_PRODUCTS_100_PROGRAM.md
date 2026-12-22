# Eleanor Ridge Financial Products 100

## Mission

Build a coherent family of 100 financial research products under Eleanor Ridge. The purpose is to demonstrate rigorous engineering, reproducible quantitative research, financial statement analysis, portfolio risk, data quality and clear communication. The product family is designed to remain free and unlocked during the initial buildout.

## Product registry

The canonical registry is `portfolio/financial-products-100/registry.json`. It contains exactly 100 product concepts across ten domains:

1. Institutional Intelligence
2. Quantitative Research
3. Portfolio Construction
4. Fundamental & Buffett Research
5. Options & Derivatives
6. Market Microstructure & Execution
7. Macro & Cross-Asset
8. Financial Planning & Wealth
9. Data, Research & Governance
10. Business Finance & Alternatives

The searchable catalog is `portfolio/financial-products-100/index.html`. The portfolio directory and sitemap list the four working financial tools.

## Status policy

A registry entry is not a completed product. Only entries with working functionality, tests, documentation and verified deployment may be marked Live. Four products currently have working browser prototypes: Institutional 13F Intelligence, Portfolio Risk Decomposer, DCF Scenario Builder and Compound Wealth Simulator. The remaining 96 registry entries are planned.

## Build sequence

### Phase 1 — Institutional data foundation
- SEC filing ingestion and provenance.
- Manager and affiliate identity registry.
- Filing amendments and as-of timestamps.
- Security master and corporate-action mapping.
- 13F comparison, overlap and concentration.

### Phase 2 — Quant research foundation
- Point-in-time data store.
- Return and benchmark engine.
- Factor exposures and risk decomposition.
- Backtest framework with transaction costs and slippage.
- Walk-forward and out-of-sample validation.

### Phase 3 — Portfolio and derivatives
- Constrained optimization and risk budgets.
- Options pricing and Greeks with explicit assumptions.
- Stress testing, scenario analysis and exposure aggregation.

### Phase 4 — Fundamental and macro research
- Financial statement normalization.
- DCF and owner-earnings models.
- Capital allocation, balance sheet and moat evidence.
- Macro and cross-asset scenario tools.

### Phase 5 — Wealth, business finance and governance
- Planning calculators and tax assumptions.
- Credit, real estate and private-company underwriting.
- Model validation, audit trails and compliance workflows.

## Quality gates for every product

- Reproducible calculation with documented units and conventions.
- Clear distinction between observed data, estimates and user assumptions.
- Data source, timestamp, license and transformation provenance.
- Input validation, edge-case tests and error states.
- No fabricated quotes, holdings, performance or claims.
- No hidden network transmission of user files.
- Accessible, responsive interface and meaningful export.
- Methodology notes, known limitations and version history.
- Security and privacy review appropriate to the data handled.
- Live status only after tests pass and the published URL is checked.

## Professional portfolio standard

A hiring manager or potential acquirer should be able to inspect source code, methodology, test results, sample data, screenshots, architecture and a concise case study for each mature product. A large product count alone is not a moat. Evidence of sound judgment, reliable implementation, user value and measurable adoption is what strengthens a portfolio. No acquisition, job offer or investment outcome can be guaranteed.

## Research integrity and 13F

SEC Form 13F is a delayed, incomplete report of specified reportable securities. It is not a manager's full portfolio, and it should not be used to infer short positions, cash, complete derivatives exposure or live trades. Use filing date—not quarter end—as the earliest public-availability timestamp in any backtest. Preserve amendments and the original filing. Review the full filing rather than relying solely on bulk extracts.

Official references:
- SEC Form 13F data sets: https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets
- SEC EDGAR APIs: https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- SEC Form 13F FAQs: https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f
- Investor.gov Form 13F overview: https://www.investor.gov/introduction-investing/investing-basics/glossary/form-13f-reports-filed-institutional-investment

The SEC states that its bulk data is extracted from as-filed structured submissions and is not a substitute for reviewing the full filing. The SEC currently publishes quarterly datasets; the dataset page includes 2026 data. Form 13F reporting is generally due within 45 days after the end of the relevant quarter. Source data can contain filer-provided errors and compilation errors.

## Candidate manager research universe

These are candidate institutions/managers for a research watchlist, not a ranking, endorsement or recommendation to copy their reported positions. The filing entity, CIK, reporting-manager relationships, affiliates, amendments and reporting coverage must be verified from EDGAR before a record is marked validated.

- Berkshire Hathaway — long-horizon capital allocation and public-equity portfolio.
- Pershing Square — concentrated activist and fundamental equity research.
- Duquesne Family Office — macro-informed fundamental investing.
- Appaloosa Management — opportunistic and event-driven investing.
- Greenlight Capital — value and event-driven investing.
- Himalaya Capital — concentrated long-term fundamental investing.
- TCI Fund Management — concentrated activist investing.
- Baupost Group — value and downside-focused investing.
- Viking Global — fundamental long/short equity.
- Lone Pine Capital — growth-oriented fundamental equity.
- Coatue Management — technology and growth investing.
- Citadel Advisors — multi-strategy; 13F should not be interpreted as a long-only conviction portfolio.
- Jane Street Group — market-making and quantitative trading; reported gross holdings and options should not be interpreted as directional stock picks.
- D. E. Shaw — quantitative and multi-strategy investment management.
- Renaissance Technologies — systematic quantitative investment management.
- Bridgewater Associates — macro-oriented investment management.
- Third Point — event-driven and activist investing.
- Elliott Investment Management — activist and event-driven investing.
- ValueAct Capital — concentrated engagement-oriented investing.
- Starboard Value — activist investing.
- Pzena Investment Management — value-oriented equity investing.
- FMR / Fidelity — broad institutional asset management; filing scope and fund-level overlap require care.
- State Street — broad asset management and index exposures; not a single-manager alpha portfolio.
- BlackRock — broad asset management and index exposures; not a single-manager alpha portfolio.
- Capital Group — active fundamental asset management; filing entity and affiliate scope require careful resolution.

### Watchlist interpretation

A 13F filing can be used to study reported equity exposure, changes in disclosed share counts, concentration, and manager overlap. It cannot by itself reveal the manager's full strategy, timing, short book, financing, hedge book or present-day positions. Manager-specific strategy labels are research hypotheses to contextualize the filing, not conclusions drawn from the filing itself.

## Current implementation state

- Financial Products 100 registry: created, 100 records.
- Searchable catalog page: created.
- Portfolio directory listing and sitemap: updated on the feature branch.
- Institutional 13F Intelligence: working browser-based comparison prototype.
- Options Filing Lens: working normalized-CSV put/call disclosure inspector; not a complete options-book reconstruction.
- Manager Network Graph: working evidence/confidence relationship explorer; not automated CIK affiliate resolution.
- Institutional Portfolio Concentration: working HHI, effective-count and top-five concentration calculator.
- Filing Quality Auditor: working CSV validation and duplicate-key flagging prototype.
- 13F Historical Replay: working filing-date availability replay using supplied normalized filing events.
- Portfolio Risk Decomposer: working CSV-based realized-risk and component-contribution prototype.
- DCF Scenario Builder: working FCFF discounted-cash-flow scenario prototype.
- Automated SEC ingestion: not yet implemented.
- Manager CIK/affiliate resolution: not yet implemented.
- Other 99 concepts: roadmap entries, not yet individually implemented.
\n\n## Batch 2 (Products 06–10) — revised specification

The five products now match the detailed Pillar 1 definitions supplied for Batch 2:

1. 13D/13G Activist Inflection & Governance Alpha Scanner
2. Buffett-Style Owner Earnings & Economic Moat Screener
3. Institutional Crowding, Liquidity Risk & Forced-Deleveraging Monitor
4. 13F Hidden-Put & Tail-Hedge Institutional Sentiment Index
5. Superinvestor Clone & Copycat Slippage-Adjusted Backtester

Each has a browser prototype with a demonstration fixture and CSV upload. The implementations are transparent calculation prototypes, not production research services. SEC polling, XBRL ingestion, historical factor/price feeds, licensed data, full event studies, full survivorship-bias-free backtests and production APIs remain future work.

See `docs/FINANCIAL_PRODUCTS_06_10_BUILD_SPEC.md` for the complete mathematics, regulatory/data caveats, endpoint architecture, MVP plans, buyer positioning and v2/v3 paths.

### Shared architecture

```mermaid
flowchart TD
  A[SEC EDGAR filings and XBRL] --> B[Raw immutable filing archive]
  B --> C[Normalized CIK / CUSIP / accession layer]
  D[Market, factor and corporate-action data] --> E[Point-in-time market store]
  C --> F[Activist event scanner]
  C --> G[Owner earnings and moat]
  C --> H[Crowding and liquidity]
  C --> I[13F option sentiment]
  C --> J[Copycat backtester]
  E --> F
  E --> G
  E --> H
  E --> I
  E --> J
  F --> K[Research QA and provenance]
  G --> K
  H --> K
  I --> K
  J --> K
```

### Verification status

- Browser prototypes and sample workflows: implemented on the Batch 2 branch.
- Browser smoke-test assertions: updated; full Playwright CI result still requires a successful run.
- Dependency pinning and per-product SQLite/DuckDB fixtures: not yet delivered.
- Zero look-ahead and survivorship-bias-free full historical tests: not yet established.
- Production SEC ingestion and live alerts: not yet implemented.
- Backtested performance: no performance claims; sample calculations are illustrative.

