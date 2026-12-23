# Quantitative Research Standards

## Purpose
These standards govern every financial model, strategy simulator, portfolio analysis, and backtest published under Eleanor Ridge. They are a development and disclosure contract—not a claim that every listed capability is already implemented.

## 1. Data provenance
Every analysis must identify:
- Provider, instrument identifiers, exchange/venue, currency, and data type.
- Retrieval timestamp and timezone, observation frequency, date range, and missing-data treatment.
- Corporate-action treatment (splits, dividends, symbol changes) and whether prices are adjusted.
- Whether observations are live, delayed, end-of-day, manually supplied, synthetic, or cached.
- Licensing and redistribution restrictions.

If data provenance is unknown, label the output **illustrative / unverified** and do not describe it as market-validated.

## 2. Backtest integrity
A backtest must:
- Use point-in-time data where available and document survivorship limitations.
- Prevent look-ahead leakage, including indicator warm-up and publication-time leakage.
- Separate development, validation, and untouched out-of-sample periods.
- Use walk-forward evaluation for parameter-sensitive strategies.
- Include realistic commissions, spread, slippage, financing, borrow, funding, and market-impact assumptions where relevant.
- Model fills, order timing, liquidity constraints, position limits, and rejected orders.
- State whether returns are arithmetic or geometric and whether they are gross or net of costs.
- Compare against a named, appropriately matched benchmark over identical dates.

No strategy is described as profitable, robust, or investable based only on an in-sample result.

## 3. Required performance and risk metrics
Where data permits, report:
- CAGR and cumulative return, with exact start/end dates.
- Annualized volatility and downside deviation.
- Sharpe and Sortino ratios, with the risk-free rate and annualization convention.
- Maximum drawdown, drawdown duration, and recovery time.
- Calmar ratio, hit rate, payoff ratio, turnover, exposure, and trade count.
- Tail loss measures such as historical VaR and expected shortfall, with confidence level and horizon.
- Benchmark-relative return, beta, alpha, and tracking error where statistically appropriate.
- Confidence intervals or uncertainty ranges when sample size permits.

Metrics must include their formulas or a link to the methodology. Undefined or statistically unreliable values must be shown as unavailable, not zero.

## 4. Portfolio construction
Portfolio tools must disclose:
- Objective function, constraints, rebalance frequency, and estimation window.
- Expected-return and covariance estimation methods.
- Treatment of shorting, leverage, concentration, liquidity, taxes, and transaction costs.
- Sensitivity to input perturbations and estimation error.
- Whether weights are theoretical, executable, or merely illustrative.

Optimization output is not a guarantee of future returns. Include a baseline allocation and compare risk/return trade-offs rather than presenting one optimizer output as uniquely optimal.

## 5. Options and derivatives
Payoff diagrams must distinguish expiration payoff from mark-to-market valuation. Any model using Greeks or implied volatility must state pricing model, volatility assumptions, rates, dividends, exercise style, settlement, contract multiplier, and time conventions. Include early assignment, liquidity, and volatility-skew limitations where relevant. Never imply order execution unless an authenticated broker integration explicitly confirms it.

## 6. Reproducibility
Each research run should preserve:
- Versioned code and configuration.
- Data snapshot or immutable data reference where licensing permits.
- Parameters, random seed, and environment details.
- Run timestamp, warnings, and validation status.
- Exportable results and a concise model card.

## 7. Presentation and user protection
Every financial screen must distinguish historical, simulated, forecast, and live values. Disclose that past performance does not guarantee future results. Avoid unsupported return targets, fabricated precision, cherry-picked windows, or claims of guaranteed income. Make assumptions visible beside outputs.

## 8. Acceptance tests
A financial feature is not production-ready until it has:
- Deterministic unit tests for payoff, return, risk, and portfolio calculations.
- Independent test vectors for edge cases, empty data, missing bars, zero variance, and extreme values.
- Tests for timezone, split/dividend adjustment, and date-boundary behavior.
- Leakage checks and a reproducible benchmark comparison.
- A reviewed sample report with full assumptions and methodology.

## Current capability rule
A feature must be marked **implemented and tested** only when code, tests, and reproducible evidence exist. Roadmap items remain labeled **planned**. Synthetic examples must be labeled synthetic.
