# Eleanor Ridge Commercial Strategy & Product-Market-Fit Operating Plan

**Status:** Strategy and validation plan. This document is not evidence of revenue, paying customers, product-market fit, or an independently verified valuation.

## Executive direction

Eleanor Ridge should not attempt to sell 60 unrelated apps to 60 unrelated audiences at once. Build a portfolio, but take products to market in focused bundles that solve a costly, frequent workflow for a clearly defined buyer. The first commercial beachhead is the independent home-service and local-service operator: a small contractor or service business that needs to price jobs, follow up with prospects, prepare quotes, and issue invoices.

The initial workflow is:

1. **Margin Calculator** — price a job with explicit labor, materials, overhead, fees, markup and target gross margin.
2. **Lead Tracker** — capture a prospect, expected job value, stage and next follow-up.
3. **Quote Builder** — convert a qualified lead into a clear estimate with assumptions and scope.
4. **Invoice Generator** — turn an accepted quote into an itemized invoice and payment record.
5. **Subscription Auditor** — review recurring software and operating costs.

The bundle is more defensible than a generic calculator because it follows the operator's workflow from lead to cash collection. It must remain useful as standalone tools and should not imply integrations or shared cloud data until those capabilities exist and pass tests.

## Beachhead customer and buying problem

### Primary ideal customer profile

- Owner-operator or small team (roughly 1–20 people).
- Home services, repair, cleaning, landscaping, mobile detailing, independent trades, or similar appointment/job-based services.
- Uses spreadsheets, paper, text messages, or disconnected low-cost tools.
- Has recurring problems with missed follow-ups, underpriced work, inconsistent quotes, and slow invoice preparation.
- Buyer is the owner or office manager; daily users are the owner, estimator, dispatcher, or administrator.

### Pain hypothesis to validate

The economic pain is not "needs another app." It is lost gross profit from underpriced work, missed opportunities from late follow-up, and administrative time spent preparing customer documents. Validate these claims with interviews and observed workflows; do not present hypothetical savings as measured results.

### Jobs to be done

- "Help me know the minimum price I can quote without losing money."
- "Help me remember who needs a call today."
- "Help me send a professional estimate quickly."
- "Help me bill the customer accurately after the work is complete."
- "Help me understand which recurring costs are eroding profit."

## Positioning

**Working positioning:** "A simple job-to-cash toolkit for independent service businesses: price work with confidence, keep every lead moving, and send professional quotes and invoices."

Lead with outcomes and the complete workflow, not a long feature inventory. Avoid "all-in-one business platform" claims until customer records genuinely move safely between tools and the end-to-end workflow is tested.

### Message hierarchy

1. Protect job margin before sending a price.
2. Keep every prospect and follow-up visible.
3. Create consistent quotes and invoices without wrestling with templates.
4. Start quickly, with no forced account for local-only tools.
5. Keep control of business data; clearly explain local storage, backups, and export limitations.

## Product packaging and monetization hypotheses

All current published functionality remains free and unlocked. Do not add paywalls, subscriptions, feature gates, billing code, or payment collection as part of this plan.

Test willingness to pay before implementing a paid tier. Possible future models, in order of validation priority:

- **Free standalone tools:** discovery and trust; useful without signup.
- **Paid setup/templates (one-time):** trade-specific quote, estimate, and pricing templates, onboarding, and workflow configuration. Validate support burden and template usefulness first.
- **Optional team workspace (later):** shared leads, assignments, customer history, cloud backup, roles, audit trail, and multi-device sync. This requires secure identity, tenant isolation, export/deletion, backups, and support operations.
- **Partner/referral revenue (later):** only where genuinely relevant, disclosed, and not allowed to distort product recommendations.

Do not invent prices. Run willingness-to-pay interviews and landing-page tests with explicit price points before selecting a price. Compare conversion, retention, support time, and gross margin after payment processing and infrastructure costs.

## Validation plan: evidence before scale

### Customer discovery

Complete at least 15 interviews across the target segments before making a product-market-fit claim. Ask about the last real job they priced, the last lead they lost or forgot, how quotes are prepared, invoice delays, current tools, switching costs, and who controls the budget. Ask for a walkthrough of the current process rather than asking whether they "like" the idea.

Record anonymized findings with permission. Do not collect customer names, financial records, or contact details without a clear purpose and appropriate consent.

### Concierge pilot

Recruit 5–10 businesses for a hands-on, free pilot. Observe whether they use the tools on real workflows over multiple weeks. Track:
- Activation: first meaningful job priced, lead entered, quote produced, and invoice produced.
- Time-to-value: time from first visit to first completed business task.
- Workflow completion: proportion of pilot businesses completing lead → quote → invoice.
- Repeat use: active businesses returning weekly and completing a second workflow.
- Outcome evidence: fewer missed follow-ups, faster quote/invoice preparation, and fewer pricing errors, measured against each pilot's own baseline.
- Reliability: data loss, calculation errors, export failures, support incidents, and mobile usability problems.

A pilot is not proof of product-market fit. Report cohort size, observation window, denominator, missing data, and limitations.

### Commercial experiments

1. Interview-led landing page with one target segment and one clear call to action.
2. Demonstration video showing one real workflow from price calculation through invoice.
3. Trade-specific sample templates (cleaning, landscaping, repair) with transparent assumptions.
4. Referral test with local bookkeepers, trade educators, and small-business support groups.
5. Search content answering high-intent questions about job costing, quote templates, gross margin, and invoice workflows.

Measure qualified visits, demo starts, completed workflows, return usage, pilot retention, and actual willingness to pay. Do not optimize for raw traffic or vanity downloads alone.

## Product requirements for commercial credibility

### Margin Calculator

- Distinguish markup from gross margin and show the formula.
- Separate direct labor, materials, subcontractors, overhead allocation, payment fees, taxes, and contingency where applicable.
- Explain which costs are included in gross margin and avoid double counting.
- Show break-even price and target-margin price with boundary tests.
- Support scenario comparison and exportable assumptions.
- Clearly distinguish tax collected from revenue and profit; do not provide tax or accounting advice.

### Lead Tracker

- Make the next action and follow-up date prominent.
- Support stages, value, source, notes, search, overdue queue, and CSV export.
- Explain browser-local storage and backup limitations.
- Avoid claiming multi-user access, reminders, or cloud sync unless implemented.

### Quote Builder

- Include scope, exclusions, assumptions, validity period, optional line items, tax configuration, deposit/milestone terms, and customer acceptance fields.
- Make the output professional on mobile and in print/PDF.
- Keep estimate status distinct from an accepted contract or invoice.

### Invoice Generator

- Include invoice number, issue/due dates, line items, payment instructions, balance due, and clear tax handling.
- Support deterministic print/PDF and data export.
- Do not claim payment processing or automatic accounting sync unless actually integrated and verified.

### Shared experience

- Consistent Eleanor Ridge identity, navigation, typography, accessible controls, and responsive layout.
- Clear privacy, storage, export, and data-retention explanations.
- Useful sample data, empty states, validation, undo/reset where appropriate, and helpful errors.
- Avoid fake customer testimonials, fabricated logos, fake usage numbers, or unsupported outcome claims.

## Commercial readiness scorecard

A product cannot be called commercially ready based on a successful page load alone.

| Dimension | Minimum evidence |
|---|---|
| Customer | Named buyer, observed pain, buying authority and current alternative |
| Value | Demonstrated improvement on a real workflow, measured against baseline |
| Usability | First task completed without assistance; repeat use by pilot users |
| Reliability | Critical calculations independently tested; import/export and recovery tested |
| Privacy/security | Data-flow map, storage disclosure, safe file handling, authorization tests if cloud data exists |
| Distribution | One repeatable channel with qualified leads, not just impressions |
| Economics | Validated willingness to pay and contribution margin after variable costs |
| Support | Documented onboarding, support path, issue handling and data portability |
| Trust | Honest limitations, no fabricated proof, transparent ownership and terms |

Use status labels: **Not assessed**, **In progress**, **Evidence collected**, **Verified**. Attach a date, evidence link, sample size, and owner to each verified claim.

## Unit economics to measure before pricing

For each paid experiment, calculate:

- Revenue per paying customer and realized average selling price.
- Payment processing, refunds, chargebacks, hosting, storage, API and support costs.
- Gross profit and gross margin per customer.
- Customer acquisition cost by channel, including labor and creative costs.
- Retention, churn, expansion, and cohort payback period.
- Support minutes per customer and onboarding cost.

Do not report lifetime value until retention cohorts are sufficiently mature. Do not scale paid acquisition until contribution margin and payback are supported by observed data.

## 30 / 60 / 90-day execution sequence

### Days 1–30: prove the problem
- Conduct 15 discovery interviews.
- Select one trade segment and document its current lead-to-cash workflow.
- Test the Margin Calculator, Lead Tracker, Quote Builder, and Invoice Generator with real sample workflows.
- Fix correctness, mobile, accessibility, privacy and export defects.
- Publish a focused landing page and demonstration using honest prototype language.

### Days 31–60: prove repeated use
- Run a 5–10 business concierge pilot.
- Observe weekly use and complete at least two real workflows per pilot where possible.
- Measure time-to-value, repeat use, errors, support burden, and outcome baselines.
- Prioritize fixes from observed friction, not speculative feature requests.

### Days 61–90: prove commercial intent
- Test explicit one-time setup/template offers and clearly disclosed future workspace concepts without adding paywalls.
- Collect actual purchase intent and, only with explicit approval, conduct a small paid test.
- Calculate contribution margin and support burden.
- Decide whether to deepen the beachhead, reposition, or stop the experiment.

## Portfolio strategy beyond the beachhead

Keep the other product families in the portfolio, but do not split go-to-market effort equally:

1. **Business workflow tools:** first commercial validation candidate because they can be bundled around an identifiable buyer and recurring workflow.
2. **TokenGate:** separate developer/engineering buyer; validate LLM spend visibility, routing reliability, privacy controls, deployment friction, and integration demand.
3. **Super Intelligence:** potentially higher-value infrastructure product, but enterprise trust, security, deployment, support, and proof of reliability are substantial requirements. Treat as a longer-cycle B2B product, not quick revenue.
4. **Quantitative finance:** valuable specialist research tools, but require rigorous data rights, reproducibility, methodology, and risk disclosures before commercial claims.
5. **Games and creative experiments:** grow through product-specific communities and sharing; do not assume they fund the business workflow suite.

## Non-negotiable trust rules

- Never fabricate customers, testimonials, usage, revenue, savings, performance, certifications, or partnerships.
- Never claim a product is production-ready when it is a prototype or unverified.
- Never add hidden tracking or transmit customer data without clear disclosure and appropriate controls.
- Never put secrets or customer records in public repositories.
- Keep all existing functionality free and unlocked unless a later explicit product decision changes that policy.
- A successful CI run proves only the tests that actually ran; it does not prove product-market fit or commercial success.
