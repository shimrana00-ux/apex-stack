# Job-to-Cash Suite: customer discovery and pilot playbook

## Decision 22 objective
Validate whether independent service businesses repeatedly use the free Job-to-Cash Suite for lead capture, quote preparation, accepted-work handoff and invoice tracking. Product usage and willingness to keep using the workflow are unknown until actual businesses participate.

## Current product facts to disclose
- Free and unlocked; no account, subscription, cloud sync, payment processor or external form backend.
- Browser-local records; the business is responsible for backups and should avoid sensitive customer information on shared devices.
- Taxes are manually entered assumptions, not tax advice or compliance.
- Paid/unpaid invoice status is manually recorded and is not proof of bank settlement.
- The suite is not a replacement for accounting, payroll, CRM, e-signature, bank reconciliation or legal/tax advice.
- Keep the business's existing system as its source of truth during the pilot.

## Interview plan: 15 conversations
Target independent operators in a range of service trades. Interview owners/operators and, where relevant, the person who prepares quotes or follows up on invoices. Ask about actual recent behavior, not hypothetical enthusiasm.

1. Walk me through the last new customer inquiry you received.
2. Where did you record it, and who was responsible for the next follow-up?
3. How did you prepare the estimate or quote?
4. What information had to be entered more than once?
5. How do you record acceptance, deposits, changes and final balances?
6. How do you know which invoices are overdue or still awaiting payment?
7. What tools or workarounds do you use today, and what do they cost in time or money?
8. What breaks most often in this process? Can you describe the last time it happened?
9. What would make a new workflow too difficult or risky to adopt?
10. Would you test a browser-local tool with sample or anonymized data? Why or why not?

Record role, trade, current workflow, observed pain, current workaround, frequency, and a verbatim non-sensitive quote only with permission. Do not ask for customer names, account credentials, bank data, tax IDs or other sensitive records.

## Concierge pilot: 5–10 businesses
- Invite only after discovery conversations; explain the limitations above before use.
- Start with sample or anonymized data. Never ask participants to upload their customer database.
- Observe one complete lead → quote → accepted quote → invoice workflow.
- Ask participants to return for a second real-world workflow within 14 days.
- Collect feedback with permission; remove identifying details from shared summaries unless explicit permission is given.
- Keep a simple issue log: task, expected result, observed result, severity, reproducibility, participant-approved notes.
- Do not claim a business is a customer, partner, testimonial or case study without permission.

## Metrics and definitions
| Metric | Definition | Evidence |
|---|---|---|
| Interview completion | Completed discovery conversations / 15 target | Interview log |
| Activation | Pilot businesses that complete one lead-to-quote workflow / businesses onboarded | Observed workflow |
| Time to first quote | Minutes from starting a lead to producing a quote | Timed task, with consent |
| Quote handoff completion | Accepted quotes successfully converted into one invoice / accepted quotes tested | Product records or observation |
| Duplicate-entry reduction | Fields re-entered in the new workflow compared with current process | Before/after task observation |
| 14-day repeat use | Businesses that return and complete another workflow within 14 days / activated businesses | Participant confirmation |
| Critical issue rate | Businesses blocked by a critical defect / businesses testing | Issue log |
| Support burden | Minutes of help required per business per week | Support log |
| Acquisition effort | Outreach and onboarding hours per activated business | Time log |

Do not treat a quote conversion rate or payment collection outcome as product impact unless the participant's underlying sales and payment context is recorded consistently. Avoid causal claims from a small pilot.

## Decision gates (proposed, not results)
- **Continue discovery:** at least 10 of 15 interviews describe a recurring workflow problem and can identify a current workaround.
- **Improve product:** activation below 70%, repeated confusion on the same step, or any unresolved critical data-loss/security concern.
- **Consider broader pilot:** at least 5 businesses complete an end-to-end workflow and at least 3 return within 14 days, with no unresolved critical defect.
- **Do not add accounts, cloud sync, paid tiers or payment processing yet.** Revisit only when repeated use demonstrates a clear need and operational costs/security requirements are understood.

These are proposed learning thresholds, not performance claims or guarantees.

## Privacy and consent checklist
- Explain what is and is not stored, where it is stored, and how backup works.
- Use sample/anonymized records during initial testing.
- Ask permission before taking notes, recording sessions, quoting feedback or publishing a case study.
- Do not collect sensitive personal, financial, health, credential or customer-identifying data.
- Delete any notes that a participant asks you to remove, subject to applicable retention obligations.
- The public pilot page's introduction form only creates a local text file. It does not transmit submissions to Eleanor Ridge.

## Pilot materials
- Public overview and interactive quote example: `portfolio/apps/job-to-cash-pilot/`
- Product: `portfolio/apps/job-to-cash-suite/`
- Existing product limitations and technical behavior: `docs/JOB_TO_CASH_SUITE.md`

## Reporting template
For each participant, capture: anonymized ID, trade, role, interview date, workflow pain, current workaround, task completion, time to first quote, handoff result, repeat-use confirmation, defects, support minutes, consent status, and next action. Summarize counts with denominators; clearly label missing data. Never invent interviews, pilot users, customer outcomes or testimonials.
