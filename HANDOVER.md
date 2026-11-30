# Handover Document — AB Tours UAE

## 1. Source Code & Repository
- **GitHub repository:** `https://github.com/ablimo24x7/ab-tours-uae-website`
- **Framework:** Next.js (App Router, TypeScript) + Payload CMS 3.94.1 + PostgreSQL (`@payloadcms/db-postgres`).
- **Package manager:** `pnpm`

## 2. Accounts & Services

| Service | Purpose | Owner | Notes |
|---|---|---|---|
| **GitHub** (`ablimo24x7/ab-tours-uae-website`) | Source code & CI triggers | AB Group / Beetrix360 | Pushes to `main` deploy to Vercel |
| **Vercel** (AB Group team, Pro plan) | Hosting, SSL, Cron jobs, Blob storage | AB Group | Environment variables & domains managed in Vercel |
| **Neon PostgreSQL** | Production (`main`) & local dev (`dev`) database | AB Group / Beetrix360 | Connected via Vercel Marketplace integration |
| **Vercel Blob** | Media storage (images, videos > 4.5 MB, PDFs) | AB Group | Configured via `BLOB_READ_WRITE_TOKEN` |
| **SMTP Provider** | Outbound enquiry & user emails | AB Tours UAE | Configured via `SMTP_*` env vars |
| **Google Analytics / GTM** | Website traffic & conversion analytics | AB Tours UAE | Configured via `Site Settings -> Analytics ID` |
| **Domain Registrar (`.ae`)** | DNS records for `.ae` domain + SPF/DKIM | AB Tours UAE | Points to Vercel |

*(No passwords or API secrets are stored in this repository; all secrets live in Vercel Environment Variables and local `.env`.)*

## 3. Updating Dependencies
1. Create a branch from `main`.
2. Update packages cleanly:
   ```bash
   pnpm update
   ```
   *(Keep Next.js and `@payloadcms/*` versions aligned with Payload's supported matrix.)*
3. Regenerate types and verify:
   ```bash
   pnpm generate:types
   pnpm lint
   pnpm typecheck
   pnpm build
   ```
   *(Automated Playwright E2E tests in `tests/e2e/` are currently not maintained per the 30 Nov 2026 decision.)*
4. If any Payload schema changed, create a migration (`pnpm payload migrate:create <name>`) before merging to `main`.

## 4. Known Limitations & Future Items
- **English only at launch:** Arabic localization is not built yet; all text fields are structured so Payload localization can be enabled later without restructuring.
- **No online booking / OTA:** By scope, this is a brand showcase and enquiry platform (no cart, checkout, online payment, or availability calendar). Online booking belongs to the separate AB Tours OTA built by Iplex.
- **Cookie banner:** Not built; remains an open decision until AB Tours confirms whether one is required.
- **Ajman emirate page:** AB Tours marked "Include Ajman? Yes" in Form 04; awaiting Beetrix360 sign-off to add it to the fixed URL table and publish.
- **Media replacement:** Phase 12F loaded AB Tours' text into drafts; photos and videos listed in `reports/phase-12F.md` are still to be uploaded in the Media phase.
