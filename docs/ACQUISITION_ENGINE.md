# Eleanor Ridge Growth Desk

## Purpose

Growth Desk is a free, browser-local workspace for coordinating early customer acquisition across independent Eleanor Ridge products. It provides prospect records attributed to a specific Eleanor Ridge product, stage tracking, follow-up dates, a simple evidence funnel, personalized first-contact drafting, and CSV/JSON export.

Live path: https://shimrana00-ux.github.io/apex-stack/portfolio/apps/growth-desk/

## Data and privacy boundary

- Records are stored in the current browser's local storage under `er-growth-desk-v1`; they are not encrypted, and anyone with access to the same browser profile may be able to view them.
- No account, cloud synchronization, server-side CRM, analytics endpoint, or outbound messaging is implemented.
- A browser profile/device change or clearing site data can make local records unavailable. Export JSON backups regularly.
- CSV and JSON exports are generated locally.
- Do not store sensitive personal information, customer records, credentials, payment information, or confidential interview notes.
- Only contact prospects through appropriate public business channels, with relevant and respectful messages. Honor opt-outs and applicable channel rules. Do not scrape or mass-message.
- Funnel metrics are computed from manually entered local records. They are operational counts, not independently measured website analytics or proof of demand.

## Funnel definitions

| Metric | Definition |
|---|---|
| Prospects | All records in the local workspace |
| Contacted | Stages Contacted, Replied, Meeting booked, Pilot, Customer |
| Replies | Stages Replied, Meeting booked, Pilot, Customer |
| Meetings | Stages Meeting booked, Pilot, Customer |
| Follow-up due | Non-customer/non-disqualified records with a follow-up date on or before the current local date |

The current implementation uses stage membership as a simple count. It does not retain a full event history, so stage counts should not be interpreted as cohort conversion rates. A future version should store timestamped stage transitions before presenting rigorous conversion analytics.

## Operating loop

1. Pick one product and one narrow audience.
2. Manually research a small set of relevant prospects.
3. Record only the minimum non-sensitive information needed to coordinate next actions.
4. Qualify the workflow problem before presenting a product.
5. Personalize outreach; never send automatically or in bulk.
6. Follow up once at most, then stop after a decline or continued silence.
7. Record replies, meetings and pilot outcomes separately.
8. Review the largest observed funnel drop-off and improve one thing at a time.

## Quality assurance

The Playwright smoke suite verifies prospect creation, funnel counts, due follow-up visibility, search, CSV export, and personalized message generation. Repository-wide checks also validate app page coverage and browser behavior. A passing smoke test does not establish customer demand, security certification, or production CRM reliability.
