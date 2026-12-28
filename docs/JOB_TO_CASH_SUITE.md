# Eleanor Ridge Job-to-Cash Suite

## Purpose
A free, browser-local workflow for small service businesses. The product connects the core commercial handoffs rather than making the owner re-enter customer information in separate tools.

## Workflow
1. **Lead capture** stores customer identity, contact, job description, estimated value, follow-up date and notes.
2. **Quote creation** starts from a lead and carries the customer/contact/job into the quote. The owner enters estimated job cost, markup, tax and deposit assumptions.
3. **Quote review** shows cost-plus subtotal, tax, total, deposit due, remaining balance and gross margin before tax. Each saved quote receives a reference number and can be printed or saved as a customer-ready PDF with scope, estimate, validity date and a customer-approval signature area. Quotes can be marked sent, accepted or rejected.
4. **Invoice conversion** is available only for accepted quotes and is idempotent per quote (the same accepted quote cannot create duplicate invoices).
5. **Collection tracking** records individual partial or full payments, dates, cumulative amount received, remaining balance and paid status. A deposit is shown as requested, not as received, until the user records an actual payment. It does not process payments or verify bank settlement.
6. **Customer book and reporting** aggregate lead, quote and invoice counts; dashboard KPIs distinguish open pipeline, awaiting quotes, remaining receivables and cumulative payments recorded.
7. **Business identity and logo** stores the business name, monogram, tagline, email, phone, address, website, accent color and optional business logo. The saved identity appears in the profile preview and on printable quotes and invoices, so customer-facing documents carry the operator's own business details rather than a generic Eleanor Ridge heading. PNG, JPEG and WebP uploads are decoded and re-encoded as PNG locally, constrained to 700 pixels on the longest edge and 480 KB, then stored in the browser profile and JSON backup. Transparent PNG artwork is retained; SVG and other active/unsupported formats are rejected.

## Data model
The local-storage key is `eleanor-ridge-jobcash-v1`. The JSON backup has `version: 1`, a `business` profile object, and four record collections: `customers`, `leads`, `quotes`, and `invoices`. Existing version-1 backups without the expanded business fields remain compatible; missing profile fields are defaulted on load. Invoice records include `amountPaid`, `balance`, and a `payments` array containing each recorded amount and date. Older version-1 invoice records are normalized on load so existing paid/unpaid records remain readable. Foreign-key-style IDs connect records across stages. Customer identity is reused by matching a supplied contact value or normalized name. The browser-local database is scoped to the browser profile and origin; it is not shared across devices.

## Privacy and data portability
- No account, cloud sync, analytics beacon, payment processor, or external data transfer is required by this page.
- Records remain in the current browser's local storage.
- JSON backup/restore supports migration and preserves the business profile; invoice CSV export is available for spreadsheet workflows.
- Business profile fields and logo data are browser-local. The accent color is validated as a six-digit hex value before being applied; user-entered text is escaped in previews and printed documents. Logo processing uses the browser's image decoder and canvas; uploads are limited to PNG/JPEG/WebP, 5 MB input, 6000 × 6000 source dimensions, and a 480 KB processed PNG. No logo is sent to a server. Large or complex images may be rejected to protect local storage capacity.
- Quotes and invoices have separate print-ready customer documents. Quotes include a reference number, scope, estimate breakdown, validity date and customer-approval signature area; invoices include itemized subtotal, tax, total, payments recorded, remaining balance and dated payment history. The browser print dialog can send either document to a physical printer or save it as a PDF.
- CSV values beginning with spreadsheet formula initiators are prefixed to reduce formula-injection risk.
- Import validates the supported version and required collection shapes, asks before replacing current records, and does not merge records.
- Users should export backups before clearing browser data or moving devices and should avoid storing sensitive customer data on shared/public computers.

## Commercial integrity
The app is free and unlocked. It is not a full accounting system, CRM with team sync, tax compliance product, e-signature service, bank reconciliation tool, or payment processor. Taxes are user-entered assumptions and require local professional review. Marking an invoice paid is a manual record, not proof of settlement.

## Verification
The Playwright smoke suite covers the business profile workflow (save, preview, color, logo upload and removal, reload persistence, backup and restore), rejects SVG uploads, verifies the uploaded PNG appears in printable quotes and invoices, and checks escaped user-supplied markup. It also covers the complete path: create lead → carry customer/job into quote → calculate markup and tax → print and verify the customer quote → mark sent → accept → convert to invoice → record a partial payment → record the remaining payment → update dashboard → export JSON → reload persisted state → import backup into a fresh browser context. It also participates in the repository-wide mobile overflow audit. These checks establish the tested browser behavior only; they do not establish customer demand, accounting compliance, security certification, or profitability.

## Next commercial validation
Run 15 structured interviews with independent service operators, then a 5–10 business concierge pilot. Measure time to first quote, quote acceptance, invoice conversion, collection time, repeat use, support burden and the cost of acquiring an active business. Do not add cloud accounts or paid tiers until repeated usage demonstrates a real need.
