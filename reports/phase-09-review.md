# Phase 09 — review by Claude (22 Nov 2026)

**Result: not passed yet — one blocking fix, three smaller ones.** Forms, clients and enquiries work. The rate-limit table, though, would freeze the dev server on every restart.

## How I tested
- I started a review dev server (port 3100) and sent submissions straight to `POST /api/enquiry`.
- Each test used its own made-up IP (203.0.113.x, a documentation range) and `@example.test` addresses.
- Afterwards I deleted every test client and enquiry. Clients and enquiries are back to 0.

## Results
| Test | Result |
|---|---|
| Quote panel from `/uae-experiences/dubai` | Saved, route **leisure**, UTM source kept, new client |
| Request a Quote with "International holiday", same email in different capitals | Saved, route **outbound**, **attached to the same client** |
| Consultation "Corporate / MICE", phone only (no email) | Saved, route **b2b**, new client matched by phone |
| Consultation "Bespoke itinerary", same phone written without spaces | Saved, route **outbound**, **same client** (phone normalised) |
| Partner enquiry | Saved, route **b2b**; client type "Travel agency / tour operator" |
| Enquiry band from `/b2b-corporate/mice` | Saved, route **b2b** |
| Honeypot filled | Rejected (400), not saved |
| Submitted under 3 seconds after page load | Rejected (400), not saved |
| 6 submissions from one IP | The 6th rejected (429) |
| `/api/enquiries/export` without login | 403 |
| Public `/api/enquiries` and `/api/clients` | 403 |
| Email with no recipient set | Enquiry kept, `emailStatus: skipped` with the reason |
| Personal data in the server log | None found |
| Lint, typecheck | Pass |
| Migration | Only adds the clients and enquiries tables; no renames or removals |

Code checked: the original answers can't be edited (`update: () => false`); status, owner and notes stay editable; notes get author and date automatically; Clients and Enquiries delete is Admin only; the export checks the Admin role.

## Blocking: the rate-limit table isn't part of Payload's schema
`src/lib/rateLimit.ts` creates `enquiry_rate_limits` with raw SQL (`CREATE TABLE IF NOT EXISTS`) on every submission. Payload's dev push doesn't know the table, so on the next `pnpm dev` it stops and waits for an answer. I reproduced it:

```
Warnings detected during schema push:
· You're about to delete enquiry_rate_limits table with 12 items
Accept warnings and push schema to database? (y/N)
```

This would happen on every restart after any form submission. I dropped the test table from the dev database, so your next restart won't ask. In production the table would also be missing from the migrations.

## Fix list for Antigravity
> Phase 09 review fixes. Do only these:
> 1. **Blocking — rate limit inside Payload's schema.**
>    - Replace the raw-SQL table in `src/lib/rateLimit.ts` with a hidden Payload collection, for example slug `rateLimitHits`, with fields `ip` (text, indexed) and the automatic `createdAt`.
>    - Settings: `admin.hidden: true`, every access function `() => false`, Local API with `overrideAccess: true` only.
>    - Count, insert and delete old rows through the Local API. Remove the `CREATE TABLE` SQL completely.
>    - Create a migration.
>    - Report note: the reviewer already dropped `enquiry_rate_limits` from the dev database. If the developer's terminal ever asks to delete `enquiry_rate_limits`, the answer is **y**.
> 2. **CSV export: protect against spreadsheet formulas.** In `csvEscape`, prefix a `'` to any cell that starts with `=`, `+`, `-`, `@`, a tab or a carriage return. Enquiry text is typed by the public, and the export is opened in Excel.
> 3. **Thank-you default text.** The Form Settings default "Thank you — in the live site this becomes a lead in the CMS and our team replies." is a prototype note to the client, not visitor text. Change the default to the prototype's success line: "Our team will reply within [response time]." (heading "Your trip is in good hands"). Do the same in the endpoint fallback. Create a migration for the changed column default.
> 4. **Quote panel phone.** The quote panel now requires Phone / WhatsApp; the prototype has it optional (name and email required). Make it optional in `QuoteDrawer` and in `quotePanelSchema`, unless Beetrix360 says otherwise.
> 5. Run lint, typecheck and build, commit, and update `reports/phase-09.md`.

## For the developer
- Restart `pnpm dev`; it won't ask about the table now.
- Push when phase 09 passes. Ten commits are waiting.
- Before launch, fill **Form Settings → recipients** for leisure, outbound and B2B, and the SMTP settings. Until then every enquiry is saved with `emailStatus: skipped`.
