# Phase 18 Report — Audit Fixes & Content Sync Script

## Summary

Completed all Part A (frontend/CMS filtering, rendering, and C7 Emirate layout) and Part B (one-off idempotent content fix script + compressed holiday assets) items from `prompts/18-Audit-Fixes.md`, without modifying any database schema or adding any migration.

---

## Part A — Code Changes

### A1. Hide Placeholder Text (`[…]` / `… from the CMS …`)
- Added `src/lib/placeholder.ts` (`isPlaceholderText`) to detect bracketed `[…]` and `… from the CMS …` placeholder strings.
- Updated `src/content/cmsMappers.ts` so `mapFaq` returns `null` when an answer is placeholder text and `mapFaqGroups` skips placeholder answers.
- Updated `src/content/index.ts` so `getBlogPosts` filters out blog posts whose title or summary is placeholder text.
- Updated `src/app/sitemap.ts` to exclude placeholder blog posts from the generated sitemap.
- Updated `src/templates/ResourcesTemplates.tsx` and `src/components/GeneralBlockRenderer.tsx` to render `"New stories are coming soon."` when no non-placeholder blog posts remain, and to omit empty `faqGroups`.
- Updated `src/components/FAQList.tsx` to return `null` when empty.
- Updated `src/content/static/faqs.ts` and `src/content/static/blogPosts.ts` to export filtered lists while preserving the raw static data.

### A2. Footer Double `Licence:` Prefix
- Updated `src/components/Footer.tsx` to strip any leading `Licence:` prefix before rendering `Licence: {cleanLicence}`.

### A3. `StatementBlock` Stray Space Before Punctuation
- Updated `src/components/blocks/StatementBlock.tsx` so leading punctuation in `suffixText` (`[.,;:!?]+`) attaches directly to the last highlighted word without inserting a space before it, while keeping `totalWords` exact.

### A4. `"UAE"` Subtext Caption Under Logo
- Updated `src/components/Header.tsx` and `src/components/Footer.tsx` to render `<small>{logoSubtext}</small>` under `logoImage`.

### A5. Emirate Template C7 Layout (`EmirateTemplate`)
- Updated `src/templates/EmirateTemplate.tsx` to use the `itemCard` layout (without description) for activities and attraction tickets, the `tripCard` layout for day trips, the `"UAE packages including {Emirate}"` heading with `"All UAE packages →"` link, and the `.c7more-about` + `.c7cols` grid.
- Updated `src/components/PackageRows.tsx` to render the `pkgRow7` price line with `<PriceTagIcon />` + `<PriceDisplay />`.
- Added `.c7more-about`, `.c7cols`, and `@media (max-width: 760px)` rules in `src/app/(frontend)/styles/sections.css`.

---

## Part B — Content Fix Script (`scripts/fix-content-phase18.ts`)

- Added `scripts/fix-content-phase18.ts`:
  - Dry run by default; supports `--live-api` for a read-only dry run against the live Payload API and `--allow-production` / `--apply` for writing changes.
  - Wired into `scripts/build-vercel.mjs` behind `RUN_FIX_CONTENT_ONCE=true`.
- **B1 (UAE Packages):**
  - Links the 3 doc-06 FAQ docs to `adrenaline-northern-emirates` and `adrenaline-emirates`.
  - Updates `urban-icon-culture` Day 3 (`"Desert Safari Experience"`) and Day 6 (`"Free at Leisure"`) images.
  - **Schema/Data Notes (no migration permitted in Phase 18):**
    1. `adrenaline-northern-emirates` and `adrenaline-emirates` `style` -> `"Adventure · Outdoor"` is not in `enum_packages_style` / `enum__packages_v_version_style` (`Packages.ts` only has `Culture`, `Culture · Heritage`, `Family`, `Family · Couples`, `Shopping`, `Desert`, `Adventure`), so updating Postgres directly without a schema migration would fail. Left unchanged and logged in the script output.
    2. `heritage-trails-of-the-emirates` `route` is a relationship to `emirates`, and there is no `"Al Ain"` document in the `emirates` collection (only the 7 emirates). Logged in the script output.
- **B2 (Emirate Pages):** Updates FAQ 3 and `enquiryBand.intro` across all 7 emirate pages (`dubai`, `abu-dhabi`, `sharjah`, `ras-al-khaimah`, `fujairah`, `umm-al-quwain`, `ajman`), plus the Fujairah `story` text.
- **B3 (Company Profile):** The CMS `pages` document `company-profile` (`id: 11`) has `layout: ['pageHero', 'keyFacts', 'partnersStrip', 'linkCards']`, which overrides `AboutTemplates.tsx`. The script inserts an `editorialTextImage` (`"Who we are"`) block after `pageHero`.
- **B4 (Holiday Destination Images):** Compressed 49 matched holiday images (`< 791 KB` each, max `2000 px` wide, JPEG `q=80`) into `scripts/assets/holidays/`. Across the 53 holiday destinations, all 53 are updated: 49 use dedicated client photos and the 4 `easy-visa-destinations` (`almaty-kazakhstan`, `armenia-yerevan`, `azerbaijan-baku`, `georgia-tbilisi-gudauri`) reuse the same compressed client media items already uploaded for their `budget-packages-*` counterparts (no duplicate uploads).

### `--live-api` Dry-Run Output

```text
=== B1. UAE PACKAGES ===
[B1] adrenaline-northern-emirates style: "Adventure" -> "Adventure · Outdoor" (NOTE: requires enum_packages_style migration if not yet in schema)
[B1] adrenaline-northern-emirates FAQs: [29:Can I change the dates or hotels?, 30:Is it private or shared?, 31:Do you help with the UAE visa?] -> create/link 3 doc-06 FAQ docs
[B1] adrenaline-emirates style: "Adventure" -> "Adventure · Outdoor" (NOTE: requires enum_packages_style migration if not yet in schema)
[B1] adrenaline-emirates FAQs: [29:Can I change the dates or hotels?, 30:Is it private or shared?, 31:Do you help with the UAE visa?] -> create/link 3 doc-06 FAQ docs
[B1] urban-icon-culture Day 3 ("Desert Safari Experience") image: "unsplash-1506645728556-ac574e628eca-1200.jpg" -> "Gemini_Dubai Desert Safari1_Generated_Image.jpg" (alt: "Desert Safari Experience")
[B1] urban-icon-culture Day 6 ("Free at Leisure") image: "none" -> "Gemini_Dubai_Generated_Image.jpg" (alt: "Free at Leisure")
[B1] heritage-trails-of-the-emirates route: [Dubai, Sharjah] -> [Dubai, Sharjah, Al Ain]
[B1] NOTE: No "Al Ain" document in emirates collection; add Al Ain emirate or skip.
[B1] heritage-trails-of-the-emirates FAQs: [29:Can I change the dates or hotels?, 30:Is it private or shared?, 31:Do you help with the UAE visa?] -> create/link 3 doc-06 FAQ docs
[B1] family-fun-in-the-emirate FAQs: [29:Can I change the dates or hotels?, 30:Is it private or shared?, 31:Do you help with the UAE visa?] -> create/link 3 doc-06 FAQ docs
[B1] dubai-shopping-heritage-experience FAQs: [29:Can I change the dates or hotels?, 30:Is it private or shared?, 31:Do you help with the UAE visa?] -> create/link 3 doc-06 FAQ docs
[B1] dubai-shopping-escape FAQs: [29:Can I change the dates or hotels?, 30:Is it private or shared?, 31:Do you help with the UAE visa?] -> create/link 3 doc-06 FAQ docs
=== B2. EMIRATE PAGES ===
[B2] ajman enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
[B2] umm-al-quwain enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
[B2] fujairah FAQ 3: "Yes—our UAE team arranges private door-to-door transfers fro..." -> "Yes—our UAE team arranges private door-to-door transfers fro..."
[B2] fujairah enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
[B2] fujairah story: "Across the mountains on the Gulf of Oman, Fujairah feels a world away — clear water, coral reefs and historic stone mosques." -> "On the Gulf of Oman side, Fujairah brings mountains, old forts and clear water for diving and snorkelling."
[B2] ras-al-khaimah FAQ 3: "Yes—our UAE team arranges private door-to-door transfers fro..." -> "Yes—our UAE team arranges private door-to-door transfers fro..."
[B2] ras-al-khaimah enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
[B2] sharjah FAQ 3: "Yes—our UAE team arranges private door-to-door transfers fro..." -> "Yes—our UAE team arranges private door-to-door transfers fro..."
[B2] sharjah enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
[B2] abu-dhabi FAQ 3: "Yes—our UAE team arranges private door-to-door transfers fro..." -> "Yes—our UAE team arranges private door-to-door transfers fro..."
[B2] abu-dhabi enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
[B2] dubai FAQ 3: "Yes—our UAE team arranges private door-to-door transfers fro..." -> "Yes—our UAE team handles every ground detail, from 24/7 priv..."
[B2] dubai enquiryBand.intro: "(empty)" -> "Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you."
=== B3. COMPANY PROFILE ===
[B3] company-profile layout: [pageHero, keyFacts, partnersStrip, linkCards] -> insert editorialTextImage ("Who we are") after pageHero
=== B4. HOLIDAY DESTINATION IMAGES ===
[B4] [dry-run] REPLACE cruises-european-river-cruises-danube-rhine: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "Gemini_Generated_European River Cruise_Image.jpg"
[B4] [dry-run] REPLACE cruises-caribbean-bahamas: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_Caribbean and Bahamas Cruise_Image.jpg"
[B4] [dry-run] REPLACE cruises-alaska-pacific-northwest: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_Alaska and Pacific Northwest Cruise_Image.jpg"
[B4] [dry-run] REPLACE cruises-japan-east-asia: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_Japan and East Asia Cruise_Image.jpg"
[B4] [dry-run] REPLACE cruises-southeast-asia-singapore-roundtrip: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_South East Asia Cruise_Image.jpg"
[B4] [dry-run] REPLACE cruises-eastern-norwegian-fjords: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_Eastern Norwegian Fjords_Image.jpg"
[B4] [dry-run] REPLACE cruises-eastern-mediterranean-greek-isles: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_Eastern Mediterannean_Image.jpg"
[B4] [dry-run] REPLACE cruises-western-mediterranean: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_Western Mediterannean_Image.jpg"
[B4] [dry-run] REPLACE cruises-arabian-gulf: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Gemini_Generated_MSC Arabian Cruise Image.jpg"
[B4] [dry-run] REPLACE premium-packages-tanzania: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "tanzania-ngorongoro-7523944-tribe-6758620_1920.jpg"
[B4] [dry-run] REPLACE premium-packages-kenya: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "kenya-peterjohnball0-rhino-6065480_1920.jpg"
[B4] [dry-run] REPLACE premium-packages-south-africa: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "south africa-capetown-fietzfotos-road-5904909_1920.jpg"
[B4] [dry-run] REPLACE premium-packages-indonesia: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "indonesia-thibaultjugain-real-estate-4955086_1920.jpg"
[B4] [dry-run] REPLACE premium-packages-japan: "unsplash-1599640842225-85d111c60e6b-900.jpg" -> "Japan-nick115-heritage-5430081.jpg"
[B4] [dry-run] REPLACE premium-packages-india: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "india-yosratawakol-cultural-tourism-5264542.jpg"
[B4] [dry-run] REPLACE premium-packages-iceland: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "12019-iceland-1768744.jpg"
[B4] [dry-run] REPLACE premium-packages-finland: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "finland-pasja1000-sled-3953650.jpg"
[B4] [dry-run] REPLACE premium-packages-norway: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "norway-nicos_fotowelt-landscape-9772229.jpg"
[B4] [dry-run] REPLACE premium-packages-united-kingdom: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "uk-alfcermed-royal-guard-1815020.jpg"
[B4] [dry-run] REPLACE premium-packages-spain: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "spain-granada-elg21-church-7410428.jpg"
[B4] [dry-run] REPLACE premium-packages-greece: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "greece-michelle-maria-santorini-416136.jpg"
[B4] [dry-run] REPLACE premium-packages-italy: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "zebby-italy-8266783.jpg"
[B4] [dry-run] REPLACE premium-packages-france: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "france-thedigitalartist-eiffel-tower-3349075.jpg"
[B4] [dry-run] REPLACE premium-packages-switzerland: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "switzerland-julius_silver-schilthorn-3033448.jpg"
[B4] [dry-run] REPLACE premium-packages-mauritius: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "mauritius-wurliburli-waterfall-5056207.jpg"
[B4] [dry-run] REPLACE premium-packages-seychelles: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "Seychelles-scapin-sea-1404191_1920.jpg"
[B4] [dry-run] REPLACE premium-packages-maldives: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "Maldives-romaneau-beach-666122.jpg"
[B4] [dry-run] REPLACE midrange-packages-south-korea-seoul-nami-island: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "seoul-huongnguyen123-korea-7366036.jpg"
[B4] [dry-run] REPLACE midrange-packages-morocco-casablanca-marrakech: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "marrakech-misebastian-market-10326681.jpg"
[B4] [dry-run] REPLACE midrange-packages-jordan-amman-petra-dead-sea: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "loggawiggler-ed-deir-3009.jpg"
[B4] [dry-run] REPLACE midrange-packages-eastern-europe-prague-budapest: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "pexels-prague-1845560.jpg"
[B4] [dry-run] REPLACE midrange-packages-t-rkiye-istanbul-cappadocia: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "cappadocia-mario555-uchisar-277031.jpg"
[B4] [dry-run] REPLACE midrange-packages-vietnam-hanoi-ha-long-bay: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "thinhla-ha-long-4364342.jpg"
[B4] [dry-run] REPLACE midrange-packages-bali-indonesia: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "bali-agungatmaja-temple-7195520.jpg"
[B4] [dry-run] REPLACE midrange-packages-malaysia-kuala-lumpur-penang: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "penang-foursummers-khoo-kongsi-2676193.jpg"
[B4] [dry-run] REPLACE midrange-packages-singapore-discovery: "unsplash-1524231757912-21f4fe3a7200-900.jpg" -> "graham-h-singapore-2358810.jpg"
[B4] [dry-run] REPLACE midrange-packages-thailand-phuket-krabi: "unsplash-1519451241324-20b4ea2c4220-900.jpg" -> "phuket-qimono-beach-2084350.jpg"
[B4] [dry-run] REPLACE midrange-packages-sri-lanka-kandy-bentota: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "dezalb-sri-lanka-897819.jpg"
[B4] [dry-run] REPLACE budget-packages-almaty-kazakhstan: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "almaty-tom_aaa-kazakhstan-2726987_1920.jpg"
[B4] [dry-run] REPLACE budget-packages-armenia-yerevan: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg"
[B4] [dry-run] REPLACE budget-packages-vietnam-ho-chi-minh-mekong-delta: "unsplash-1596306499300-0b7b1689b9f6-900.jpg" -> "ho chi minh-tuan86-ben-thanh-market-2203445.jpg"
[B4] [dry-run] REPLACE budget-packages-malaysia-kuala-lumpur-genting-highlands: "unsplash-1596306499300-0b7b1689b9f6-900.jpg" -> "kuala lumpur-1965937-twin-towers-1379220.jpg"
[B4] [dry-run] REPLACE budget-packages-egypt-cairo-giza: "unsplash-1596306499300-0b7b1689b9f6-900.jpg" -> "nadinedoerle-egypt-1179193.jpg"
[B4] [dry-run] REPLACE budget-packages-thailand-bangkok-pattaya: "unsplash-1519451241324-20b4ea2c4220-900.jpg" -> "bangkok-terimakasih0-fruits-1023722.jpg"
[B4] [dry-run] REPLACE budget-packages-georgia-tbilisi-gudauri: "unsplash-1565008576549-57569a49371d-900.jpg" -> "tbilisi-murrrphoto-buildings-5969549.jpg"
[B4] [dry-run] REPLACE budget-packages-sri-lanka-colombo-kandy: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "kandy-lin2015-tea-7331591.jpg"
[B4] [dry-run] REPLACE budget-packages-azerbaijan-baku: "unsplash-1596306499300-0b7b1689b9f6-900.jpg" -> "Baku-ghazalehtaeb-baku-3513392_1920.jpg"
[B4] [dry-run] REPLACE easy-visa-destinations-thailand-bangkok-pattaya: "unsplash-1519451241324-20b4ea2c4220-900.jpg" -> "analogicus-thailand-7997042_1920.jpg"
[B4] [dry-run] REPLACE easy-visa-destinations-sri-lanka-kandy-bentota: "unsplash-1573843981267-be1999ff37cd-900.jpg" -> "kandy sri lanka-musthaqsms-temple-204803_pixabay.jpg"
[B4] [dry-run] REPLACE easy-visa-destinations-almaty-kazakhstan: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "almaty-tom_aaa-kazakhstan-2726987_1920.jpg"
[B4] [dry-run] REPLACE easy-visa-destinations-armenia-yerevan: "unsplash-1527668752968-14dc70a27c95-900.jpg" -> "yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg"
[B4] [dry-run] REPLACE easy-visa-destinations-azerbaijan-baku: "unsplash-1596306499300-0b7b1689b9f6-900.jpg" -> "Baku-ghazalehtaeb-baku-3513392_1920.jpg"
[B4] [dry-run] REPLACE easy-visa-destinations-georgia-tbilisi-gudauri: "unsplash-1565008576549-57569a49371d-900.jpg" -> "tbilisi-murrrphoto-buildings-5969549.jpg"
[fix-content-phase18] Done (dryRun=true). holidayUpdated=53 holidaySkipped=0
```

---

## 18-fix Updates
1. **FAQs page shows only general questions:** Updated `getFAQGroups` in `src/content/index.ts` to query `faqs` IDs linked from `emirates`, `packages`, `tickets`, `activities`, and `dayTrips` (`depth: 0`, `select: { faqs: true }`) and exclude them from `/resources/faqs` (while still filtering placeholder answers). Updated `GeneralBlockRenderer.tsx` (`case 'faqGroups'`) and `FAQsTemplate` (`src/templates/ResourcesTemplates.tsx`) to render `"Answers to common questions are coming soon. Have a question now? Contact us"` with a `/contact` link when no general questions remain. Page-level FAQs continue to render on their own pages.
2. **Easy-visa holiday photos:** Added `easy-visa-destinations-almaty-kazakhstan`, `easy-visa-destinations-armenia-yerevan`, `easy-visa-destinations-azerbaijan-baku`, and `easy-visa-destinations-georgia-tbilisi-gudauri` to `HOLIDAY_DESTINATION_IMAGES` in `scripts/fix-content-phase18.ts`, pointing to the same filenames as their `budget-packages-*` counterparts so `ensureLocalImage` reuses the same media items by `filename`.

---

## 18-fix-2 Updates
1. Added `dubai-shopping-escape`, `dubai-shopping-heritage-experience`, `family-fun-in-the-emirate`, and `heritage-trails-of-the-emirates` to `PACKAGE_FAQS` in `scripts/fix-content-phase18.ts` using the exact FAQ 1, 2, and 3 text from their doc 06 sections (matched by the Title row). `urban-icon-culture` remains on FAQs 29, 30, and 31.
2. Updated the package FAQ loop in `scripts/fix-content-phase18.ts` to iterate over every slug present in `PACKAGE_FAQS` (reusing existing FAQ docs when answers match, including FAQ 31 for the visa question).

---

## Verification

- `pnpm lint`: passed (0 errors, 0 warnings).
- `pnpm typecheck`: passed (`tsc --noEmit`).
- `git diff --stat src/migrations`: empty (no schema/migration changes).
- `pnpm tsx scripts/fix-content-phase18.ts --live-api`: passed (`holidayUpdated=53 holidaySkipped=0`).
- `http://localhost:3000` checks:
  - `/`, `/resources/faqs`, `/resources/blog`, `/uae-experiences/day-trips/hatta-mountains`, `/uae-experiences/dubai` all returned HTTP 200.
  - Confirmed `placeholder=false`, `doubleLicence=false`, `logoUAE=true`, homepage `local experts,` = `true`, and Dubai C7 checks (`c7price`, `SeeDetails`, `AllPackages`, `c7moreAbout`, `c7cols`) all `true`.

---

## B5 added by Claude (12 Dec): Mark's 5 replacement photos
Mark's admin uploads failed because of the upload crash fixed in phase 19, so the content script now sets these photos in the same one-time run:
- **Tickets (`image`):** Dubai Miracle Garden, Dubai Frame, Dubai Aquarium.
- **Activities (`cardImage`):** Dubai Half-Day City Tour, Jet Ski Abu Dhabi Corniche 30 min. The Jet Ski item was showing a Burj Khalifa photo.

The files are in `scripts/assets/experiences/`: 1600×1200, all under 2 MB.

Live dry run: `holidayUpdated=53 holidaySkipped=0 experienceUpdated=5`. Lint and typecheck: exit 0.
