# Eleanor Ridge Financial Products 100 — Batch 2 Build Specification

**Pillar 1 · Products 06–10 · Status:** browser prototypes created; SEC ingestion and production integrations are not yet implemented.

## Shared data contract

All five products consume the canonical filing model established by Products 01–05. Preserve raw filing documents, accession numbers, CIKs, form types, report periods, actual filing timestamps, amendment lineage, normalized information-table rows and security-master mapping versions. Never overwrite the as-filed source. SEC 13F bulk data is explicitly as-filed and may contain redundancies or inconsistencies; reconciliation against full filings remains required.

Core tables:
- `filing(accession, cik, form_type, filed_at, report_period, amendment_no, source_uri, raw_sha256)`
- `holding(accession, row_id, cusip, issuer, class, value_usd_thousands, shares, share_type, put_call, discretion, other_manager)`
- `security_map(cusip, issuer_id, ticker, figi, valid_from, valid_to, mapping_source)`
- `entity_edge(from_id, to_id, relation_type, evidence_uri, confidence, valid_from, valid_to, reviewer_status)`
- `quality_issue(accession, row_id, rule_id, severity, details)`

## [06] Options Filing Lens

**Thesis:** identify reported put/call rows, changes in reported option-row values and manager-level differences without pretending the filings expose a complete options book.

**Mathematics:**
- Reported option-row notional proxy: (V^{reported}_{i,j,t}=\sum_{r\in\mathcal O(i,j,t)} value_r). This is reported market value, not delta-adjusted notional.
- Put/call reported value ratio: (PCR^{value}_{j,t}=\frac{\sum_i V^{put}_{i,j,t}}{\sum_i V^{call}_{i,j,t}+\epsilon}).
- Row share of manager's reported portfolio: (w^{opt}_{i,j,t}=V^{reported}_{i,j,t}/\sum_k MV_{i,k,t}).
- Period change is computed only between normalized, comparable rows after amendment and security mapping reconciliation.

**Inputs:** 13F information-table `putCall`, CUSIP, issuer, value, shares, accession and filing date. A blank putCall means the row is not tagged as a put or call; do not infer it is an equity-only position without reviewing the record.

**MVP stack/endpoints:** Python, lxml, Pydantic, PostgreSQL, FastAPI and React. `GET /api/v1/options/rows`, `GET /api/v1/options/manager/{cik}`, `GET /api/v1/options/issuer/{cusip}`, `GET /api/v1/options/changes`. Seven days: normalize option rows; validate allowed tags; build put/call summaries; add accession lineage; dashboard; sample tests; QA and documentation.

**Buyers:** event-driven funds, options research desks, data vendors, compliance and institutional research teams. Talent evidence: regulatory parsing and derivatives data caveat discipline.

**v2.0:** attach dated underlying prices and contract metadata from licensed sources where available; add manager-level option-row change alerts. **v3.0:** estimate delta-adjusted exposure only when contract terms and a validated pricing model are available; add scenario Greeks and hedge uncertainty. Never claim 13F alone supplies strike, expiry, counterparty or complete Greeks.

## [07] Manager Network Graph

**Thesis:** make manager and filing relationships auditable, avoid false affiliate consolidation and expose shared-discretion reporting links.

**Mathematics:**
- Directed graph (G_t=(V_t,E_t)), with edge attributes relation type, validity interval, source and reviewer status.
- Candidate edge probability (p_{ab}=\sigma(\beta_0+\beta^Tx_{ab})), calibrated on reviewed edges, not name similarity alone.
- Weighted degree (d_i=\sum_j p_{ij}); report only as a graph descriptor, not proof of control.
- Entity resolution precision/recall and false-merge rate are mandatory evaluation metrics.

**Inputs:** SEC cover-page other-manager information, CIK/legal-name history, official adviser disclosures and reviewed evidence URLs.

**MVP stack/endpoints:** Python, FastAPI, PostgreSQL recursive queries or Neo4j, React graph UI. `GET /api/v1/entities/{cik}/edges`, `POST /api/v1/entities/review`, `GET /api/v1/entities/components`. Seven days: entity IDs; filing relationship parser; evidence-backed edge schema; confidence review queue; graph visualization; unit tests; false-merge QA.

**Buyers:** institutional data platforms, funds, compliance providers and research teams. Talent evidence: entity resolution, graph data modeling and human-in-the-loop governance.

**v2.0:** temporal edge versioning and adviser/Form ADV enrichment. **v3.0:** graph embeddings for candidate discovery with mandatory human review and measured false-positive bounds.

## [08] Institutional Portfolio Concentration

**Thesis:** quantify concentration in disclosed holdings and compare managers or quarters with consistent denominators.

**Mathematics:**
- Weight (w_j=MV_j/\sum_k MV_k), after duplicate and amendment treatment.
- Herfindahl index (HHI=\sum_jw_j^2); effective position count (N_{eff}=1/HHI).
- Top-(K) concentration (CR_K=\sum_{j=1}^{K}w_{(j)}).
- Sector concentration (HHI_{sector}=\sum_s(\sum_{j\in s}w_j)^2).
- Manager overlap for long-only normalized disclosed weights: (O(a,b)=\sum_j\min(w_{a,j},w_{b,j})).

**Inputs:** normalized 13F values, security classifications, dated sector map and filing metadata. Treat 13F portfolio totals as disclosed universe, not total economic assets.

**MVP stack/endpoints:** Python/NumPy, PostgreSQL, FastAPI, React/Plotly. `GET /api/v1/concentration/{cik}`, `GET /api/v1/concentration/sector/{cik}`, `GET /api/v1/overlap`. Seven days: normalized portfolio query; weights; HHI and effective count; sector grouping; overlap; dashboard; test against hand-calculated examples.

**Buyers:** asset managers, consultants, wealth platforms and research vendors. Talent evidence: portfolio math, normalization and interpretable analytics.

**v2.0:** compare against peer groups and point-in-time sector classifications. **v3.0:** integrate liquidity, ADV, float and correlated crowding measures; add uncertainty intervals for incomplete holdings.

## [09] Filing Quality Auditor

**Thesis:** prevent malformed, duplicated, stale or inconsistently mapped filings from silently contaminating institutional signals.

**Mathematics and rules:**
- Duplicate key candidate: (K=(accession,CUSIP,class,putCall,discretion,otherManager)); preserve distinct valid rows and review suspected duplicates rather than deleting blindly.
- Row completeness (Q_r=\sum_m\omega_m I(field_m\ valid)/\sum_m\omega_m).
- Filing reconciliation (E_v=|reported\ total-\sum_r row\ values|/\max(reported\ total,\epsilon)).
- Outlier flag: robust modified z-score (M_i=0.6745(x_i-median(x))/MAD(x)), scoped by relevant peer group.
- Quality is a set of explainable findings, not one opaque pass/fail score.

**Inputs:** original filing, parsed cover/summary/information table, SEC data-set rows, amendment lineage and security mapping.

**MVP stack/endpoints:** Python, Pydantic, lxml, PostgreSQL, FastAPI. `POST /api/v1/quality/audit/{accession}`, `GET /api/v1/quality/issues`, `GET /api/v1/quality/reconciliation/{accession}`. Seven days: rules catalog; field validation; duplicate candidates; totals reconciliation; report UI; golden fixtures; regression tests.

**Buyers:** data vendors, asset managers, compliance and investment research operations. Talent evidence: production data controls and auditability.

**v2.0:** compare amendments to original filings and classify material corrections. **v3.0:** drift monitoring, anomaly prioritization and signed quality reports with reproducible parser versions.

## [10] 13F Historical Replay

**Thesis:** eliminate look-ahead bias by rebuilding exactly which filings were publicly available at a selected historical timestamp.

**Mathematics:**
- Information set at knowledge time (\tau): (\mathcal I(\tau)=\{f: filed\_at(f)\le\tau\}).
- For each manager/security pair, select the latest eligible report period, then the latest eligible amendment for that report period according to an explicit policy.
- Signal (S_j(\tau)=g(\mathcal I(\tau))). All market features must also be point-in-time valid at (\tau).
- Forward return evaluation starts after the filing became public, not at the historical report-period end.

**Inputs:** filing accession, report period, filing timestamp, amendment lineage, holdings and dated security mapping.

**MVP stack/endpoints:** Python, PostgreSQL temporal queries, FastAPI, React timeline. `GET /api/v1/replay?as_of=`, `GET /api/v1/replay/{cik}/{cusip}`, `POST /api/v1/replay/backtest`. Seven days: temporal schema; availability filter; amendment selection; historical holdings query; replay UI; fixture tests; point-in-time leak test.

**Buyers:** quant funds, investment research teams and data platforms. Talent evidence: temporal data systems and robust backtest design.

**v2.0:** add point-in-time security master, corporate actions and delisted securities. **v3.0:** implement walk-forward evaluation, filing-lag-aware event studies, transaction costs and survivorship-bias diagnostics.

## Shared quality gates

1. Every observation retains accession, filing date, report period and parser version.
2. Amendment and duplicate handling is deterministic, documented and reviewable.
3. All historical queries use actual public filing timestamps.
4. No 13F-only output is represented as a complete portfolio or current position.
5. Formula unit tests use hand-computed fixtures; browser tests exercise each product.
6. Production SEC ingestion, manager identity resolution and licensed market-data connections remain separate milestones from these local browser prototypes.

## Authoritative references

- SEC Form 13F datasets: https://www.sec.gov/data-research/sec-markets-data/form-13f-data-sets
- SEC Form 13F technical specifications (current version must be checked at implementation time): https://www.sec.gov/submit-filings/technical-specifications
- SEC Form 13F FAQ: https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f
- SEC EDGAR APIs: https://www.sec.gov/search-filings/edgar-application-programming-interfaces
