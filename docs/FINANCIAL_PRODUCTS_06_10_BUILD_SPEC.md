# Eleanor Ridge Financial Products 100 — Batch 2 (Products 06–10)

**Pillar 1: Institutional 13F, Whale Tracking & Fundamental Value Engines**

**Status:** five browser research prototypes are implemented on this feature branch and have demonstration fixtures plus CSV input. The shared SEC ingestion service, live alerts, licensed prices/factors, complete point-in-time backtests and production APIs are not yet implemented.

## Shared architecture

These products are designed to consume the canonical `eleanor_ridge_core` data layer:

- `filing(accession, cik, form_type, accepted_at, filed_at, report_period, amendment_no, raw_sha256)`
- `holding(accession, row_id, cusip, issuer, class, value_usd_thousands, shares, share_type, put_call, discretion, other_manager)`
- `security_map(cusip, issuer_id, ticker, figi, valid_from, valid_to, source)`
- `financial_fact(cik, taxonomy, tag, unit, value, period_start, period_end, filed_at, accession)`
- `market_bar(ticker_or_figi, session_date, open, close, volume, source, adjusted_flag)`
- `manager_history(manager_id, cik, archetype, valid_from, valid_to, evidence_uri, reviewed_by)`

Preserve original SEC filing documents and accession lineage. Keep report period, filing date and acceptance timestamp as separate fields. Normalize timestamps with their original offset and convert to America/New_York for market-session logic. A filing accepted after the market close cannot be traded at that same day's close; the first eligible execution is the next valid session.

## [06/100] 13D/13G Activist Inflection & Governance Alpha Scanner

**Core thesis:** identify activist ownership disclosures, classify Item 4 campaign intent and measure post-publication event behavior.

**Regulatory/data caveat:** the amended Schedule 13D initial filing deadline is generally five business days after the triggering acquisition; Schedule 13G deadlines and amendment/conversion requirements vary by filer category and circumstances. A change in purpose or effect can require Schedule 13D filing, but do not implement a blanket “all 13G converts immediately” rule. The production rules engine must version current SEC rules and filing categories. See SEC's 2023 beneficial ownership modernization release: https://www.sec.gov/newsroom/press-releases/2023-219

**Event study:**
[
AR_{i,t}=R_{i,t}-[R_{f,t}+eta_{M}(R_{M,t}-R_{f,t})+eta_{SMB}SMB_t+eta_{HML}HML_t]
]
[
CAR_{[a,b]}=sum_{t=a}^{b}AR_{i,t}
]
Estimate beta parameters using a pre-event estimation window only. Event windows include [-1,+1], [+1,+10], [+1,+60] trading sessions. The event clock starts from SEC acceptance/public availability, mapped to the first executable market session.

**Activist Campaign Score:**
[
ACS=w_1U(Item4)+w_2(FCF/EV)+w_3WinRate_{fund}
]
Normalize each component to a documented scale, report raw components and weights, and do not call the score “alpha” absent validated out-of-sample evidence. Item 4 classification is an NLP-assisted research label requiring error review.

**MVP:** SEC Atom/RSS or EDGAR submissions poller; SC 13D, SC 13D/A, SC 13G and SC 13G/A parser; reporting person, subject issuer, CUSIP, ownership percentage and acceptance time; Item 4 catalyst labels; event-study fixture with exact timestamps. Seven-day plan: (1–2) poller and filing archive; (3–4) parser and catalyst taxonomy; (5–6) point-in-time event study; (7) Docker, tests and dashboard.

**Stack/endpoints:** Python, aiohttp, lxml, spaCy/FinBERT, PostgreSQL, FastAPI, Streamlit/React. Planned endpoints: `/api/v1/activist/events`, `/issuer/{cik}`, `/campaign-score`, `/event-study`.

**Buyers:** event-driven funds, governance research and risk-arbitrage desks. Monetization: institutional subscription/API after data rights and reliability validation; acquisition hook is accurate filing parsing and timestamp discipline.

**v2.0:** add Form 4 insider cluster context and pre-event classifier with strict point-in-time controls. **v3.0:** DEF 14A/PREC14A proxy-statement diffs, nominee tracking and contest outcomes.

## [07/100] Buffett-Style Owner Earnings & Economic Moat Screener

**Owner earnings proxy:**
[
OE_t=NI_t+D&A_t-SBC_t-CapEx_{maint,t}-Delta NWC_t
]
Greenwald-style maintenance CapEx heuristic:
[
CapEx_{maint,t}=CapEx_{total,t}-(PPE_{t-1}/Revenue_{t-1})Delta Revenue_t
]
This is an estimate, not a reported accounting fact. Negative or implausible maintenance estimates must be flagged for review. SBC treatment is a chosen economic-cost adjustment and should be shown separately from GAAP cash flow.

**ROIC/moat:**
[
ROIC_t=NOPAT_t/InvestedCapital_{t-1}
]
[
MoatScore=rac{mean(ROIC_{5y}-WACC)}{sd(ROIC_{5y})}
]
Use consistent invested-capital definitions and a sector-appropriate WACC; a one-period score is not a moat assessment. Require at least five annual observations for the proposed stability metric.

**MVP:** XBRL tag hierarchy and unit/period normalization; maintenance CapEx estimate; owner earnings yield; 5/10-year ROIC history; value-manager overlap from 13F. Validate against manually reconciled 10-K statements. Seven-day plan: (1–2) tag normalizer; (3–4) OE and ROIC calculations; (5–6) 13F cross-reference and tests; (7) CLI and tear-sheet.

**Stack/endpoints:** Python, Polars, Pydantic, DuckDB, Plotly; `/api/v1/fundamentals/xbrl`, `/owner-earnings`, `/roic`, `/moat`.

**Buyers:** fundamental research platforms, family offices and long-only research teams. Monetization: data/API licensing and premium research workflows after validation.

**v2.0:** probabilistic discounted owner-earnings valuation. **v3.0:** sector-specific ROIC mean-reversion estimates with walk-forward validation and interpretable model diagnostics.

## [08/100] Institutional Crowding, Liquidity Risk & Forced-Deleveraging Monitor

**Institutional Crowding Index:**
[
ICI_i=(sum_j S_{i,j}/Float_i)	imes HHI_{i,HF}
]
[
HHI_{i,HF}=sum_j(S_{i,j}/sum_kS_{i,k})^2
]
The result is a disclosed 13F ownership crowding proxy. It is not total ownership and can be stale due to quarterly reporting.

**Days to liquidate:**
[
DTL_i=rac{sum_j S_{i,j}}{gamma ADV_{20,i}}, quad gamma=0.10
]
Use consistent share units. This is a simple participation-rate estimate, not an exact liquidation forecast or market-impact model. Aggregate 13F positions can overlap affiliates and do not establish that all holders will liquidate simultaneously.

**MVP:** sparse manager/security holdings matrix, portfolio cosine similarity, ICI and DTL for supplied securities, stress-period diagnostics, user portfolio CSV. Seven-day plan: (1–2) holdings matrix; (3–4) metrics and universe mapping; (5–6) historical stress study; (7) portfolio stress tester.

**Stack/endpoints:** Python, NumPy, SciPy sparse, NetworkX, FastAPI, React/Dash; `/api/v1/crowding`, `/liquidity/dtl`, `/portfolio/stress`.

**Buyers:** prime brokerage risk teams, hedge-fund CROs, asset managers and research platforms. Monetization: risk-data/API subscriptions.

**v2.0:** short interest and Reg SHO threshold-list context, subject to source/date coverage. **v3.0:** Almgren–Chriss market-impact scenarios with calibrated parameters and liquidity regimes.

## [09/100] 13F Hidden-Put & Tail-Hedge Institutional Sentiment Index

**Institutional Derivative Skew:**
[
IDS_{i,t}=rac{sum_jV^{Put}_{i,j,t}-sum_jV^{Call}_{i,j,t}}{sum_j(V^{Put}_{i,j,t}+V^{Call}_{i,j,t}+V^{Equity}_{i,j,t})}
]
Use only explicitly classified directional managers for the primary score. Manager archetypes must be sourced and reviewed, not guessed from a brand name.

**Abnormal hedge spike:**
[
Z_{hedge,i,t}=rac{IDS_{i,t}-mean(IDS_{i,t-8:t-1})}{sd(IDS_{i,t-8:t-1})}
]
Require at least eight prior comparable quarters; handle zero variance explicitly.

**Critical Form 13F limitation:** the information-table `value` is reported in thousands of dollars and represents the value of the reported security/underlying position, not option premium. The put/call field identifies option type, but 13F does not provide enough contract detail to infer reliable delta, strike, expiry or complete hedge exposure. Never label reported value as option premium or delta-adjusted notional.

**MVP:** parse `putCall`, shares and reported value; add reviewed manager archetypes; aggregate IDS by issuer/ETF; calculate rolling Z-score; test association with future realized volatility using filing-publication timestamps. Seven-day plan: (1–2) parser extension; (3–4) archetype and aggregation; (5–6) predictive regression with controls; (7) documented repository and CI.

**Stack/endpoints:** Python, lxml, PostgreSQL, scikit-learn, Matplotlib; `/api/v1/options/sentiment`, `/hedge-spike`, `/manager-archetypes`.

**Buyers:** volatility funds, derivatives desks and macro research providers. Monetization: institutional research feed after validation.

**v2.0:** compare to daily options activity only with licensed, timestamped data. **v3.0:** sector-rotation hypotheses require pre-registered definitions and out-of-sample validation; no threshold-based trading claim should be assumed.

## [10/100] Superinvestor Clone & Copycat Slippage-Adjusted Backtester

**Trailing manager information ratio:**
[
IR_j=rac{mean(R_{p,j}-R_b)}{sd(R_{p,j}-R_b)}
]
[
w_{j,t}=rac{max(0,IR_{j,t-1})}{sum_kmax(0,IR_{k,t-1})}
]
Estimate each IR using only data available before rebalance time. If all weights are zero, use an explicit fallback (e.g. equal weight) and disclose it.

**Position weights:**
[
W_{i,t}=min(w_{max},sum_jw_{j,t}p_{i,j,t}), quad w_{max}=8%
]
Renormalization after caps must be explicit; do not silently exceed risk constraints.

**MVP:** point-in-time query on SEC acceptance timestamps; manager weights from trailing returns; next-session open/VWAP execution; configurable 5–15 bps cost assumptions; delisted/security-history retention; SPY and equal-weight benchmark comparison. Seven-day plan: (1–2) PIT data; (3–4) constructor and cost engine; (5–6) tear sheets and bias tests; (7) open-source docs and CI.

**Stack/endpoints:** Python, NumPy/Numba or vectorbt, PostgreSQL, Streamlit, QuantStats; `/api/v1/backtest/clone`, `/weights/managers`, `/attribution`.

**Buyers:** direct-indexing platforms, RIAs, investment research teams and quant hiring managers. Monetization: B2B analytics/API and research workflow licensing.

**v2.0:** tax-lot-aware rebalancing with jurisdiction-specific assumptions. **v3.0:** Black–Litterman views built from validated 13F consensus, covariance estimation and uncertainty-aware constraints.

## Verification checklist

- **Look-ahead:** all 13F and 13D signals use SEC acceptance/public filing time, converted to America/New_York market sessions; never use report-period end as the public signal timestamp.
- **Survivorship:** retain acquired, bankrupt and delisted securities and historical identifiers in the backtest universe.
- **Reproducibility:** pin dependencies, include SQLite/DuckDB sample fixtures and document commands; target a sub-60-second test run but only claim it after timing the CI job.
- **Documentation:** architecture diagram, formula definitions, data provenance and simulated-performance disclaimer.
- **No fabricated live data:** current browser prototypes use sample fixtures or user-uploaded CSV. No EDGAR poller, market-data subscription or production API is represented as live.

## Authoritative source references

- SEC EDGAR APIs: https://www.sec.gov/search-filings/edgar-application-programming-interfaces
- SEC Form 13F FAQs: https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f
- SEC Form 13F datasets: https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets
- SEC beneficial ownership reporting modernization: https://www.sec.gov/newsroom/press-releases/2023-219
- Fama/French data library: https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html
