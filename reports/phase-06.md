# Phase 06 — Homepage report

## What was built
The homepage front end and all 16 homepage block components were already built in Phase 02A (`src/components/blocks/*`, `src/components/AdventuresRail.tsx`, `src/components/SiteShellContext.tsx`, `src/components/SaveHeartButton.tsx`, `src/components/QuoteDrawer.tsx`). In Phase 06, the CMS block layer was wired to those components without changing their visual design:

1. **CMS Homepage Block Normalization (`src/components/RenderBlocks.tsx`)**:
   - Connected all 16 homepage block types (`heroSlider`, `planBar`, `thingsToDo`, `packagesStack`, `adventuresRail`, `holidayStylesFilter`, `filmChapters`, `statement`, `emiratesRail`, `spinCompass`, `seasonCampaign`, `b2bAccordion`, `partnersStrip`, `momentsWall`, `guidesGrid`, `contactRows`) to read directly from Payload CMS `Page.layout` fields (`Media` uploads, `relationship` overrides for packages/adventures/holidayStyles/emirates/b2bServices/partners, `dateOptions`, `moods`, `photos` split into `topRow`/`bottomRow`, `settings.hidden`, `settings.anchorId`, `settings.theme`), falling back to the prototype defaults in `src/content/static/homepage.ts` only when optional CMS arrays or fields are empty.
   - Unknown block types fall back to `GeneralBlockRenderer` (and warn in development).
2. **Homepage Route (`src/app/(frontend)/[[...segments]]/page.tsx`)**:
   - Reads the `Page` with `isHomepage: true` via `getHomepagePageFromCMS()` and renders its `layout` blocks with live CMS collection data (`dayTrips`, `packages`, `adventures`, `holidayStyles`, `destinations`, `emirates`, `b2bServices`, `partners`, `guides`), falling back to `getHomepage()` when no Homepage `Page` exists yet.
3. **No schema changes**:
   - All 16 homepage block schemas were created in Phase 05 (`src/blocks/homepageBlocks.ts`), so no new database migration was needed.

## Verification results
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass** (64 static/SSG pages generated)

## How to run and test
1. Run `pnpm dev` and open `http://localhost:3000/`.
2. In `/admin`, create or edit a `Page` with `isHomepage` checked, add/reorder/hide any of the 16 homepage blocks, edit a heading or select specific items, save, and reload `/` to verify the CMS changes appear.
3. Verify all interactions: hero slider auto-advance/peek/pause/film scroll, Plan Bar -> Quote Drawer prefill, Things to Do mood chips + save hearts + LocalStorage toast + header `My trip (n)`, sticky Packages Stack, Adventures Rail hover/touch video + Add to my trip, Holiday Styles filter, Film Chapters 45% autoplay + 12s progress, Statement scroll reveal, Emirates Rail arrows/dots, Spin Compass 2.4s spin, Season Campaign bridge, B2B Accordion, Partners Strip, Moments Wall dual marquee, Guides Grid, and Contact Rows.

## Known gaps & deviations
- None for the homepage block wiring. Static prototype fallbacks in `src/content/static/` remain active only when a CMS collection has 0 documents (removed after Phase 11 seed).
