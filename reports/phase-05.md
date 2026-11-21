# Phase 05 — Page builder, blocks and routing report

## What was built

### 1. `pages` collection (`src/collections/Pages.ts`)
- Grouped under `"Pages"` in `/admin`, using `contentCollectionAccess` (`read: () => true`, `create: isAdminOrEditor`, `update: isAdminOrEditor`, `delete: isAdmin`).
- Fields: `title`, `slug` (auto-suggested from title), `parent` + `breadcrumbs` (via `@payloadcms/plugin-nested-docs`), `isHomepage` (Admin-only via `adminFieldOnly`, single-homepage enforced), `layout` (`blocks` field with all 34 blocks), and `market` (hidden `'UAE'`).
- Hooks: `beforeValidate: [checkUrlClash]`, `afterChange: [revalidatePage]`.

### 2. Block library (`src/blocks/`)
Every block includes `settings` (`src/fields/blockSettings.ts`: `hidden`, `anchorId`, and `theme` where applicable) and prototype defaults.

**Homepage blocks (`src/blocks/homepageBlocks.ts`):**
1. `heroSlider`: `settings`, `slides[]` (`locationLabel`, `headline`, `video`, `fallbackImage`), `filmButtonLabel`, `filmAnchorId`
2. `planBar`: `settings`, `exploreLabel`, `datesLabel`, `submitLabel`, `dateOptions[]`
3. `thingsToDo`: `settings`, `eyebrow`, `heading`, `intro`, `linkLabel`, `linkHref`, `allLabel`, `moods[]` (`name`, `line`, `iconKey`, `items[]` with `title`, `emirate`, `image`, `link`)
4. `packagesStack`: `settings`, `eyebrow`, `heading`, `intro`, `linkLabel`, `linkHref`, `packages` (relation)
5. `adventuresRail`: `settings` (with theme), `eyebrow`, `heading`, `intro`, `source` (`all`/`emirate`/`selected`), `emirate`, `selectedAdventures`
6. `holidayStylesFilter`: `settings`, `eyebrow`, `heading`, `intro`, `linkLabel`, `linkHref`, `holidayStyles` (relation)
7. `filmChapters`: `settings`, `eyebrow`, `heading`, `intro`, `chapters[]` (`name`, `place`, `video`, `poster`)
8. `statement`: `settings`, `eyebrow`, `prefixText`, `highlightedPhrase`, `suffixText`
9. `emiratesRail`: `settings`, `eyebrow`, `heading`, `intro`, `emirates` (relation)
10. `spinCompass`: `settings`, `eyebrow`, `heading`, `line`, `buttonLabel`
11. `seasonCampaign`: `settings`, `tag`, `headlinePrefix`, `headlineHighlight`, `text`, `quickLinks[]`, `buttonLabel`, `quoteItem`, `backgroundImage`, `bridgeToDark`
12. `b2bAccordion`: `settings`, `eyebrow`, `heading`, `intro`, `services` (relation)
13. `partnersStrip`: `settings`, `label`, `partners` (relation)
14. `momentsWall`: `settings`, `hashtag`, `heading`, `intro`, `photos[]` (`image`, `caption`)
15. `guidesGrid`: `settings`, `eyebrow`, `heading`, `linkLabel`, `linkHref`, `count`
16. `contactRows`: `settings`, `eyebrow`, `headingPrefix`, `headingHighlight`, `rows[]` (`title`, `line`, `href`)

**General blocks (`src/blocks/generalBlocks.ts`, also wired into `extraSectionsField`):**
1. `pageHero`: `settings`, `image`, `video`, `eyebrow`, `title`, `lead`, `showBreadcrumbs`, `buttons[]` (`label`, `link`, `quoteItem`, `variant`)
2. `plainHero`: `settings`, `eyebrow`, `title`, `lead`
3. `linkCards`: `settings`, `eyebrow`, `heading`, `showChildPagesAutomatically`, `cards[]` (`eyebrow`, `title`, `description`, `link`)
4. `cardGrid`: `settings`, `eyebrow`, `heading`, `source` (`dayTrips`/`tickets`/`guides`/`destinations`/`packages`/`manual`), `emirateFilter`, `cardStyle`, `manualCards[]`, `noteBelow`
5. `packageRows`: `settings`, `heading`, `packages` (relation)
6. `editorialTextImage` (`dbName: 'ed_txt_img'`): `settings`, `heading`, `body` (richText), `list[]`, `image`, `buttonLabel`, `buttonLink`, `downloadFile`
7. `steps`: `settings` (with theme), `heading`, `steps[]` (`name`, `line`)
8. `keyFacts`: `settings`, `facts[]` (`label`, `value`, max 4)
9. `numberedCards`: `settings`, `cards[]` (`title`, `description`)
10. `logoGrid`: `settings`, `groupByType`, `partners` (relation), `buttonLabel`, `buttonLink`
11. `testimonialsGrid`: `settings`, `testimonials` (relation)
12. `blogList`: `settings`, `posts` (relation)
13. `faqGroups`: `settings`, `selectedFaqs` (relation)
14. `enquiryBand`: `settings`, `heading`, `text`, `defaultInterest`
15. `contactCards`: `settings`, `cards[]` (`title`, `description`, `linkLabel`, `link`, `colour`)
16. `richText`: `settings`, `body` (richText)
17. `form`: `settings`, `formType` (`quote`/`consultation`/`partner`)
18. `adventures`: `settings` (with theme), `heading`, `emirate` (relation)

### 3. Routing, URL clash prevention & revalidation
- **Catch-all route (`src/app/(frontend)/[[...segments]]/page.tsx`)**: Replaced all per-route page files. Resolves `/` (homepage `Page` or static fallback), nested `pages` by full path, typed routes (`/uae-experiences/{emirate}`, `/uae-experiences/day-trips/{trip}`, `/uae-experiences/multi-city-packages/{package}`, `/international-holidays/{style}`, `/b2b-corporate/{service}`, `/resources/travel-guides/{guide}`, `/resources/blog/{post}`, plus overviews/contact/legal), and `notFound()` for unknown URLs.
- **URL clash prevention (`src/hooks/checkUrlClash.ts`, `src/lib/urlResolver.ts`)**: `beforeValidate` hook on `pages` and all 7 routed collections blocks saving a document whose URL already belongs to another page or routed item, and enforces a single `isHomepage` page.
- **On-demand revalidation (`src/hooks/revalidatePage.ts`)**: `afterChange` hook calls `revalidatePath` on the computed URL and `/`.
- **`linkField` (`src/fields/link.ts`)**: Added polymorphic `reference` relationship to `pages` and all routed collections.

### 4. Database migration
- Created `src/migrations/20261121_092237_phase_05_pages_and_blocks.ts` and regenerated `src/payload-types.ts`.

## Verification results
- `pnpm generate:types`: **Pass**
- `pnpm payload migrate:create phase_05_pages_and_blocks`: **Pass**
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass** (64 static/SSG paths built through `/[[...segments]]`)

## Known gaps & deviations
- `GeneralBlockRenderer` currently renders rich text paragraphs directly; full Lexical node serialization (headings, lists, links, inline uploads) will be polished in Phases 07–08.
- Static fallback data in `src/content/static/` is still used **only when a CMS collection has `totalDocs === 0`**; those fallbacks will be removed after the Phase 11 seed.

## Phase 05 review fixes
1. **Typed content from the CMS (`src/content/index.ts`, `src/content/cmsMappers.ts`)**:
   - Converted all collection loaders (`getEmirates`, `getEmirate`, `getDayTrips`, `getDayTrip`, `getPackages`, `getPackage`, `getTickets`, `getAdventures`, `getHolidayStyles`, `getHolidayStyle`, `getDestinations`, `getB2BServices`, `getB2BService`, `getGuides`, `getGuide`, `getBlogPosts`, `getBlogPost`, `getFAQGroups`, `getPartners`, `getHomepagePartners`, `getTestimonials`) to `async` functions reading from Payload Local API (`payload.find` with `overrideAccess: true`).
   - Added typed mappers in `src/content/cmsMappers.ts` mapping Payload documents (including Lexical richText, media assets, prices, and ordered `holidayStyles.destinations`) to `src/content/types.ts` interfaces.
   - `src/content/static/` is used strictly as a fallback when `totalDocs === 0` for that collection.
2. **Revalidation (`src/hooks/revalidatePage.ts` & all content collections)**:
   - Updated `revalidatePage` (`afterChange`) and added `revalidateAfterDelete` (`afterDelete`) to call `revalidatePath('/', 'layout')` as well as revalidating both the current and `previousDoc` URLs when a slug or parent changes.
   - Attached both hooks to `Pages`, `Emirates`, `DayTrips`, `Packages`, `HolidayStyles`, `B2BServices`, `Guides`, `BlogPosts`, `Tickets`, `Destinations`, `Adventures`, `Partners`, `Testimonials`, and `FAQs`.
3. **Split catch-all route (`src/templates/` & `src/app/(frontend)/[[...segments]]/page.tsx`)**:
   - Extracted all inline JSX templates into `src/templates/` (`EmirateTemplate.tsx`, `DayTripsListTemplate.tsx`, `DayTripDetailTemplate.tsx`, `PackagesListTemplate.tsx`, `PackageDetailTemplate.tsx`, `TicketsTemplate.tsx`, `HolidayStyleTemplate.tsx`, `BespokeTemplate.tsx`, `B2BServiceTemplate.tsx`, `AboutTemplates.tsx`, `ResourcesTemplates.tsx`, `ContactAndLegalTemplates.tsx`).
   - Refactored `src/app/(frontend)/[[...segments]]/page.tsx` to act solely as the async route resolver.
4. **Fix verification**:
   - `pnpm lint`: **Pass** (0 errors, 0 warnings)
   - `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
   - `pnpm build`: **Pass** (64 static/SSG pages generated)

