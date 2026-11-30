# Phase 12C — Show every form field + 12A/12B review fixes

## Summary
Added detail pages for **Attraction Tickets** (`/uae-experiences/attraction-tickets/{ticket}`) and **International Destinations** (`/international-holidays/{style}/{destination}`), rendered prices and item-specific duration/facts on cards using the shared `PriceDisplay` component, added optional `details` paragraphs for Emirate "Good to know" tiles, enforced `maxLength` limits with admin descriptions on card/tile/list fields, and applied all fixes from `reports/phase-12A-12B-review.md`.

## Form field -> page and section (Forms 04, 05, 07, 08)

| Form | Field | Page | Section |
|---|---|---|---|
| **04 Emirate pages** | `bestTime`, `gettingThere`, `visaNote`, `transfers` (short tile values) | `/uae-experiences/{emirate}` | `#know` — 4 C6 fact tiles (`Best time`, `Getting there`, `Visa`, `Transfers`) |
| **04 Emirate pages** | `bestTimeDetails`, `gettingThereDetails`, `visaNoteDetails`, `transfersDetails` | `/uae-experiences/{emirate}` | `#know` — `"More about visiting {emirate}"` editorial block below tiles (shown only when filled) |
| **05 Day trips** | `durationAndTransport` | `/uae-experiences/day-trips`, `/uae-experiences/{emirate}`, `/uae-experiences/day-trips/{trip}` | Card `meta` line + Detail key facts |
| **05 Day trips** | `pickup`, `highlights`, `included`, `price`, `gallery` | `/uae-experiences/day-trips/{trip}` (and `price` on day-trip cards) | Key facts, Highlights & Included boxes, Gallery, and card `meta` line (`PriceDisplay`) |
| **07 Attraction tickets** | `whatsIncluded` | `/uae-experiences/attraction-tickets/{ticket}` | `"What’s included"` box (`inc rv`) |
| **07 Attraction tickets** | `ticketTypes` (name & description) | `/uae-experiences/attraction-tickets/{ticket}` | `"Ticket types"` box (`inc rv`, package "Included" style) |
| **07 Attraction tickets** | `price` | `/uae-experiences/attraction-tickets`, `/uae-experiences/{emirate}`, `/uae-experiences/attraction-tickets/{ticket}` | Card `meta` line (`PriceDisplay`) + Detail key facts |
| **08 International holidays** | `shortDescription` | `/international-holidays/{style}`, `/international-holidays/{style}/{destination}` | Destination card `<p>` + Detail hero lead |
| **08 International holidays** | `longDescription` | `/international-holidays/{style}/{destination}` | Editorial description above key facts |
| **08 International holidays** | `bestSeason`, `visaNote` | `/international-holidays/{style}/{destination}` | Key facts tiles |
| **08 International holidays** | `price` | `/international-holidays/{style}`, `/international-holidays/{style}/{destination}` | Card `meta` line (`PriceDisplay`, falling back to `style.cardNote` when unset) + Detail key facts |
| **08 International holidays** | `included` | `/international-holidays/{style}/{destination}` | `"What’s included"` box (`inc rv`) |
| **08 International holidays** | `gallery` | `/international-holidays/{style}/{destination}` | Gallery grid below `"What’s included"` |

## Text limits (`maxLength`) & seed/test check
Added `maxLength` + admin descriptions across card/tile/list fields:
- **Card titles (50 chars):** `Tickets.name`, `Destinations.name`, `Emirates.name`, `DayTrips.title`, `Activities.title`, `Packages.title`, `Adventures.title`, `HolidayStyles.title`, `B2BServices.title`, `Guides.title`, `BlogPosts.title`.
- **One-line intros & short descriptions (90 chars):** `Emirates.intro`, `DayTrips.shortDescription`, `Activities.shortDescription`, `Destinations.shortDescription`, `Packages.intro`, `Adventures.description`, `HolidayStyles.intro`, `Guides.intro`, `BlogPosts.summary`.
- **Fact tile values (40 chars):** `Emirates.bestTime`, `Emirates.gettingThere`, `Emirates.visaNote`, `Emirates.transfers` (with `"Short value for the tile, up to 40 characters. Put longer text in Details."`), `DayTrips.durationAndTransport`, `DayTrips.pickup`, `Activities.duration`, `Activities.pickup`, `Destinations.bestSeason`, `Destinations.visaNote`.
- **List items (80 chars):** `DayTrips` (`highlights`, `included`), `Activities` (`highlights`, `included`, `goodToKnow`), `Tickets.whatsIncluded`, `Destinations.included`, `Packages` (`included`, `shapedAroundYou`), `B2BServices.whatWeHandle` (and `50` chars on `ticketTypes[].name`).

Checked all static seed data with `pnpm exec tsx scripts/check-text-limits.ts` (exit code 0):
- **1 seed field over limit:** `DayTrip(mangroves-by-kayak).pickupNote` is **42 > 40** characters (`"Hotel pickup in Dubai or Northern Emirates"`). All other seed fields and test fixtures are within their limits.

## 12A & 12B review fixes applied
1. **Homepage package panels link:** Updated `src/components/blocks/PackagesStackBlock.tsx` from `/uae-experiences/multi-city-packages/${pkg.slug}` to `/uae-experiences/uae-packages/${pkg.slug}`.
2. **Permanent redirects in `next.config.ts`:** Added `redirects()` (`permanent: true`) for `/uae-experiences/multi-city-packages` -> `/uae-experiences/uae-packages` and `/uae-experiences/multi-city-packages/:slug` -> `/uae-experiences/uae-packages/:slug`.
3. **Header menu (`Activities`):** Ordered `"Activities"` right after `"Day Trips"` in `src/content/static/site.ts` and synced the `header` global in Neon `dev`.
4. **UAE Experiences overview page:** Synced `/uae-experiences` in Neon `dev` via `scripts/sync-dev-12c.ts` so the `"Activities"` card appears next to `"Day Trips"`.
5. **Test cleanup:** Deleted the 4 leftover `"Test ..."` activities from Neon `dev` and added `test.afterAll` cleanup to `tests/e2e/forms-and-redirects.e2e.spec.ts`.
6. **Split 180s whole-site E2E loops:** Split `tests/e2e/smoke.e2e.spec.ts` and `tests/e2e/forms-and-redirects.e2e.spec.ts` into one test per URL.

## Migration & decisions
- Created `src/migrations/20261130_115040_phase_12c_tickets_destinations_details.ts` (adds `tickets.slug`, `tickets_rels` for FAQs, `destinations.slug`, `destinations.long_description`, `destinations_gallery`, and `emirates.*_details`, with SQL backfill of `slug` from `name` before unique indexes). Zero existing columns were removed or renamed.
- Added 30 Nov 2026 row to `docs/decisions.md` for `/uae-experiences/attraction-tickets/{ticket}` and `/international-holidays/{style}/{destination}`.

## Verification
- `pnpm lint`: passed (exit code 0, `task-2473`)
- `pnpm typecheck`: passed (exit code 0, `task-2473`)
- `pnpm build`: passed (exit code 0, 71 static pages generated, `task-2473`)
- Targeted Chromium Playwright suite (`pnpm test:e2e -- --project=chromium --workers=1 -g "Phase 12C|activities list, detail|old multi-city-packages URLs redirect"`, `task-2488`): **5 passed** (exit code 0):
  1. `old multi-city-packages URLs redirect permanently to uae-packages` (38ms)
  2. `activities list, detail, emirate section, quote pre-fill, and axe pass with Dubai & Abu Dhabi activities` (4.0m)
  3. `Phase 12C: ticket detail page, card link, and axe` (1.1m)
  4. `Phase 12C: destination detail page, card link, wrong-style 404, and axe` (1.0m)
  5. `Phase 12C: emirate Good to know details show only when filled` (2.1m)
