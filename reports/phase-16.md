# Phase 16 Report — Holiday & Day Trip Detail Pages (C7 Layout)

## What was built

### 1. Holiday destination pages (`src/templates/DestinationDetailTemplate.tsx`)
- **Hero:** Renders `eyebrow={style.title}`, `title={destination.name}`, and breadcrumbs with **no lead text** (moving `shortDescription` into the body).
- **Two-column `.wrap.detail` layout:**
  - **Left column:**
    - Key facts (`.facts.c7facts` with `--n` set to the visible fact count):
      - **Cruises (`style.slug === 'cruises'`):** `Length` (`tripLength`), `Sailing dates` (`bestSeason`), `Price` (`PriceDisplay`).
      - **All other styles:** `Length` (`tripLength`), `Region` (`region`), `Price` (`PriceDisplay`).
      - Never renders `"Best season"` or `"Visa note"`.
    - `Ornament` + `shortDescription` (`marginTop: 34px`, paragraph `fontSize: 18px`, `color: #3C4A66`, `maxWidth: 680px`, `marginTop: 20px`).
    - `"What's included"` (`h3`, `marginTop: 30px`) with `ul.c7icons` and C7 `ICONS` SVG mapping (`hotel accommodation`, `breakfast`, `transfers`, `sightseeing`, `travel insurance`, and circle fallback), replacing the old green `.inc` box.
    - `DestinationDaysAccordion` rendered **inside the left column** after "What's included" (still hidden when `days` is empty).
    - `gallery` rendered in the left column after the days accordion.
  - **Right column:** Reuses `<QuoteAside interestedIn={`${style.title}: ${destination.name}`} price={price} />`.
- **"More {style}" section:**
  - Extracted `src/components/DestinationCard.tsx` from `HolidayStyleTemplate.tsx` (without changing listing card markup) and updated `HolidayStyleTemplate.tsx` to use it.
  - Updated `src/app/(frontend)/[[...segments]]/page.tsx` to load up to 3 other destinations in the same style and pass them as `moreDestinations`.
  - Renders `<section className="pad-s">` with `"More {style.title.toLowerCase()}"`, `"See all →"` link to `/international-holidays/${style.slug}`, and 3 `DestinationCard`s.
- **Removed bottom `EnquiryBand`** from `DestinationDetailTemplate.tsx`.
- Added `.c7icons` CSS from C7 lines 871–874 to `src/app/(frontend)/styles/sections.css`.

### 2. Holiday listing filter (`src/lib/listingFilters.ts`)
- Removed the `"Best season"` (`season`) facet from `buildDestinationFilters`, leaving only **Region** and **Length**.

### 3. Admin label (`src/collections/Destinations.ts`)
- Updated `bestSeason` field label to `"Sailing dates (cruises only)"` and description to `"Shown as 'Sailing dates' on cruise pages. Not shown for other holiday styles."`.
- Same field name (`bestSeason`), no schema change, no migration (`git diff --stat src/migrations` is empty).

### 4. Day trip pages (`src/templates/DayTripDetailTemplate.tsx`)
- Updated to `.wrap.detail` two-column layout:
  - **Left column:** Key facts `.facts.c7facts` (`Duration`, `Pickup`, `Emirate`, `Price`, hiding empty facts and respecting `sectionControls.keyFacts`), `.inc.c7inc` boxes (`Highlights` on `--tint-green` and `Included` on `--sand`, respecting `sectionControls.highlightsAndIncluded`), and `gallery` (respecting `sectionControls.gallery`).
  - **Right column:** `<QuoteAside interestedIn={`Day trip: ${trip.title}`} price={trip.price} />`.
- Kept `FAQList`, bottom `EnquiryBand`, and `extraSections` below.
- Verified with a workspace search that nothing passes `kind="activity"` to `DayTripDetailTemplate` anymore, and removed the unused `kind="activity"` branches.

## Verification
- `pnpm lint` — passed (0 errors, 0 warnings).
- `pnpm typecheck` (`tsc --noEmit`) — passed.
- `git diff --stat src/migrations` — empty (no migration files touched or created).

## Known gaps
- **Browser screenshots & visual check:** Chrome remote debugging (`DevToolsActivePort` at `C:\Users\anees\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`) was not active in this environment, so 1440 px / 375 px screenshots of the 1 cruise, 1 midrange holiday, 1 day trip, and their matching C7 pages could not be captured. Please inspect on `http://localhost:3000` with `pnpm dev`:
  - Cruises: `/international-holidays/cruises/cruises-arabian-gulf`
  - Easy Visa: `/international-holidays/easy-visa-destinations/...`
  - Budget: `/international-holidays/budget-packages/...`
  - Midrange: `/international-holidays/midrange-packages/midrange-packages-t-rkiye-istanbul-and-cappadocia`
  - Premium: `/international-holidays/premium-packages/...`
  - Day trips: `/uae-experiences/day-trips/dubai-in-a-day-tour` and a second day trip

## Phase 16 Fix (`16-fix` — `PriceDisplay.tsx`)
- Updated the `on_request` branch in `src/components/PriceDisplay.tsx` so when `price.unit` is empty or starts with `"per "` (case-insensitive, after trimming), it renders `"Price on request"`, while keeping non-`"per "` notes (such as UAE packages' USD notes).
- Re-ran `pnpm lint` (passed, 0 errors) and `pnpm typecheck` (passed).
- Verified rendered pages on `http://localhost:3000`:
  - `/international-holidays/premium-packages/premium-packages-maldives` → HTTP 200, `"Price on request"` (`BarePer: false`).
  - `/uae-experiences/day-trips/hatta-mountains` → HTTP 200, `"Price on request"` (`BarePer: false`).
  - `/uae-experiences/uae-packages/dubai-shopping-escape` → HTTP 200, still shows its USD note (`From USD 434*...`).
