# Phase 15B Report — Demo Feedback Fixes (Backend / CMS)

## What was built

### Also included from Phase 15A review (`reports/phase-15A-review.md`)
- **Fix 1 (Adrenaline package photos):** Compressed all 12 client photos for **Adrenaline Emirates** and **Adrenaline Northern Emirates** into `scripts/assets/adrenaline/` (2000 px wide, JPEG q=80, 165 KB – 588 KB each, all under 2 MB). Updated `scripts/add-missing-packages.ts` to read from `scripts/assets/adrenaline/` relative to the repo and throw immediately if any file is missing (no stock-photo fallback).
- **Fix 2 (CMS `Form error message`):** Updated `src/app/api/enquiry/route.ts` to read `formSettings.messages.errorMessage` early and return it on invalid JSON, honeypot/timing rejection, and unexpected server errors while keeping specific validation/rate-limit messages intact.
- **Fix 3 (`FilterableListing` sort order):** Replaced DOM `appendChild` reordering in `src/components/FilterableListing.tsx` with CSS `style.order` and added `.filter-rows { display: flex; flex-direction: column; }` in `src/app/(frontend)/styles/base.css`.

### 15B Item 1: "Publish changes" button & disabled styling
- **Admin CSS fix ([custom.scss](file:///e:/AB%20Group%20Planning/ab-tours-uae-website/src/app/(payload)/custom.scss)):** `#action-save` had ID specificity overriding Payload's `.btn--disabled` state without opacity or cursor cues. Added `opacity: 0.45`, `cursor: not-allowed`, `pointer-events: none`, and `:disabled` selectors to `.btn--style-primary.btn--disabled`, `.form-submit .btn.btn--disabled`, and `#action-save.btn--disabled / :disabled`.
- **Hook check ([checkUrlClash.ts](file:///e:/AB%20Group%20Planning/ab-tours-uae-website/src/hooks/checkUrlClash.ts)):** Verified `beforeValidate` does not reject image-only updates on `Tickets` or `Packages`.
- **Browser reproduction gap:** Chrome remote debugging (`DevToolsActivePort`) was unavailable in this environment, so live admin UI reproduction (logging in, changing only a Ticket image or Package itinerary image, and inspecting the network response) could not be run by the agent. Please verify in `/admin` with `pnpm dev`.

### 15B Item 2: Fix duplicate seed images & verify `addRandomSuffix: false`
- Compressed 59 matched client photos (< 825 KB each, max 2000 px wide, JPEG q=80) into `scripts/assets/distinct/`.
- Created `src/seed/distinctImageMap.ts` and updated `src/seed/mediaHelper.ts` (`ensureLocalOrImage`) and `src/seed/index.ts` so future seeds use these distinct images instead of shared Unsplash placeholders.
- Created `scripts/fix-duplicate-images.ts` (`--dry-run`, `--allow-production`) and wired it into `scripts/build-vercel.mjs` behind `RUN_FIX_IMAGES_ONCE=true`:
  - Checks each item's current media `filename` before updating: if it does **not** start with `unsplash-` (meaning an editor replaced it in the CMS), it skips that field and never overwrites it.
  - Updates only image fields; touches no text fields.
  - Dry-run on dev (`pnpm tsx scripts/fix-duplicate-images.ts --dry-run`): `updatedDocs=45 skippedClientSet=0`.
- **`addRandomSuffix: false` + `clientUploads` verification:** Inspected `@payloadcms/storage-vercel-blob/dist/getClientUploadRoute.js` (lines 109–132). Payload's `getClientUploadHandler` sanitizes and deduplicates the filename server-side (`getSafeFileName`, appending `-1`, `-2`, etc.) before signing `signedReceipt`. `handleUpload` verifies `expectedFileKey === pathname` and only sets `allowOverwrite: true` when `receipt.context.allowOverwrite === true`. Therefore, uploading two different files with the same filename creates separate Blob objects (`photo.jpg` and `photo-1.jpg`) without overwriting the first file.

#### Distinct Image Mapping

**Tickets (21):**
| Slug | Image used |
|---|---|
| `burj-khalifa-observation-deck` | `Gemini_Burj Khalifa observation deck_Generated_Image.jpg` |
| `dubai-frame` | *needs an image from the client* (kept current) |
| `dubai-aquarium-underwater-zoo-and-penguin-cove` | *needs an image from the client* (kept current) |
| `dubai-miracle-garden` | *needs an image from the client* (kept current) |
| `butterfly-garden-dubai` | `Gemini_Dubai Butterfly Garden_Generated_Image.jpg` |
| `global-village` | `Gemini_Dubai Global Village_Generated_Image.jpg` |
| `img-worlds-of-adventure` | `Gemini_IMG Dubai_Generated_Image.jpg` |
| `ski-dubai-tickets` | `Gemini_Ski Dubai_Generated_Image.jpg` |
| `dubai-safari-park` | `Gemini_Dubai Safari Park_Generated_Image.jpg` |
| `atlantis-aquaventure-waterpark` | `Gemini_Atlantis Aquaventure_Generated_Image.jpg` |
| `louvre-abu-dhabi` | `Gemini_Louvre Museum Abu dhabi_Generated_Image.jpg` |
| `ferrari-world-abu-dhabi` | `Gemini_Ferrari World Abu Dhabi_Generated_Image.jpg` |
| `warner-bros-world-day-pass` | `Gemini_Warner Bros World Abu Dhabi_Generated_Image.jpg` |
| `sea-world-yas-island` | `Gemini_SeaWorld Abu Dhabi_Generated_Image.jpg` |
| `qasr-al-watan-abu-dhabi` | `Gemini_Qasr Al Watan Abu Dhabi_Generated_Image.jpg` |
| `natural-history-museum-abu-dhabi` | `Gemini_National Museum Abu Dhabi_Generated_Image.jpg` |
| `teamlab-phenomena` | `Gemini_Team Lab Phenomena Abu dhabi_Generated_Image.jpg` |
| `the-national-aquarium-abu-dhabi` | `Gemini_National Aquarium Abu dhabi_Generated_Image.jpg` |
| `snow-abu-dhabi` | `Gemini_Snow Abu Dhabi_Generated_Image.jpg` |
| `pearls-kingdom-water-park` | `Gemini_Pearls Kingdom Water Park_Generated_Image.jpg` |
| `al-ain-zoo` | `Gemini_Al Ain Zoo_Generated_Image.jpg` |

**Activities (24):**
| Slug | Image used |
|---|---|
| `dubai-half-day-city-tour` | *needs an image from the client* (kept current) |
| `heritage-express` | `Dubai Heritage Express Tour.jpg` |
| `dhow-cruise-creek-al-seef` | `Dubai Creek Dhow Cruise.jpg` |
| `dhow-cruise-marina` | `Dubai Marina Dhow Cruise.jpg` |
| `desert-safari-with-bbq-dinner-dubai-standard-sic` | `Desert Safari Standard.jpg` |
| `desert-safari-with-bbq-dinner-dubai-premium-sic` | `Dubai Desert Safari Premium.jpg` |
| `jet-ski-experience-dubai-harbour-60-minutes` | `Gemini_Jet Ski Experience Dubai Harbour_Generated_Image.jpg` |
| `kayaking` | `Gemini_Dubai Kayaking_Generated_Image.jpg` |
| `helicopter-tour-dubai` | `Gemini_Dubai Helicopter Tour_Generated_Image.jpg` |
| `hot-air-balloon-flights-exotic-sunrise` | `Gemini_Dubai Hot Air Balloon Flights_Generated_Image.jpg` |
| `abu-dhabi-city-tour-full-day-sic` | `Gemini_Abu Dhabi City Tour_Generated_Image.jpg` |
| `desert-safari-with-bbq-dinner-abu-dhabi-standard-sic` | `Abu Dhabi Desert Safari Standard2.jpg` |
| `desert-safari-with-bbq-dinner-abu-dhabi-premium-sic` | `Abu Dhabi Desert Safari_5.jpg` |
| `yellow-boats` | `Gemini_Yellow Boats Abu Dhabi_Generated_Image.jpg` |
| `jet-ski-experience-in-abu-dhabi` | `Gemini_Jet Ski Abu Dhabi_Generated_Image.jpg` |
| `rose-royale-mega-yacht-dinner-cruise` | `Gemini_Rose Royale Mega Yacht Abu Dhabi_Generated_Image.jpg` |
| `kayaking-experience-in-abu-dhabi` | `Gemini_Kayaking Experience in Abu Dhabi_Generated_Image.jpg` |
| `donut-ride-abu-dhabi-15min` | `Gemini_Donut Ride Abu Dhabi_Generated_Image.jpg` |
| `banana-boat-abu-dhabi` | `Gemini_banana boat abu dhabi_Generated_Image.jpg` |
| `jet-ski-abu-dhabi-corniche-30-min` | *needs an image from the client* (kept current) |
| `desert-safari-with-dinner-in-ras-al-khaimah` | `Gemini_Ras al Khaimah Desert Safari_Generated_Image.jpg` |
| `hot-air-balloon-ras-al-khaimah` | `Gemini_Hot Air Balloon Ras AL Khaimah_Generated_Image.jpg` |
| `g-force-aerobatic-flight` | `Gemini_GForce Aerobatic Flight_Generated_Image.jpg` |
| `house-of-pearls` | `Gemini_Al Suwaidi Pearl Farm_Generated_Image.jpg` |

**UAE Packages (5 original packages; Adrenaline packages handled by `add-missing-packages.ts`):**
- `dubai-shopping-escape`: Card (`Gemini_Dubai Shopping Escape_Generated_Image.jpg`), Day 2 (`Gemini_Dubai Shopping Escape Day 2_Generated_Image.jpg`), Day 3 (`Dubai Shopping Escape Day 3-12019-dubai-82438_1920.jpg`), Day 4 (`Dubai Shopping Escape Day 4 - wian-dubai-1235953_1920.jpg`). Day 1 needs client image.
- `dubai-shopping-heritage-experience`: Card & Day 1 (`Al Seef Dubai Day 1.jpg`), Day 2 (`DET_Ski Dubai_1.jpg`), Day 4 (`Gemini_Dubai Global Village_Generated_Image.jpg`). Day 3 needs client image.
- `family-fun-in-the-emirate`: Card & Day 2 (`Gemini_Dubai Parks Resorts_Generated_Image.jpg`), Day 1 (`Gemini_Imagine Dubai Festival City_Generated_Image.jpg`), Day 3 (`DET_Safari Park_02.jpg`). Day 4 needs client image.
- `heritage-trails-of-the-emirates`: Card & Day 2 (`Gemini_Al Fahidi Dubai_Generated_Image.jpg`), Day 1 (`Gemini_Al Seef Dubai_Generated_Image.jpg`), Day 3 (`Gemini_Souq Al Arsah Sharjah_Generated_Image.jpg`), Day 4 (`Gemini_Al Jahili Fort Al Ain_Generated_Image.jpg`), Day 5 (`Gemini_Dubai Desert Safari_Generated_Image.jpg`).
- `urban-icon-culture`: Card & Day 2 (`Gemini_Atlantis the Palm Dubai_Generated_Image.jpg`), Day 1 (`Gemini_Dubai Marina_Generated_Image.jpg`), Day 4 (`Gemini_Grand Mosque Abu Dhabi_Generated_Image.jpg`), Day 5 (`Gemini_Yas WaterWorld Abu Dhabi_Generated_Image.jpg`). Day 3 needs client image.

### 15B Item 3: Category filters in admin list views
- Created `src/components/admin/CollectionQuickFilters.tsx` (Server Component) and `src/components/admin/CollectionQuickFiltersClient.tsx` (Client Component).
- Reads `select` options directly from `collectionConfig.fields`, queries relationship collections (`emirates`, `holidayStyles`) via `payload.find()`, derives Media types from `upload.mimeTypes`, and updates `?where[...]` query params with a `Clear` button.
- Added `beforeListTable` and `listSearchableFields` to `Activities`, `Tickets`, `DayTrips`, `Packages`, `Destinations`, `FAQs`, `Partners`, and `Media`, and regenerated `src/app/(payload)/admin/importMap.js`.

### 15B Item 4: Upload size limit (2 MB images / 10 MB videos)
- Added `src/lib/mediaLimits.ts` (`MEDIA_SIZE_LIMITS`, `getMediaSizeError`).
- Added `src/components/admin/MediaUploadWithLimit.tsx` registered on `Media.admin.components.edit.Upload` (covers both Media "Create New" and upload drawers inside other documents), intercepting file input `change` and `drop` events before upload starts and showing `toast.error(...)` with the exact limit message.
- Added `beforeValidate` hook on `src/collections/Media.ts` throwing `APIError(..., 400)` with the same message, plus `admin.description: 'Images up to 2 MB · Videos up to 10 MB'`.
- **Existing oversized media audit:**
  - **Dev DB:** `115` of `337` media items exceed 2 MB (images) / 10 MB (videos).
  - **Live API (`https://ab-tours-uae-website.vercel.app/api/media?limit=500&depth=0`):** `26` of `295` media items exceed the limits:
    - `252` `pexels-14629594_1920_1080_60fps.mp4` (`30.45 MB`)
    - `251` `pexels-12894491_1920_1080_30fps.mp4` (`10.32 MB`)
    - `208` `pexels-12989712_1280_720_60fps.mp4` (`30.73 MB`)
    - `206` `pexels-14859088_1280_720_60fps.mp4` (`55.78 MB`)
    - `190` `Louvre Museum Abu dhabi_Generated_Image.jpg` (`2.37 MB`)
    - `189` `Atlantis Aquaventure_Generated_Image.jpg` (`3.62 MB`)
    - `188` `Dubai Safari Park_Generated_Image.jpg` (`3.71 MB`)
    - `187` `Ferrari World Abu Dhabi_Generated_Image.jpg` (`3.52 MB`)
    - `186` `Dubai Global Village_Generated_Image.jpg` (`3.86 MB`)
    - `185` `Dubai Butterfly Garden_Generated_Image.jpg` (`4.30 MB`)
    - `182` `Burj Khalifa observation deck_Generated_Image.jpg` (`3.24 MB`)
    - `170` `DET_Ski Dubai_1.jpg` (`2.36 MB`)
    - `168` `Gemini_Dubai Shopping Escape_Generated_Image.jpg` (`3.29 MB`)
    - `166` `Gemini_East Coast and Fujairah_Generated_Image.jpg` (`4.05 MB`)
    - `162` `Gemini_Hatta Day Trip_Generated_Image.jpg` (`3.72 MB`)
    - `161` `Gemini_Dubai in a Day Tour_Generated_Image.jpg` (`3.54 MB`)
    - `146` `pexels-14629593_1280_720_60fps.mp4` (`15.94 MB`)
    - `144` `AB-Limo-UAE-Day.jpg` (`3.07 MB`)
    - `101` `pexels-12989713_1920_1080_60fps-1.mp4` (`46.74 MB`)
    - `97` `pexels-14629594_1920_1080_60fps-1.mp4` (`30.45 MB`)
    - `96` `pexels-12894491_1920_1080_30fps-1.mp4` (`10.32 MB`)
    - `53` `pexels-12989712_1280_720_60fps-1.mp4` (`30.73 MB`)
    - `51` `pexels-14859088_1280_720_60fps-1.mp4` (`55.78 MB`)
    - `2` `pexels-14629593_1280_720_60fps-1.mp4` (`15.94 MB`)

## Verification
- `pnpm payload generate:importmap` — succeeded.
- `pnpm lint` — passed (0 errors, 0 warnings).
- `pnpm typecheck` (`tsc --noEmit`) — passed.
- `pnpm tsx scripts/fix-duplicate-images.ts --dry-run` — passed (`updatedDocs=45 skippedClientSet=0`).

## Known gaps
- **Admin UI screenshots & Item 1 live browser reproduction:** Chrome remote debugging (`DevToolsActivePort`) was not active in this environment, so screenshots and live admin browser reproduction of Publish-on-image-change were not captured. Please log in to `/admin` on `pnpm dev` to verify quick filters, upload limit toast, and Publish behavior.
- **Production deploy notes:** Set `RUN_ADD_PACKAGES_ONCE=true` and `RUN_FIX_IMAGES_ONCE=true` on Vercel for one deploy (after pushing), then unset both.
