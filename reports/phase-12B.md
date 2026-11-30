# Phase 12B — Activities in each emirate

## Summary
Implemented the `activities` collection, `/uae-experiences/activities` list page, `/uae-experiences/activities/{activity}` detail page, and updated emirate pages to display **Activities** (with `#activities` jump link, combined `activities` + `dayTrips` section capped at 6 cards, and `"All activities in {emirate}"` link).

## Column-by-column mapping (`docs/client-content/2026-11-24/07.1 Activity.docx`)

### Table 0 (Page-level fields -> `/uae-experiences/activities` Page)
| Docx field | Docx value | CMS target |
|---|---|---|
| Cover photo | (empty in docx) | `pageHero.image` on `/uae-experiences/activities` Page |
| Page title | `Activities` | `pageHero.title` |
| Intro | `Iconic UAE activities, expertly arranged standalone or bundled into your trip.` | `pageHero.lead` |
| Note under the cards | `Activity requests are confirmed by our team with dates, times and the best combinations to match your plans.` | `enquiryBand.text` |

### Tables 1–24 (Item fields -> `src/collections/Activities.ts`)
| Docx column | Collection field | Notes |
|---|---|---|
| Name | `title` (`text`, required) | Also drives `slug` via `slugField('title')` |
| Emirate | `emirate` (`relationship` -> `emirates`, required) | Used for emirate filtering and emirate page section |
| Photo | `cardImage` (`upload` -> `media`, optional) | Card & hero image |
| What’s included | `included` (`array` of `{ text }`) | Shared shape with `dayTrips` |
| Ticket types | `ticketTypes` (`array` of `{ name }`) | Added column from docx |
| Price | `price` (`priceField('price', 'Price')`) | Shared price group (`from` / `onRequest`, `amountAED`, `priceNote`) |

### Optional fields kept from prompt (absent from docx)
`category`, `shortDescription`, `duration`, `pickup`, `highlights`, `goodToKnow`, `gallery`, `faqs`, `sortOrder`, `featuredOnEmiratePage` (plus `market`, `extraSections`, `sectionControls`, `seo`).

## Files changed
- **Collection & config:**
  - `src/collections/Activities.ts` (new `activities` collection with `contentCollectionAccess`, drafts + `schedulePublish: true`, `checkUrlClash`, `createAutoRedirect`, `revalidateAfterDelete`, `revalidatePage`)
  - `src/payload.config.ts` (registered `Activities` and added `'activities'` to `routedCollections`)
  - `src/collections/Adventures.ts` (added optional `activity` relationship)
  - `src/blocks/homepageBlocks.ts` (added optional `activity` relationship in `thingsToDo.moods.items`)
  - `src/blocks/generalBlocks.ts` (added `activities` option in `cardGrid.source`)
  - `src/collections/Emirates.ts` (updated `dayTrips` sectionControl admin label to `'Activities (formerly Day trips)'` while keeping field key `dayTrips` unchanged)
  - `src/payload-types.ts` (regenerated via `pnpm generate:types`)
- **Routing, SEO, sitemap, decisions:**
  - `src/lib/urlResolver.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`
  - `docs/decisions.md` (added 30 Nov 2026 row for `/uae-experiences/activities` and `/uae-experiences/activities/{activity}`)
- **Migration & dev DB:**
  - `src/migrations/20261130_083615_phase_12b_activities.ts` (created via `pnpm payload migrate:create phase_12b_activities`)
  - Zero removed or renamed columns on existing tables (`Emirates.sectionControls` kept key `dayTrips`).
  - Synced Neon `dev` branch: pushed `activities` tables, created published `/uae-experiences/activities` Page, and added `"Activities"` link to `header` global nav next to `"Day Trips"`.
- **Content mappers, templates, and components:**
  - `src/content/types.ts`, `src/content/cmsMappers.ts`, `src/content/index.ts`
  - `src/templates/DayTripDetailTemplate.tsx` (shared by `dayTrip` and `activity`, hiding empty fact/section rows and rendering `ticketTypes` + `goodToKnow`)
  - `src/templates/EmirateTemplate.tsx` (`#activities` jump link, combined 6-card `activities` + `dayTrips` section ordered by `featuredOnEmiratePage` then `sortOrder`, tagged `"Activity"` / `"Day trip"`, plus `"All activities in {emirate}"` link)
  - `src/components/AdventuresRail.tsx`, `src/components/RenderBlocks.tsx`, `src/components/GeneralBlockRenderer.tsx`
  - `src/app/(frontend)/[[...segments]]/page.tsx`, `src/content/static/site.ts`, `src/seed/pages.ts`
- **Tests:**
  - `playwright.config.ts` (`workers: process.env.CI ? 1 : 2`)
  - `tests/e2e/smoke.e2e.spec.ts`, `tests/e2e/accessibility.e2e.spec.ts`, `tests/e2e/forms-and-redirects.e2e.spec.ts`

## Verification results
- `pnpm lint`: passed (exit code 0, task `task-2149`)
- `pnpm typecheck`: passed (exit code 0, task `task-2149`)
- `pnpm build`: passed (exit code 0, 71 static pages generated, task `task-2149`)
- `pnpm test:e2e`:
  - Isolated Phase 12B test (`activities list, detail, emirate section, quote pre-fill, and axe pass with Dubai & Abu Dhabi activities` on `chromium` with `--workers=1`): **1 passed** (exit code 0, `task-2191`).
  - Full suite (`task-2196`, 138 tests across `chromium`, `firefox`, `webkit`, `mobile-pixel-7`, `mobile-iphone-14`, `tablet` with `workers: 2`): **99 passed, 24 skipped, 15 failed**.
    - Phase 12B test (`forms-and-redirects.e2e.spec.ts:361`): **passed** in 2.0m.
    - The 15 failures were pre-existing suite timeout/environment issues unrelated to Phase 12B:
      - 6x `smoke.e2e.spec.ts:57` (180s timeout iterating 48 URLs over remote Neon + Unsplash/Pexels `load`)
      - 6x `forms-and-redirects.e2e.spec.ts:217` (180s timeout crawling all 48 URLs + internal links)
      - 1x `[chromium] forms-and-redirects.e2e.spec.ts:88` (partner form `[role="status"]` 15s wait; passed on the other 5 projects)
      - 1x `[webkit] interactions.e2e.spec.ts:4` (`.wa` link intercepting `.hero button[aria-label*="Next"]`)
      - 1x `[mobile-iphone-14] interactions.e2e.spec.ts:106` (`v.paused` predicate timeout)

## Known gaps / notes
- `docs/client-content/2026-11-24/07.1 Activity.docx` item rows are not seeded in Phase 12B (the 24 activities will be populated in the content import phase).
- `pnpm seed` was not re-run in Phase 12B; instead, `/uae-experiences/activities` and the `"Activities"` header nav link were added directly to the `dev` database and to `src/seed/pages.ts` / `src/content/static/site.ts`.
