# Eleanor Ridge Financial Products 100 — Batch 3 (Products 11–15)

**Pillar 1 extension: filing, supply-chain and capital-flow intelligence.** Five standalone browser prototypes are available. They use synthetic demonstration rows and user-supplied normalized CSVs; they do not scrape SEC filings, connect to a broker, or provide live short-interest/flow feeds.

## Shared implementation standard

Each tool accepts a documented CSV schema, validates required fields and numeric values, renders a bounded preview with escaped cell text, and produces transparent descriptive metrics. Preserve original source documents, accession identifiers, accepted timestamps, reporting periods, source page references, data-vendor timestamps, transformation versions and confidence labels in any production pipeline.

## [11/100] Form 4 Insider Cluster Intelligence

**Thesis:** coordinated open-market purchases by multiple officers/directors can be a useful research lead, especially when transaction codes, role, transaction value and ownership changes are considered together.

**Core measures:** open-market purchase value = shares × transaction price; breadth = distinct insiders; market-cap-scaled intensity = net qualifying purchase value / market capitalization. The prototype excludes non-purchase codes and rows marked as 10b5-1 plan activity from its basic cluster score. Production must distinguish P/S/A/M/G/F and other transaction codes, derivative exercises, gifts, tax withholding, indirect ownership, amendments, filing deadlines and plan adoption/modification dates. Do not infer intent from a code alone.

**Data:** SEC EDGAR Form 4 XML, issuer CIK, reporting-owner CIK, transaction date, filing acceptance timestamp, code, shares, price, direct/indirect ownership and footnotes. A proper event study uses public acceptance time and first executable session, not transaction date alone.

**MVP path:** ingest and archive Form 4 XML; normalize reporting owners and roles; validate transaction codes; cluster same-issuer purchases over 7/30/90-day windows; test duplicate/amended filing handling; add a provenance view. Production scoring needs historical data and validation before any predictive label.

**Buyer / v2–v3:** governance, fundamental and event-driven research teams. Add issuer-specific baselines, 10b5-1 disclosure parsing, insider ownership context, post-event return studies and calibrated false-positive analysis.

## [12/100] 13F-HR/A Restatement & Confidential Filing Intelligence

**Thesis:** amendments can materially change the public record; compare original and amended filing rows at accession level and preserve the history rather than overwriting it.

**Core measures:** row share delta = amended shares − original shares; absolute value delta = |share delta| × a point-in-time price; portfolio restatement ratio = absolute value delta / original reported value. The prototype calculates aggregate share and absolute value differences from supplied normalized rows. It does not infer the reason for amendment.

**Data:** SEC submissions, complete 13F-HR and 13F-HR/A XML, accession numbers, acceptance timestamps, report periods, manager identifiers, CUSIP/class, shares, value, discretion, other-manager and put/call fields. Confidential-treatment requests and subsequent public releases require separate event types and careful interpretation; absence of public rows is not evidence of a hidden position.

**MVP path:** accession lineage; original-to-amendment matching; row-level diff; materiality thresholds; immutable versions; reviewer workflow and CSV export. Resolve CUSIP changes and restated rows without silently matching unrelated securities.

**Buyer / v2–v3:** institutional research, data quality and compliance. Add full filing diff, manager-level amendment patterns, confidential-treatment status timeline and automated anomaly review.

## [13/100] Supply-Chain Revenue Attribution from 10-K Footnotes

**Thesis:** disclosed customer concentration and supplier dependencies can reveal economically important network exposures not visible in a simple sector classification.

**Core measures:** disclosed customer exposure = disclosed customer revenue / issuer revenue. Aggregate concentration may use HHI = sum of squared customer revenue shares, but only when the disclosures provide a sufficiently complete and comparable set. Supplier spend and customer revenue are different economic measures and must not be mixed. The prototype ranks supplied relationship rows by disclosed revenue share.

**Data:** SEC 10-K/10-Q XBRL facts and footnote text, named customer/supplier, relationship type, revenue or spend amount, issuer revenue, fiscal period, source page/section, source URL, extraction method and confidence. Respect materiality thresholds and avoid treating “Customer A” as a known identity.

**MVP path:** ingest footnote text; detect concentration disclosures and named entities; map issuer/relationship; retain exact source snippets and page; human-review extraction; compute issuer-normalized exposure. The browser prototype requires source-page text in the supplied CSV and does not perform NLP extraction.

**Buyer / v2–v3:** fundamental, credit, private-market and supply-chain risk teams. Add multi-tier relationship graph, dependency propagation, segment-aware estimates, confidence calibration and time-series disclosure changes.

## [14/100] Institutional Short-Interest Squeeze Predictors

**Thesis:** short interest, float, trading volume and borrow conditions can describe crowded positioning and potential liquidity sensitivity—but none alone predicts a squeeze.

**Core measures:** short float = short shares / free float; days to cover = short shares / ADV20; borrow utilization and borrow fee are separate vendor-dependent fields. The prototype ranks by days to cover and displays float percentage and utilization. It does not infer forced buying or future price moves.

**Data:** exchange/FINRA short-interest publications, daily short-sale volume (not equivalent to short interest), float estimates, ADV, borrow availability/utilization and fee observations with provider, timestamp and methodology. Distinguish bi-monthly short-interest snapshots from daily short-sale volume. Do not combine stale observations as if contemporaneous.

**MVP path:** normalize vendor snapshots; timestamp every field; compute days-to-cover and short-float; flag stale/missing data; compare changes over time; stress test volume contraction and borrow-fee assumptions.

**Buyer / v2–v3:** risk, execution and event-driven research. Add options-implied positioning as a separately sourced signal, locate/recall events where licensed, scenario-based liquidity stress and calibrated historical case studies.

## [15/100] Cross-Fund Capital Flow Momentum

**Thesis:** comparable fund subscriptions and redemptions may reveal allocation trends, but reported AUM change also includes market performance, FX, distributions and classification changes.

**Core measures:** net flow = subscriptions − redemptions; flow rate = net flow / beginning AUM. The prototype aggregates supplied flows and divides by total beginning AUM. Production must group like-for-like fund classes and periods, avoid duplicate share classes and separately reconcile market return and FX effects.

**Data:** fund sponsor flow releases, public fund reports, regulatory filings, fund share-class identifiers, beginning AUM, subscriptions, redemptions, distributions, FX, period end and release timestamp. Data rights and coverage differ by provider.

**MVP path:** ingest flow records; normalize currency and period; deduplicate fund/share class; calculate net flow and flow rate; compare category cohorts; expose source coverage and stale-data warnings.

**Buyer / v2–v3:** asset managers, allocators and market research teams. Add category breadth, rolling acceleration, return-adjusted AUM reconciliation, ETF creation/redemption data and cross-asset rotation dashboards.

## Verification and limitations

- Browser calculations are demonstration-grade and run on locally supplied CSVs.
- Synthetic demo rows are not real issuers, funds or insider transactions.
- No live SEC ingestion, commercial market/borrow data, supplier graph, confidential-filing feed or production flow feed is connected.
- No predictive performance or investment alpha is claimed.
- Production readiness requires audited fixtures, point-in-time data, corporate-action/security identity handling, tests for filing amendments and duplicate rows, privacy/security review, source licensing and independent validation.
