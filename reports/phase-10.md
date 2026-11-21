# Phase 10 — Publishing, preview, SEO and redirects report

## What was built
1. **Drafts & scheduled publishing**:
   - Enabled `versions: { drafts: { schedulePublish: true } }` on all 14 content collections (`Pages`, `Emirates`, `DayTrips`, `Packages`, `HolidayStyles`, `B2BServices`, `Guides`, `BlogPosts`, `Tickets`, `Destinations`, `Adventures`, `Partners`, `Testimonials`, `FAQs`).
   - Updated `contentCollectionAccess.read` in `src/access/index.ts` and all queries in `src/content/index.ts` to show only `_status === 'published'` documents on the public site when Next.js `draftMode()` is disabled.
   - Configured `jobs.access.run` in `src/payload.config.ts` (authenticating via logged-in user or `Authorization: Bearer ${CRON_SECRET}` without `autoRun`), added 5-minute Vercel Cron entries (`*/5 * * * *`) for `/api/payload-jobs/handle-schedules` and `/api/payload-jobs/run` in `vercel.json`, added `scripts/run-jobs.mjs` (`pnpm jobs:run`), and documented the Vercel Pro plan requirement in `README.md`.
2. **Live preview (`src/payload.config.ts`, `src/app/api/preview/route.ts`, `src/app/api/exit-preview/route.ts`, `src/components/LivePreviewListener.tsx`, `src/app/(frontend)/layout.tsx`)**:
   - Configured `admin.livePreview` with Mobile (375 × 812), Tablet (768 × 1024), and Desktop (1440 × 900) breakpoints for `pages` and all 7 routed collections.
   - Added `/api/preview` (validates `PREVIEW_SECRET` and enables Next.js `draftMode`) and `/api/exit-preview`, plus `LivePreviewListener` in `layout.tsx` when `draftMode().isEnabled` is true so unsaved editor changes refresh the preview.
3. **On-demand revalidation (`src/hooks/revalidatePage.ts`, `src/globals/*`)**:
   - Added `revalidateGlobal` (`revalidatePath('/', 'layout')`) to `Header`, `Footer`, `Branding`, `ContactDetails`, `SiteSettings`, and `FormSettings`.
4. **SEO, Metadata, Sitemap, Robots & JSON-LD (`src/payload.config.ts`, `src/lib/seo.ts`, `src/lib/jsonLd.ts`, `src/components/JsonLd.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/(frontend)/[[...segments]]/page.tsx`)**:
   - Configured `@payloadcms/plugin-seo` on `pages` and all 7 routed collections with `tabbedUI: true`, `generateTitle` (`"{title} | AB Tours UAE"`), `generateDescription`, `generateImage` (falling back to Branding `shareImage`), and an added `noindex` checkbox.
   - Added `generateMetadata` in `src/app/(frontend)/[[...segments]]/page.tsx` outputting title, description, canonical URL, Open Graph, Twitter cards, and `robots: { index: false, follow: false }` when `noindex` is ticked.
   - Added `src/app/sitemap.ts` (all published, indexable URLs with `lastModified`) and `src/app/robots.ts`.
   - Added JSON-LD output for `TravelAgency` (every page via `layout.tsx`), `BreadcrumbList` (inner pages), `FAQPage` (Emirate, Day Trip, Package, and FAQs pages), and `Article` (Travel Guides and Blog posts).
5. **Redirects (`src/payload.config.ts`, `src/hooks/createAutoRedirect.ts`, `src/app/(frontend)/[[...segments]]/page.tsx`)**:
   - Registered `@payloadcms/plugin-redirects` (`301` and `302`, Admin-only create/update/delete, Admin/Editor read).
   - Added `createAutoRedirect` (`afterChange`) on `pages` and all 7 routed collections to automatically create a `301` when a published document's slug or parent changes, removing loops and updating existing chains.
   - Updated `CatchAllPage` to check `redirects` via `getRedirectForPath(currentPath)` before calling `notFound()`.
6. **Analytics (`src/app/(frontend)/layout.tsx`, `src/content/globals.ts`)**:
   - Loads Google Tag Manager (`GTM-*`) or Google Analytics (`G-*`) via `next/script` only when `Site Settings -> analyticsId` is filled in.
7. **Database migration**:
   - Created `src/migrations/20261121_200833_phase_10_drafts_seo_redirects.ts` and regenerated `src/payload-types.ts`. No existing columns were renamed or dropped.

## Verification results
- `pnpm generate:types`: **Pass**
- `pnpm payload migrate:create phase_10_drafts_seo_redirects`: **Pass**
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass** (68 static/SSG pages plus `/api/preview`, `/api/exit-preview`, `/robots.txt`, and `/sitemap.xml`)

## How to run and test
1. **Scheduled publishing**: Set `CRON_SECRET` in `.env`, schedule a future publish in `/admin`, wait until that time, and run `pnpm jobs:run` while `pnpm dev` is running.
2. **Live preview**: Open any Page or Emirate in `/admin`, switch to the Live Preview tab, type in a heading or intro, and verify the preview updates across Mobile, Tablet, and Desktop breakpoints.
3. **Redirects**: Publish a Page or Emirate, change its slug, save, and visit the old URL to confirm a `301` redirect to the new URL.
4. **SEO, Sitemap, Robots & JSON-LD**: Check `/sitemap.xml`, `/robots.txt`, page `<head>` meta tags, and `<script type="application/ld+json">` on `/`, `/uae-experiences/dubai`, `/resources/faqs`, and a guide/blog post.

## Open question for AB Tours
- **Cookie consent banner**: Analytics (`next/script`) currently loads whenever `Site Settings -> analyticsId` is populated. Before entering a live GA/GTM ID, confirm with AB Tours whether a cookie consent banner is required for UAE/EU/UK visitors.

## Known gaps & deviations
- Static fallback data in `src/content/static/` remains active only when a CMS collection has 0 documents (removed after Phase 11 seed).
