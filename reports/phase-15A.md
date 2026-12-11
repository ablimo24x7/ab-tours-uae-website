# Phase 15A Report — Demo Feedback Fixes (Frontend)

## What was built

### 1–2. Attraction ticket & activity detail pages + listing cards
- Added `src/components/QuoteAside.tsx` (generalized from `PackageQuoteAside.tsx` with `interestedIn`, `priceNote`, and `showTravellers` props; `PackageQuoteAside.tsx` now wraps `QuoteAside`).
- Added `src/components/PriceTagIcon.tsx` (C7 tag icon for `.c7price`).
- Added `src/templates/ItemDetailTemplate.tsx` for both Attraction Tickets and Activities:
  - Hero with eyebrow (`Attraction Tickets · {Emirate}` / `Activities · {Emirate}`), title, optional variant lead, and breadcrumbs.
  - Two-column `.detail` layout with key facts (`.facts.c7facts`: Emirate, Ticket type / Option, Price), side-by-side `.inc.c7inc` boxes ("What's included" on `--tint-green` and "Ticket types" / "Options" on `--sand`), muted confirmation note, and sticky `QuoteAside` on the right.
  - Activity detail pages include a `"More in {Emirate}"` 3-card row below the detail section.
  - Preserves `FAQList` and `extraSections` (for activities), with **no** bottom `EnquiryBand`.
- Updated `src/app/(frontend)/[[...segments]]/page.tsx` to route both `activities` and `attraction-tickets` detail pages through `ItemDetailTemplate` (leaving `DayTripDetailTemplate` untouched for day trips).
- Updated listing cards in `src/components/GeneralBlockRenderer.tsx` (activities & tickets) and `src/templates/TicketsTemplate.tsx` to match C7 `itemCard`: tag `"Activity"` / `"Tickets"`, emirate as meta, no filler description, `.c7price` with `PriceTagIcon`, and `"See details →"` + `"Request a quote →"` actions.
- Added `.facts.c7facts`, `.c7price`, and responsive breakpoints in `src/app/(frontend)/styles/sections.css`.

### 3. UAE Packages: 2 missing packages
- Added **Adrenaline Emirates** (`adrenaline-emirates`) and **Adrenaline Northern Emirates** (`adrenaline-northern-emirates`) to `src/content/static/packages.ts` verbatim from `06 Multi-City Packages.docx` (sections 5 and 6).
- Created `scripts/add-missing-packages.ts`:
  - Supports `--dry-run` and `--allow-production`.
  - Creates only packages whose `slug` does not exist yet (never updates existing records), using client images from `E:\AB Group Planning\AB Tours UAE Website Content\Images\UAE Experiences\...` when available locally (with Unsplash fallback).
- Wired `scripts/add-missing-packages.ts --allow-production` into `scripts/build-vercel.mjs` behind `RUN_ADD_PACKAGES_ONCE=true`.
- Tested on dev:
  - `pnpm tsx scripts/add-missing-packages.ts --dry-run`:
    - `[dry-run] CREATE package: adrenaline-emirates (Adrenaline Emirates)`
    - `[dry-run] CREATE package: adrenaline-northern-emirates (Adrenaline Northern Emirates)`
    - `Done. created=2 skipped=0`
  - `pnpm tsx scripts/add-missing-packages.ts`:
    - `CREATED package: adrenaline-emirates`
    - `CREATED package: adrenaline-northern-emirates`
    - `Done. created=2 skipped=0`

### 4. International holidays: remove `longDescription`, add day-by-day accordion
- Removed `longDescription` from `src/collections/Destinations.ts`, `src/content/types.ts`, `src/content/cmsMappers.ts`, `src/content/static/destinations.ts`, `src/seed/index.ts`, `scripts/import-client-helpers.ts`, and `src/templates/DestinationDetailTemplate.tsx`.
- Added `days` array field (`title`, `details`, optional `image`) to `src/collections/Destinations.ts` and mapped it in `src/content/cmsMappers.ts`.
- Created `src/components/DestinationDaysAccordion.tsx` using `.faq` accordion styling (`<button aria-expanded>`, one row open at a time, all closed initially, `prefers-reduced-motion` support, hidden when `days` is empty) and rendered it in `src/templates/DestinationDetailTemplate.tsx`.
- Added `.faq-item`, `.faq-btn`, `.faq-panel`, and `prefers-reduced-motion` styles in `src/app/(frontend)/styles/base.css`.

### 5. Form success message: clear & editable in CMS
- Added `messages` group (`quoteSuccess`, `consultationSuccess`, `partnerSuccess`, `quickEnquirySuccess`, `errorMessage`) to `src/globals/FormSettings.ts` with default `"Thank you, {name}. We've received your request and our team will be in touch shortly."` (and updated `thankYouText` / `replyTimePromise` defaults to remove `'[response time]'`).
- Created `src/lib/formatEnquiryMessage.ts` supporting `{name}` interpolation and omitting reply time when `replyTimePromise` is empty or `'[response time]'`.
- Updated `src/app/api/enquiry/route.ts`, `src/lib/submitEnquiry.ts`, `src/content/globals.ts`, `src/components/ContactForms.tsx`, `src/components/EnquiryBand.tsx`, `src/components/QuoteAside.tsx`, and `src/components/QuoteDrawer.tsx` to use the configured messages for both toasts and inline success states.

### 6. Listing pages: search, dropdown filters, and sort by price
- Updated `src/lib/listingFilters.ts` (`FilterableItemMeta` now includes `title`, `description`, `priceAmount`).
- Rebuilt `src/components/FilterableListing.tsx` with a unified toolbar:
  - Case-insensitive search box (`q` URL param).
  - `<select>` dropdown per existing facet with `"All"` default.
  - Sort `<select>` (`recommended`, `price-asc`, `price-desc`, `name-asc` via `sort` URL param), placing `"Price on request"` (`priceAmount == null`) items last in both price orders.
  - Live `aria-live="polite"` count, `"Clear filters"`, and `"Show more"` pagination.
- Updated `src/templates/PackagesListTemplate.tsx` to wrap `PackageRows` in `FilterableListing` using `buildPackageFilters`.
- Added `.filter-toolbar`, `.filter-control`, `.filter-meta-row`, and `@media (max-width: 768px)` stacking styles in `src/app/(frontend)/styles/base.css`.

### Database migration
- Ran `pnpm generate:types` (succeeded).
- Created `src/migrations/20261211_121819_phase15a_destinations_days_and_form_messages.ts` via `pnpm migrate:create phase15a_destinations_days_and_form_messages`.
- Verified the migration `up()` only creates `destinations_days` / `_destinations_v_version_days`, adds `form_settings` message columns & defaults, and drops `long_description` / `version_long_description` (does not drop `media._objectkey`).

## Verification
- `pnpm lint`: passed (0 errors, 0 warnings).
- `pnpm typecheck` (`tsc --noEmit`): passed.

## Known gaps
- **Screenshots (1440 px & 375 px):** Not captured in this session because Chrome remote debugging (`DevToolsActivePort` at `C:\Users\anees\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`) was not active. Please inspect the updated pages in your browser with `pnpm dev` at `http://localhost:3000`:
  - `/uae-experiences/attraction-tickets/dubai-frame` and `/uae-experiences/activities/...`
  - `/uae-experiences/attraction-tickets` and `/uae-experiences/activities`
  - `/uae-experiences/uae-packages` (7 packages + toolbar)
  - `/international-holidays/cruises/cruises-arabian-gulf`
- **Production deploy notes:**
  - Set `RUN_ADD_PACKAGES_ONCE=true` on Vercel for the first deploy to create the 2 missing packages on live without overwriting existing records, then unset it afterwards.
  - The migration `20261211_121819_phase15a_destinations_days_and_form_messages` will run automatically during the Vercel build (`pnpm payload migrate`).

## Deviations from prompt
- None on feature scope. Only deviation is the missing browser screenshots noted under Known gaps above due to Chrome remote debugging not running in this environment.
