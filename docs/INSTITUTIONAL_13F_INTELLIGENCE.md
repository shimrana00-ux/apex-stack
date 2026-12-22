# Institutional 13F Intelligence — research specification

## Scope shipped in this preview

The browser tool accepts two user-supplied SEC 13F information-table XML files or normalized CSV files and compares reported line items. It provides issuer/class, CUSIP, put/call designation, reported value (USD thousands), change classification, filtering, and CSV export. Processing is local to the browser tab.

## Data model and matching

- XML parser reads `infoTable` records and fields `nameOfIssuer`, `titleOfClass`, `cusip`, `value`, `sshPrnamt`, `sshPrnamtType`, and `putCall`.
- CSV parser accepts common normalized aliases for issuer, class, CUSIP, value, quantity, quantity type, put/call, and ticker.
- Matching key is CUSIP + normalized class + normalized put/call designation.
- Values from SEC information tables are interpreted as USD thousands.
- Duplicate matching keys are rejected rather than silently summed.
- Missing positions are classified as newly reported or no longer reported; value increases/decreases are changes in reported market value, not proof of purchases/sales.

## Research limitations

- A 13F is a delayed and partial disclosure, not a full portfolio or live position feed.
- Short positions, cash, many derivatives, non-reportable securities and other exposures may be absent.
- A reported put/call is not sufficient to infer strategy, direction, hedge ratio, or net exposure.
- Changes in reported market value can reflect price movement, corporate actions, reporting scope, or position changes.
- CUSIP/class matching can be affected by corporate actions, issuer changes, amendments and filing inconsistencies.
- The tool does not yet ingest SEC submissions automatically, resolve CUSIPs to current tickers, deduplicate affiliated managers, or reconstruct consolidated exposure.
- User-provided CSV files must be normalized and checked against original filing records.

## Required next engineering steps

1. Add a trusted server-side SEC ingestion service with rate limiting, caching, source URLs, accession numbers and filing timestamps.
2. Preserve raw filing snapshots and amendments; never overwrite an original filing.
3. Add CUSIP-to-security mapping with dated mapping history.
4. Add manager/affiliate identity resolution and filing coverage checks.
5. Calculate share-quantity changes separately from market-value changes.
6. Model options and other reported classes without implying complete economic exposure.
7. Build point-in-time backtests that respect public filing dates, reporting lag, transaction costs and delisted securities.
8. Add test fixtures for XML namespace variations, malformed values, amendments, missing fields, duplicate rows and Unicode issuer names.

## Acceptance criteria

- Valid SEC XML and normalized CSV import without network access.
- Invalid file types and malformed rows fail with visible explanations.
- Comparison results are deterministic and exportable.
- No user file is transmitted by this static client.
- No output is represented as real-time or as a recommendation to copy a manager.
- Every future automated SEC data point retains source filing, manager, period, filed date and amendment status.
