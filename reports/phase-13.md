# Phase 13 — Launch and handover

## Summary
Completed production readiness hardening, launch & handover documentation (`DEPLOYMENT.md`, `LAUNCH-CHECKLIST.md`, `HANDOVER.md`), and the non-technical `docs/editor-guide.md` + `docs/editor-guide.pdf` with 5 real `/admin` screenshots.

## What was built & files changed
1. **Production readiness & security:**
   - Verified `/styleguide` temporary route is absent.
   - `next.config.ts`: added `headers()` returning HTTP security headers across all routes (`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy`, and `Content-Security-Policy` allowing Google Analytics/GTM, Google Fonts, Vercel Blob, Unsplash, and Pexels).
   - `src/collections/Users.ts`: enabled login rate limiting (`maxLoginAttempts: 5`, `lockTime: 15 * 60 * 1000`) and strong password validation (`beforeValidate`: minimum 10 characters with uppercase, lowercase, and number/symbol).
   - `src/app/(frontend)/error.tsx` and `src/app/global-error.tsx`: added clean error boundaries logging only the error digest without personal data.
   - Verified `.env.example`, `vercel.json` (Cron jobs every 5 minutes), and `scripts/build-vercel.mjs` (`pnpm payload migrate` using `DATABASE_URL_UNPOOLED` before `pnpm build`).
2. **Documentation:**
   - `DEPLOYMENT.md`: Vercel (AB Group Pro team), GitHub (`ablimo24x7/ab-tours-uae-website`) `main` deployments, Neon (`main` vs `dev`, free-plan limits, 5-minute auto-suspend cold start, upgrade triggers), Vercel Blob (`clientUploads`), all environment variables, `build:vercel` migrations & failure behaviour, Cron jobs, `.ae` domain & SSL, SMTP with SPF/DKIM, Neon/Blob backups, Vercel instant rollback & migration reversal, and Preview deployment isolation.
   - `LAUNCH-CHECKLIST.md`: DNS/SSL, permanent Admin/Editor accounts & removing test Editor, form recipients, analytics ID, replacing placeholder media & text placeholders, submitting `/sitemap.xml` to Google Search Console, and 301 redirects.
   - `HANDOVER.md`: repository location, service/account ownership table (no passwords), dependency update workflow, and known limitations/future items (Arabic, OTA booking, cookie banner, Ajman decision).
3. **Editor guide & PDF:**
   - `docs/editor-guide.md` and `docs/editor-guide.pdf` (generated via `scripts/build-editor-guide.ts` against `pnpm start`) covering login, Admin vs Editor roles, dashboard, editing/reordering/hiding/adding homepage blocks, creating nested pages, editing all collections, media sizes, prices, drafts/preview/scheduling, globals, enquiries/clients, and managing users, illustrated with 5 `/admin` screenshots in `docs/editor-guide-images/`.

## Verification
- `pnpm lint`: passed (exit code 0, `task-2816`)
- `pnpm typecheck`: passed (exit code 0, `task-2816`)
- `pnpm build`: passed (exit code 0, 71 static pages generated, `task-2816`)
- `pnpm exec tsx scripts/build-editor-guide.ts`: passed (exit code 0, `task-2828` — captured 5 `/admin` screenshots and exported `docs/editor-guide.pdf`; temporary capture admin deleted in `finally`)
- **Automated E2E tests:** Not run per `docs/decisions.md` (30 Nov 2026) and `prompts/13-Launch-and-Handover.md`.
