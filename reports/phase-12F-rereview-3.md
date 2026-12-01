# Re-review 3: commit `f31ba62` (menu links and Al Ain duplicate)

Reviewed on 1 Dec 2026 against `reports/phase-12F-rereview-2.md`.

**How I checked**
- Read the commit.
- Ran read-only SQL on the Neon `dev` database.
- Requested the main pages from the dev server and opened the homepage in the browser.
- Read `.next/dev/logs/next-development.log`.

## Verdict
- **12F data: pass.**
  - All three menus now match by page. UAE Experiences runs Dubai … Day Trips, UAE Packages, Activities, Attraction Tickets, and each link goes to the right page.
  - `al-ain-in-day` is deleted.
  - The record counts haven't changed since the last review, so the run created no new duplicates.
  - The Playwright server is stopped.
- **Site: fails.** Six listing pages return 500. This is a phase 12D bug, not 12F.

## Must fix before push

1. **Listing pages return 500.** Affected pages:
   - `/uae-experiences/day-trips`;
   - `/activities`;
   - `/uae-packages`;
   - `/attraction-tickets`;
   - `/international-holidays/easy-visa-destinations`;
   - `/cruises`, and the other style listings.

   The server log says:
   > Error: Attempted to call toFilterValue() from the server but toFilterValue is on the client.

   `toFilterValue` is defined in `src/components/FilterableListing.tsx`, which starts with `'use client'`. The server file `src/lib/listingFilters.ts` imports it and calls it.

   **Fix:** move `toFilterValue` into a plain file without `'use client'`, e.g. `src/lib/filterValue.ts`. Import it from there in both `FilterableListing.tsx` and `listingFilters.ts`.

   **Done when:** all the listings above return 200, with the filters working.

2. **The admin import map is out of date.** The log shows "PayloadComponent not found in importMap" for the SEO plugin's fields:
   - OverviewComponent;
   - MetaTitleComponent;
   - MetaDescriptionComponent;
   - MetaImageComponent;
   - PreviewComponent.

   `src/app/(payload)/admin/importMap.js` was last regenerated in phase 09, and it has no SEO plugin entries. So the SEO tab in the admin can't show its fields.

   **Fix:** run `pnpm payload generate:importmap` and commit the result.

## Minor
- The homepage console shows: "Encountered two children with the same key … bespoke-itineraries". Two links in one list (menu or footer) both point to Bespoke Itineraries. Use a unique key, or remove the duplicate link.

## Passed
These pages return 200:
- `/`
- `/uae-experiences/dubai`
- `/uae-experiences/day-trips/al-ain-oasis`
- `/about/company-profile`
- `/contact/request-a-quote`

The homepage `JSON.parse` error from earlier is gone.
