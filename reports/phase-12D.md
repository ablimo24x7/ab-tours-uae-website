# Phase 12D — Filter bar on long listings

## Summary
Added a client-side filter bar (`FilterableListing`) directly below the page hero on long listings, styled with existing C6 `.chips` / `.chips button` / `.chips button.on` and `.btn-line` controls, with URL query-string sync, `"Showing X of Y"` `aria-live="polite"` count, `"Nothing matches these filters"` + `"Clear filters"` empty state, 12-item `"Show more"` pagination (keeping all items in the HTML DOM), no-JS progressive enhancement (bar hidden and all items shown when JS is off), and mobile horizontal chip scrolling.

## Pages & filters wired
| Page | Filters | Source / Template |
|---|---|---|
| `/uae-experiences/activities` | Emirate, Category | `GeneralBlockRenderer` (`cardGrid` `source: 'activities'`) + `buildActivityFilters` |
| `/uae-experiences/day-trips` | Emirate | `GeneralBlockRenderer` (`cardGrid` `source: 'dayTrips'`) & `DayTripsListTemplate` + `buildDayTripFilters` |
| `/uae-experiences/uae-packages` | Emirate (route contains it), Style, Length (`1–3 days`, `4–6 days`, `7+ days`) | `GeneralBlockRenderer` (`packageRows`) + `buildPackageFilters` |
| `/uae-experiences/attraction-tickets` | Emirate | `GeneralBlockRenderer` (`cardGrid` `source: 'tickets'`) & `TicketsTemplate` + `buildTicketFilters` |
| `/international-holidays/{style}` | Region (`Destinations.region`), Best season (`Destinations.bestSeason`) | `HolidayStyleTemplate` + `buildDestinationFilters` |

## Files changed
- **Schema & types:**
  - `src/collections/Destinations.ts` (added optional `region` select field)
  - `src/blocks/generalBlocks.ts` (added `showFilters` checkbox, default `true`, to `CardGridBlockConfig` and `PackageRowsBlockConfig`)
  - `src/collections/HolidayStyles.ts` (added `showFilters` checkbox, default `true`, for standard holiday style pages)
  - `src/payload-types.ts` (regenerated via `pnpm generate:types`)
  - `src/migrations/20261130_130654_phase_12d_filter_bar.ts` (created via `pnpm payload migrate:create phase_12d_filter_bar`)
- **Filter bar & integration:**
  - `src/components/FilterableListing.tsx` (new client wrapper using `useSyncExternalStore` for progressive enhancement, `URLSearchParams` + `window.history.replaceState` to preserve keyboard focus, `aria-pressed` chips, `aria-live="polite"` count, empty state, and 12-item `"Show more"` pagination)
  - `src/lib/listingFilters.ts` (shared option builders for activities, day trips, tickets, packages, and destinations; only options present on the page are shown)
  - `src/app/(frontend)/styles/base.css` (added `.filter-bar`, `.filter-row`, `.filter-label`, `.filter-count`, `.filter-empty`, `.filter-more`, `[hidden]` display rule, and mobile horizontal chip scroll at `<= 768px`)
  - `src/content/types.ts`, `src/content/cmsMappers.ts`
  - `src/components/GeneralBlockRenderer.tsx`, `src/templates/HolidayStyleTemplate.tsx`, `src/templates/DayTripsListTemplate.tsx`, `src/templates/TicketsTemplate.tsx`
- **Verification script:**
  - `scripts/verify-12d.ts` (pushed Phase 12D schema to Neon `dev`, created 20 temporary activities across Dubai/Abu Dhabi and 4 categories, verified `20` published activities, and deleted all 20 temporary items in `finally`).

## Verification
- `pnpm lint`: passed (exit code 0, `task-2568`)
- `pnpm typecheck`: passed (exit code 0, `task-2568`)
- `pnpm build`: passed (exit code 0, 71 static pages generated, `task-2585`)
- `pnpm exec tsx scripts/verify-12d.ts`: passed (exit code 0, `task-2577` — created and cleaned up 20 temporary activities)
- **Automated E2E tests:** Not written, changed, or run in Phase 12D per the 30 Nov 2026 rule.
