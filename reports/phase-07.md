# Phase 07 — UAE Experiences templates report

## What was built
The UAE Experiences templates were already scaffolded in Phase 02A and extracted to `src/templates/` during the Phase 05 fixes. In Phase 07, they were wired to all CMS `sectionControls`, `extraSections`, and template rules:

1. **Types & CMS Mappers (`src/content/types.ts`, `src/content/cmsMappers.ts`)**:
   - Added `SectionControlItem` and `ExtraSectionBlock` to `EmirateItem`, `DayTripItem`, and `PackageItem`, plus `storyHeading`, `enquiryBandHeading` on `EmirateItem` and `pdfUrl` on `PackageItem`.
   - Added `mapSectionControls()` and `mapExtraSections()` in `src/content/cmsMappers.ts` and wired them into `mapEmirate`, `mapDayTrip`, and `mapPackage`.
2. **Emirate template (`src/templates/EmirateTemplate.tsx`)**:
   - Wired `sectionControls` (`story`, `adventures`, `dayTrips`, `packages`, `tickets`, `goodToKnow`, `faqs`, `enquiryBand`) to support hiding any default section and overriding headings/intros (plus `storyHeading` and `enquiryBandHeading`).
   - Enforced showing the Adventures rail only when `adventures.length >= 2`.
   - Sticky jump bar links only appear when their corresponding section has content and is not hidden.
   - Added `extraSections` rendering at the end of the page via `GeneralBlockRenderer`.
3. **Day trip detail template (`src/templates/DayTripDetailTemplate.tsx`)**:
   - Wired `sectionControls` (`keyFacts`, `highlightsAndIncluded`, `gallery`, `faqs`, `enquiryBand`) and `extraSections` rendering via `GeneralBlockRenderer`.
4. **Package detail template (`src/templates/PackageDetailTemplate.tsx`)**:
   - Wired `sectionControls` (`summary`, `itinerary`, `included`, `faqs`) and `extraSections` rendering via `GeneralBlockRenderer`.
   - Added optional itinerary PDF download button (`pkg.pdfUrl`) when an `itineraryPdf` file is attached in the CMS.
5. **General `cardGrid` block (`src/components/GeneralBlockRenderer.tsx`)**:
   - Avoids wrapping non-linked ticket cards in `<Link href="#">` and respects `emirateFilter` on `dayTrips` and `tickets` card grids.
6. **Catch-all resolver (`src/app/(frontend)/[[...segments]]/page.tsx`)**:
   - Passes `generalData` to `EmirateTemplate`, `DayTripDetailTemplate`, and `PackageDetailTemplate` when `extraSections` is non-empty.

## Verification results
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass** (64 static/SSG pages generated)

## How to run and test
1. Run `pnpm dev` and check `/uae-experiences/dubai` (and other emirates), `/uae-experiences/day-trips`, `/uae-experiences/day-trips/{trip}`, `/uae-experiences/multi-city-packages`, `/uae-experiences/multi-city-packages/{package}`, and `/uae-experiences/attraction-tickets` at 1440, 768, and 375 px.
2. In `/admin`, edit an Emirate, Day Trip, or Package: hide a section or override a heading in `sectionControls`, add an `extraSections` block, save, and verify the public page reflects the changes.
3. On an Emirate with fewer than 2 adventures, confirm the Adventures rail is hidden; on a Package with an `itineraryPdf`, confirm the download button appears.

## Known gaps & deviations
- Static fallback data in `src/content/static/` remains active only when a CMS collection has 0 documents (removed after Phase 11 seed).

## Phase 07 review fixes
1. **Dev server 500 with CMS content (corrected in Phase 08 review)**:
   - The real cause of the dev-server 500 was `FALLBACK_IMAGE` in `src/content/cmsMappers.ts` pointing to `/images/placeholders/uae-landscape.jpg` when a CMS item had no uploaded photo: `public/images/placeholders/uae-landscape.jpg` did not exist and `next.config.ts` `images.localPatterns` only allowed `/api/media/file/**`, causing `next/image` to throw in dev.
   - Fixed by creating the 1600 × 1200 brand cream/sand placeholder at `public/images/placeholders/uae-landscape.jpg` and adding `{ pathname: '/images/**' }` to `images.localPatterns` in `next.config.ts`.
2. **Section controls scoped to template support (`src/fields/sectionControls.ts` & collections)**:
   - Updated `SectionControlSpec` to support `heading?: boolean` and `intro?: boolean` flags.
   - Scoped `sectionControlsField` on `Emirates`, `DayTrips`, `Packages`, `B2BServices`, and `HolidayStyles` so each section only exposes the overrides the template actually renders (e.g. Hide-only for `goodToKnow`, `keyFacts`, `highlightsAndIncluded`, `gallery`, `summary`, `itinerary`, `included`).
   - Created migration `src/migrations/20261121_185121_section_controls_scope.ts` and regenerated `src/payload-types.ts`.
