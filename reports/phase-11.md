# Phase 11 — Seed content from the prototype report

## What was built
1. **Idempotent seed script (`src/seed/index.ts`, `src/seed/pages.ts`, `src/seed/mediaHelper.ts`, `src/seed/richText.ts`)**:
   - **Media (`src/seed/mediaHelper.ts`)**: Downloads every Unsplash photo (`U(id, w)`) and Pexels video (`V(id)`) once into the `media` collection (cached by deterministic filename so re-runs do not duplicate assets), setting `alt`, `caption: "Replace with AB Tours content"`, and `credit: "Placeholder — Unsplash"` / `"Placeholder — Pexels"`.
   - **Collections (`_status: 'published'`)**:
     - 6 emirates, 8 day trips, 4 packages (with full day-by-day itineraries), 6 tickets;
     - 5 standard holiday styles + `bespoke-itineraries` (`variant: 'bespoke'`), with destinations linked in order;
     - 5 B2B services, 8 adventures;
     - 6 travel guides, 3 blog posts, all grouped FAQs;
     - 18 placeholder partners (6 per group, first 6 marked `showOnHomepage`), 6 placeholder testimonials.
   - **Globals**:
     - `branding` (empty logos so text fallback renders, plus default social share image), `header` (3 nav menus with intros, links, and photos), `footer` (4 columns + legal links), `contact-details` (placeholders), `site-settings`, `form-settings` (all option lists from the prototype; recipients left empty).
   - **Pages (`_status: 'published'`, with `parent` hierarchy)**:
     - Homepage with all 16 blocks in C6 order;
     - 5 section overview pages (`/uae-experiences`, `/international-holidays`, `/b2b-corporate`, `/about`, `/resources`);
     - List pages (`/uae-experiences/day-trips`, `/uae-experiences/multi-city-packages`, `/uae-experiences/attraction-tickets`, `/resources/travel-guides`, `/resources/blog`, `/resources/faqs`);
     - 4 About pages (`/about/company-profile`, `/about/why-ab-tours`, `/about/strategic-partners`, `/about/testimonials`);
     - Contact hub and 3 form pages (`/contact`, `/contact/request-a-quote`, `/contact/consultation-request`, `/contact/partner-enquiries`);
     - Legal pages (`/privacy-policy`, `/terms`).
   - **Users & safety guards**:
     - Creates Admin from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` (environment only, never hard-coded) and a development Editor from `SEED_EDITOR_EMAIL` / `SEED_EDITOR_PASSWORD` when `NODE_ENV !== 'production'`.
     - Supports `--reset` (blocked when `NODE_ENV=production`) and refuses to run in production unless `--allow-production` is passed.
   - Updated `.env.example` with `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, `SEED_EDITOR_EMAIL`, and `SEED_EDITOR_PASSWORD`.

## Verification results
- `pnpm lint`: **Pass**
- `pnpm typecheck`: **Pass**
- `pnpm seed`: **Pass** — all media assets downloaded/verified with 0 failures (`[seed] All media assets downloaded/verified successfully.`), and all collections, globals, and pages seeded.
- `pnpm build`: **Pass** (70 static/SSG pages generated against the seeded CMS database)

## How to run and test
1. Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` in `.env` if you want the seed script to create the initial Admin user.
2. Run `pnpm seed` (or `pnpm seed -- --reset` in development to wipe and re-seed).
3. Start `pnpm dev` and verify every route in the URL table renders with the seeded CMS content.

## Known gaps & deviations
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` were not set in `.env` during the automated seed run, so Admin user creation was skipped (existing users were untouched).
- All prototype media downloaded without failures; no text or media failed to seed.

## Fixes (review round)
- **Testimonials upsert key (`src/seed/index.ts`)**: Changed testimonial upsert from `name` (`[Name]` on all 6 placeholders) to `quote` (unique per testimonial). Re-ran `pnpm seed` on dev and confirmed 6 published testimonials in the database and on `/about/testimonials`.
- **Static fallbacks removed (`src/content/index.ts`, `src/app/(frontend)/[[...segments]]/page.tsx`, `src/lib/seo.ts`)**: Removed all `src/content/static/` imports and fallbacks from runtime loaders (`getPayload` errors now throw instead of silently returning prototype data; empty collections return `[]`), and removed static page/template fallbacks in `[[...segments]]/page.tsx` so missing or unpublished seeded Pages return 404. `src/content/static/` remains intact for `src/seed/`.
- **Homepage Bespoke card from CMS (`src/components/RenderBlocks.tsx`)**: Built the `holidayStylesFilter` block's Bespoke card from the `bespoke-itineraries` `holidayStyles` document (`title`, `shortLine || lead`, `heroImage`, `/international-holidays/bespoke-itineraries`) instead of `def.bespokeCard`.
- **Verification**: `pnpm lint`, `pnpm typecheck`, and `pnpm build` passed after all fixes.
