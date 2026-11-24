# Phase 10 — review by Claude (22 Nov 2026)

**Result: passed.** The phase 09 fixes are confirmed too. There are no fixes for Antigravity; four items for the developer and launch are below.

## Phase 09 fixes (commit `3dd95b9`)
| Fix | Result |
|---|---|
| Rate limit in Payload's schema | Pass. Hidden `rateLimitHits` collection, every access `false`, raw `CREATE TABLE` removed, migration added. A fresh dev start asked no schema questions. |
| CSV formula protection | Pass. Cells starting with `= + - @`, tab or CR get a `'` prefix. |
| Thank-you default | Pass. Prototype note replaced; migration for the column default. |
| Quote panel phone optional | Pass. |

## Phase 10 — how I tested
I used a review dev server on port 3100 with temporary pages created through the Local API, all deleted afterwards. Pages, redirects and jobs are back to 0.

| Check | Result |
|---|---|
| Drafts on all 14 content collections, `schedulePublish` on | Pass (config). |
| A **draft** page is not public | Pass. 404, and not in the sitemap. |
| **Scheduled publish** | Pass. I queued a `schedulePublish` job for a draft page and ran the job queue; the page became **published** and appeared on the site and in the sitemap. |
| Vercel Cron | Pass. `vercel.json` calls `/api/payload-jobs/handle-schedules` and `/api/payload-jobs/run` every 5 minutes; there's no `autoRun`. |
| Jobs endpoint protection | Pass. No auth → 401; wrong `Bearer` secret → 401. |
| Preview route | Pass. Wrong secret → 401; only site-relative paths are allowed. |
| **Automatic redirect** | Pass. Renaming a published page from `review-redirect-a` to `review-redirect-b` created a 301 record; the old URL answers **308 Permanent Redirect** to the new one (Next.js uses 308 for permanent redirects, which search engines treat like 301). |
| `/robots.txt` | Pass. Disallows `/admin` and `/api/` and points to the sitemap. |
| `/sitemap.xml` | Pass. 23 URLs, each with `lastmod`, no admin or API URLs. |
| Titles and canonical URLs | Pass, for example "FAQs \| AB Tours UAE" with a canonical link. |
| JSON-LD | Pass and valid JSON. `TravelAgency` on every page; `BreadcrumbList` on inner pages; `FAQPage` on FAQs (9) and emirate (3); `Article` on guides. |
| Globals revalidate the site on change | Pass (code). |
| Analytics only when the ID is set | Pass (code). |
| Lint, typecheck | Pass. |

## For the developer and launch
1. **Live preview, by hand:** open a Page or Emirate in `/admin`, use Live Preview, type in a heading, and check the preview updates. Also check the three breakpoints. I couldn't test this without logging in.
2. **Vercel:** add `CRON_SECRET` (a long random string) to the Vercel project's environment variables, or the cron calls are rejected and scheduled posts never go live. Vercel sends it as `Authorization: Bearer …`; confirm in Vercel's Cron Jobs tab after deploying. Your local `.env` has no `CRON_SECRET` either; add one if you want to use `pnpm jobs:run`.
3. **Speed:** the first page loads after starting the dev server took up to 4 minutes (sitemap and homepage); warm pages take about 3 seconds in dev. This is checked properly in phase 12 on the production build.
4. **Before launch:**
   - FAQ answers are still placeholders ("[Answer from the CMS…]") and are published in the FAQPage structured data; phase 11 seeds them, and AB Tours' real answers replace them.
   - The TravelAgency data gets the logo and social links once Branding and Contact Details are filled.
   - The cookie-banner question for AB Tours is still open (noted by Antigravity).

## Not pushed
`main` is 12 commits ahead of GitHub. Push now. Vercel runs every pending migration (phases 04–10) on the live database; check the build log.
