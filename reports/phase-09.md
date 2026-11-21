# Phase 09 — Forms, clients and enquiries report

## What was built
1. **`clients` collection (`src/collections/Clients.ts`)**:
   - Admin-panel only (`read: isAdminOrEditor`, `create: isAdminOrEditor`, `update: isAdminOrEditor`, `delete: isAdmin`).
   - Normalises `email` (trimmed lower-case, unique) and `phone` (digits + optional leading `+`) in `beforeValidate`.
   - Includes `name`, `email`, `phone`, `country`, `company`, `clientType`, `preferredContact`, `firstSourcePage`, `firstEnquiryDate`, `lastEnquiryDate`, `enquiries` (`join` reverse relationship on `enquiries.client`), `owner`, `tags`, and `internalNotes`.
2. **`enquiries` collection (`src/collections/Enquiries.ts`)**:
   - Admin-panel only (`read: isAdminOrEditor`, `create: isAdmin`, `update: isAdminOrEditor`, `delete: isAdmin`), denying public REST/GraphQL reads and creates.
   - Original submission fields (`type`, `client`, `interestedIn`, `sourcePage`, `sourceItem`, `route`, `rawSubmission`, UTM fields, and all readable form answer fields) have `access: { update: () => false }` so nobody can edit original answers.
   - Workflow fields (`status`: `new` → `contacted` → `proposal_sent` → `won` | `lost`, `owner`, `internalNotes` with auto-populated `author` and `date` in `beforeChange`) are editable by Admin and Editor.
   - Admin list columns: `createdAt`, `client`, `type`, `route`, `interestedIn`, `status`, `owner`, plus `EnquiryExportButton` (`beforeListTable`, visible to Admins only).
3. **Submission endpoint (`POST /api/enquiry` in `src/app/api/enquiry/route.ts`, `src/lib/enquiryUtils.ts`, `src/lib/rateLimit.ts`)**:
   - Validates all 5 form types (`quote_panel`, `request_a_quote`, `consultation`, `partner`, `enquiry_band`) with Zod.
   - Spam protection: hidden honeypot field (`website`), minimum 3-second page-load-to-submit check (`loadedAt`), and Postgres-backed per-IP rate limit (`enquiry_rate_limits` table, max 5 submissions per 10 minutes).
   - Server-side route classification (`leisure`, `outbound`, `b2b`) matching all Phase 09 rules.
   - Upserts `clients` (matching by lower-case email, then normalised phone; filling only empty fields and updating `lastEnquiryDate`), then creates the `enquiries` record via Local API.
   - Sends notification email via `payload.sendEmail` to the route's configured recipient in `form-settings` (`recipients.leisure`, `recipients.outbound`, `recipients.b2b`). If sending fails or no recipient is configured, the enquiry remains saved and `emailStatus`/`emailError` are recorded.
   - Never logs personal data to the console.
4. **Admin CSV export (`GET /api/enquiries/export` in `src/app/api/enquiries/export/route.ts`, `src/components/admin/EnquiryExportButton.tsx`)**:
   - Admin-only endpoint (`403` for Editors/unauthenticated) supporting `status`, `route`, `from`, and `to` filters.
5. **Frontend form wiring & UTM capture (`src/lib/submitEnquiry.ts`, `src/components/SiteShellContext.tsx`, `src/components/QuoteDrawer.tsx`, `src/components/EnquiryBand.tsx`, `src/components/PackageQuoteAside.tsx`, `src/components/ContactForms.tsx`)**:
   - `SiteShellProvider` captures `utm_source`, `utm_medium`, and `utm_campaign` from the landing URL into `sessionStorage`.
   - All forms (`QuoteDrawer`, `EnquiryBand`, `PackageQuoteAside`, `ThreeStepQuoteForm`, `ConsultationForm`, `PartnerEnquiryForm`) submit to `POST /api/enquiry` with honeypot, `loadedAt`, `sourcePage`, and UTM parameters, and display the reply-time promise from `form-settings`.
6. **Database migration**:
   - Created `src/migrations/20261121_193254_phase_09_clients_and_enquiries.ts`, regenerated `src/payload-types.ts` and `src/app/(payload)/admin/importMap.js`.
   - No columns were renamed or removed on existing tables (only new `clients` and `enquiries` tables/relations were added), so `pnpm dev` will not ask rename/delete questions.

## Sample notification email format (captured by Payload log transport when `SMTP_HOST` is unset)
```text
Subject: [AB Tours UAE · LEISURE] New quote panel: Dubai Desert Safari
New enquiry (quote_panel) — Route: LEISURE
Source page: /uae-experiences/dubai
Admin link: http://localhost:3000/admin/collections/enquiries/1

type: quote_panel
sourcePage: /uae-experiences/dubai
interestedIn: Dubai Desert Safari
name: Test Guest
email: guest@example.com
phone: +971500000000
travelDates: Dec 2026
adults: 2
children: 0
```

## Verification results
- `pnpm generate:importmap`: **Pass**
- `pnpm generate:types`: **Pass**
- `pnpm payload migrate:create phase_09_clients_and_enquiries`: **Pass**
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass** (66 static/SSG pages plus `/api/enquiry` and `/api/enquiries/export`)

## How to run and test
1. Start `pnpm dev` and submit each form (`QuoteDrawer`, `EnquiryBand`, `PackageQuoteAside`, `/contact/request-a-quote`, `/contact/consultation-request`, `/contact/partner-enquiries`).
2. Check `/admin/collections/enquiries` and `/admin/collections/clients` to confirm each client and enquiry is created with the expected `route`, `sourcePage`, and UTM fields, and that a second submission with the same email attaches to the same client.
3. Verify spam protection (filling the hidden `website` field or submitting >5 times in 10 minutes returns an error and does not save).
4. Log in as an Editor and confirm Export CSV and Delete are unavailable; log in as Admin and confirm `/api/enquiries/export` downloads filtered CSV.

## Known gaps & deviations
- In development without `SMTP_HOST` configured, Payload logs the email output to the server console; live SMTP delivery requires `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `EMAIL_FROM_ADDRESS` in `.env`, plus recipient emails configured in `Form Settings` in `/admin`.

## Phase 09 review fixes
1. **Rate limit inside Payload's schema (`src/collections/RateLimitHits.ts`, `src/lib/rateLimit.ts`, `src/payload.config.ts`)**:
   - Replaced the raw-SQL `enquiry_rate_limits` table with a hidden Payload collection `rateLimitHits` (`admin.hidden: true`, all access functions `() => false`), using Payload Local API (`delete`, `count`, `create` with `overrideAccess: true`) for the 5-per-10-minutes per-IP rate limit.
   - Created migration `src/migrations/20261121_195702_rate_limit_hits_and_thankyou_default.ts` and regenerated `src/payload-types.ts`.
   - Note: The reviewer already dropped `enquiry_rate_limits` from the dev database. If the developer's terminal ever asks to delete `enquiry_rate_limits`, answer **y**.
2. **CSV formula injection protection (`src/app/api/enquiries/export/route.ts`)**:
   - Updated `csvEscape` to prefix `'` to any cell starting with `=`, `+`, `-`, `@`, `\t`, or `\r`.
3. **Thank-you default text (`src/globals/FormSettings.ts`, `src/app/api/enquiry/route.ts`)**:
   - Changed `thankYouText` default and endpoint fallback to `"Our team will reply within [response time]."` (heading `"Your trip is in good hands"`).
4. **Quote panel phone optional (`src/components/QuoteDrawer.tsx`, `src/lib/enquiryUtils.ts`)**:
   - Made Phone / WhatsApp optional in `QuoteDrawer` and `quotePanelSchema`, matching the prototype.
