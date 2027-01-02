# Job-to-Cash Suite: customer acquisition and discovery sprint

**Purpose:** turn the existing public product and pilot overview into a repeatable, evidence-led customer discovery process. This is an execution playbook, not evidence that outreach, interviews, pilots, revenue, or product-market fit have occurred.

## 1. The single audience to approach first

Start with owner-operators and small teams in one job-based service category at a time: cleaning, landscaping, repair, mobile detailing, or independent trades. Prioritize businesses where the owner personally handles inquiries, estimates, and invoices.

Do not market to every small business at once. Pick one trade for each outreach batch and record which trade it is. Do not assume a segment is validated until conversations show recurring pain.

## 2. The honest offer

**Positioning:** A free, browser-local toolkit to keep service-business leads, quotes, accepted work, invoices, and manually recorded payments organized.

**What prospects can try now**
- Create and track leads and follow-up dates.
- Build cost-plus quotes with markup, tax assumptions, and deposit calculations.
- Mark quotes accepted and convert them to invoices.
- Record partial payments and remaining balances manually.
- Export JSON backups and invoice CSV files.

**Disclose before anyone tests it**
- No account, cloud sync, shared team workspace, or remote form submission.
- Records stay in the browser's local storage; users must manage their own backups.
- It does not process payments or verify bank settlement.
- Taxes are manually entered assumptions, not tax or accounting advice.
- Keep the business's existing system as the source of truth during a pilot.
- Use sample or anonymized information first; never request customer databases, credentials, bank details, or tax identifiers.

## 3. Outreach sequence

Run a small, personalized batch rather than mass messaging. A useful first sprint is 5 carefully selected businesses per work session, with a goal of 15 completed discovery conversations overall. These are targets, not current results.

### Where to find prospects
1. Local business directories and public business websites.
2. Trade associations, chambers of commerce, and small-business meetups.
3. Bookkeepers, trade educators, and business support groups who may introduce operators.
4. Public professional profiles where the business explicitly welcomes inquiries.

Use public business contact channels. Follow each site's rules and applicable email/marketing laws. Do not scrape personal contact data, automate unsolicited bulk messages, or repeatedly contact someone who declines.

### First-contact email or direct message

Subject: Quick question about estimates and invoices at [Business]

Hi [First name],

I'm researching how independent [trade] businesses manage new inquiries, estimates, follow-ups, and invoices. I built a free browser-based workflow that connects leads, quotes, accepted work, and invoice tracking.

I'm not assuming it is a fit, and I'm not asking you to switch systems. Would you be open to a 15-minute conversation about how you handle this today? If useful, I can also show you the tool using sample information.

It currently works locally in the browser; it does not offer cloud sync or process payments. No purchase or commitment is involved.

Thanks,
Eleanor Ridge

### Short in-person or networking introduction

"I'm learning how [trade] businesses keep track of inquiries, estimates, and unpaid invoices. I built a free tool to connect those steps, but I'm still testing whether it solves a real problem. Could I ask how you handle that workflow today?"

### Follow-up (once, after about a week)

Hi [First name] — just following up once on my question about how you handle estimates and invoice follow-up. If this is not a priority, no problem; I won't keep messaging. If a short conversation would be useful, I'm happy to work around your schedule.

If there is no response after this follow-up, stop.

## 4. The 15-minute discovery conversation

Do not lead with a product demo. Ask about recent behavior:
1. Walk me through the last new customer inquiry you received.
2. Where was it recorded, and who owned the next follow-up?
3. How did you prepare the last estimate?
4. What information did you enter more than once?
5. How did you record acceptance, deposits, changes, and final balances?
6. How did you identify overdue invoices?
7. What tools or workarounds do you use, and what is frustrating about them?
8. What happened the last time this process broke down?
9. What would make a new tool too risky or inconvenient?
10. Would you be willing to test a local-only tool with sample or anonymized data?

Ask permission before taking notes or quoting feedback. Do not ask whether they "like the idea"; ask what they did the last time the problem occurred.

## 5. Qualification and pilot invitation

A prospect is qualified for a hands-on test when:
- They personally experience the lead-to-cash workflow.
- They can describe a recurring problem and current workaround.
- They agree to test with sample or anonymized information.
- They understand local-only storage and the lack of cloud sync/payment processing.
- They are willing to give candid feedback and, if possible, try a second workflow later.

Invite 5–10 businesses only after discovery. Start with one workflow and observe rather than asking participants to migrate their records. Keep the existing system as the source of truth.

## 6. Lightweight prospect tracker

Use a private spreadsheet or local file; do not commit real prospect names, emails, phone numbers, interview notes, or business records to this public repository.

Suggested columns:

`Prospect ID, Trade, Public Source, First Contact Date, Channel, Status, Follow-up Date, Reply, Interview Date, Pain Frequency, Current Workaround, Pilot Interest, Consent to Notes, Next Action, Outcome`

Use anonymized IDs in analysis. Keep contact details separately and only as long as needed. Record counts with denominators; distinguish attempted outreach, replies, completed interviews, qualified prospects, activated pilots, and repeat users.

## 7. Weekly operating targets and evidence gates

These are proposed targets, not achievements or guarantees.

| Activity | Initial target | What counts |
|---|---:|---|
| Personalized first contacts | 25 | Relevant, individually reviewed messages |
| Follow-ups | Up to 1 per non-response | One polite follow-up, then stop |
| Discovery conversations | 15 | Completed conversations, not booked calls |
| Pilot invitations | 5–10 | Only after discovery and clear disclosure |
| Repeat-use check | Within 14 days | Participant confirms a second meaningful workflow |

Review results every week:
- If replies are low, test the audience and message before increasing volume.
- If interviews reveal no recurring pain, reconsider the beachhead rather than adding features.
- If people try the tool but do not complete a workflow, observe where they stop and fix that friction.
- If data-loss, calculation, privacy, or export issues appear, pause pilot expansion until resolved.
- Do not add paid tiers, payment processing, accounts, or cloud sync based only on compliments or clicks.

## 8. Public product and pilot links

- [Open the free Job-to-Cash Suite](https://shimrana00-ux.github.io/apex-stack/portfolio/apps/job-to-cash-suite/)
- [Read the pilot overview and try the quote example](https://shimrana00-ux.github.io/apex-stack/portfolio/apps/job-to-cash-pilot/)
- [Review the pilot protocol and metric definitions](JOB_TO_CASH_PILOT.md)

## 9. Weekly report template

- Date range:
- Trade segment tested:
- Personalized first contacts sent:
- Replies:
- Discovery conversations completed:
- Repeated pain themes (with counts / denominators):
- Current alternatives observed:
- Product demonstrations:
- Pilot invitations:
- Pilot activations:
- 14-day repeat users:
- Critical issues:
- Support time:
- What changed based on evidence:
- Next experiment:

Never publish identifying details or a testimonial without explicit permission. Never describe outreach targets as customers, interviews as pilots, or pilot interest as revenue.

## 10. Blank prospect tracker template

Start with the blank [prospect tracker CSV](templates/job-to-cash-prospect-tracker.csv). Keep names, email addresses, phone numbers, detailed interview notes and other identifying information out of this public repository. Store contact details privately, use anonymized prospect IDs in analysis, and record only consented, non-sensitive findings in shared reporting.

## 11. Public pilot-interest intake

The pilot overview now links to a [GitHub issue form](https://github.com/shimrana00-ux/apex-stack/issues/new?template=job-to-cash-pilot.yml). This is a lightweight public expression-of-interest channel, not a private CRM or confidential application. Every submission is publicly visible. The form asks only for a broad service category, workflow area, non-sensitive pain description, and pilot interest. It explicitly tells participants not to post personal contact details, customer records, financial information, or credentials.

Review new issues promptly and close spam or inappropriate disclosures. Do not ask participants to post private contact details in comments. Arrange any private follow-up through a public business contact route that the participant chooses to use. If public issue intake is unsuitable, remove the link and use a properly configured private form with a privacy notice and access controls; do not imply that this public issue form is private.
