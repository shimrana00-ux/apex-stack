# Eleanor Ridge Financial Products 100 — Batch 4 (Products 16–20)

**Pillar 2: Quantitative Research.** Five standalone browser prototypes accept normalized CSVs and run transparent calculations on synthetic sample data. They are research workbenches, not validated investment strategies.

## Shared engineering and research controls

Preserve adjusted-price methodology, timestamp, exchange calendar, symbol/identifier history, corporate actions, point-in-time universe membership, delisted securities, source/vendor, missing-data treatment and transformation version. Never randomly shuffle time series. Keep model fitting, parameter selection and final evaluation chronologically separated. Report transaction costs, borrow, spread, market impact and capacity before interpreting strategy returns.

## [16/100] Statistical Arbitrage Sandbox

**Thesis:** relative-value spreads may exhibit temporary deviations that can be studied with rolling residual statistics.

**Formula:** spread_t = P(A)_t − β × P(B)_t; z_t = (spread_t − rolling mean) / rolling standard deviation. The prototype computes a rolling z-score over the latest five supplied observations.

**Data:** synchronized adjusted closes, timestamp, ticker, hedge ratio, currency, corporate actions and exchange calendar. Production hedge ratios must be estimated using training data only and re-estimated under a documented schedule.

**7-day MVP:** normalize paired price histories; estimate hedge ratio on a training window; calculate spread and rolling z-score; add configurable thresholds; add cost/slippage model; validate on a later untouched window; export trades and diagnostics.

**Buyer / v2→v3:** quant research and execution teams. Add multi-pair ranking, half-life diagnostics, borrow constraints, capacity curves, regime conditioning and portfolio-level risk attribution. The prototype is not a complete trading simulator.

## [17/100] Cointegration Workbench

**Thesis:** pairs with a stable long-run relationship may be candidates for relative-value research, but correlation or a quiet spread is not proof of cointegration.

**Formula:** residual_t = P(A)_t − β × P(B)_t. The prototype reports residual standard deviation and lag-one correlation. These are descriptive diagnostics, not a formal unit-root test.

**Data:** synchronized adjusted price levels, pair identity, currency, sampling frequency, corporate actions and a documented training interval. Formal Engle–Granger or Johansen tests require implementation of test statistics, assumptions, critical values and appropriate deterministic terms.

**7-day MVP:** implement OLS hedge ratio; add ADF residual test with validated library and critical values; test structural breaks; measure rolling hedge-ratio stability; run out-of-sample spread diagnostics; export test details.

**Buyer / v2→v3:** quantitative and systematic research teams. Add multi-variate baskets, regime-break detection, bootstrap confidence intervals, universe scans and reproducible experiment records.

## [18/100] Momentum Research Engine

**Thesis:** price persistence can be studied across time-series and cross-sectional horizons, subject to universe, risk and reversal controls.

**Formula:** basic period return = P_t / P_(t−L) − 1. The prototype ranks each ticker by first-to-last supplied close; it does not implement a standardized 12–1 factor.

**Data:** corporate-action-adjusted total-return prices, point-in-time constituents, sector/industry, exchange calendar, delisted securities and timestamps. Explicitly document lookback, skip period, rebalance schedule and weighting.

**7-day MVP:** build standardized lookback features; implement skip-month convention; cross-sectional ranking; sector-neutral and volatility-scaled variants; time-ordered portfolio simulation; turnover and cost attribution.

**Buyer / v2→v3:** asset managers and quant research teams. Add multi-horizon ensembles, breadth/dispersion, factor crowding, dynamic risk targeting and capacity-aware portfolio construction.

## [19/100] Volatility Forecast Lab

**Thesis:** compare realized-volatility estimators and test whether forecasts improve risk decisions. Historical realized volatility is not itself a forward forecast.

**Formula:** sample standard deviation of returns × √252 for daily observations. The prototype assumes daily percentage returns and 252 sessions/year; frequency mismatch invalidates the annualization.

**Data:** timestamped returns, adjusted prices, trading calendar, corporate actions, intraday observations where used, and realized-volatility target definition.

**7-day MVP:** validate frequency and missing sessions; compute close-to-close, Parkinson and Garman–Klass estimators where inputs support them; build rolling and EWMA forecasts; compare forecasts to future realized targets; report MAE, QLIKE and calibration.

**Buyer / v2→v3:** risk, portfolio construction and derivatives research. Add HAR-RV, GARCH-family models, intraday realized measures, volatility regime classification and forecast-combination analysis.

## [20/100] Walk-Forward Backtester

**Thesis:** time-ordered evaluation reduces leakage risk and makes the distinction between in-sample selection and out-of-sample evidence explicit.

**Formula:** strategy return_t = prior-period signal × asset return_t − costs_t. The prototype uses a chronological 60/40 split, a single supplied series, prior-row signal and zero transaction costs.

**Data:** point-in-time signals, adjusted prices, trading calendar, universe history, corporate actions, execution assumptions, fees, spreads, borrow costs and delisted securities.

**7-day MVP:** define strategy interface; enforce chronological splits; fit parameters only in training windows; roll windows forward; include fees/slippage/market impact; add benchmark and drawdown/turnover metrics; test for look-ahead, survivorship and leakage.

**Buyer / v2→v3:** systematic managers, allocators and research teams. Add nested walk-forward tuning, purged/embargoed cross-validation where appropriate, portfolio constraints, multi-asset execution, reproducibility manifests and robust performance diagnostics.

## Verification limits

- The five pages are functional browser prototypes with synthetic fixtures and CSV upload.
- The current calculations are deliberately simplified research descriptors.
- No live market-data connection, formal statistical test library, broker execution, or validated strategy performance is connected.
- The backtester does not model transaction costs, market impact, borrow or corporate actions; no return claim should be inferred.
- Production requires independent validation, robust tests, point-in-time datasets, pinned dependencies and audited data provenance.
