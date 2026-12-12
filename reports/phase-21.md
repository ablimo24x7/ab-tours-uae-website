# Phase 21 Report — Extra Route Stops (`Al Ain` on Heritage Trails)

## Summary
1. Added `extraStops` array field (`Extra route stops`) right after `route` in `src/collections/Packages.ts`, with `name` (text, required, `maxLength: 40`) and `emirate` (optional relationship to `emirates`).
2. Created migration `src/migrations/20261212_135844_phase_21_package_extra_stops.ts` (registered in `src/migrations/index.ts`), creating only `packages_extra_stops` and `_packages_v_version_extra_stops` with their foreign keys and indexes.
3. Regenerated `src/payload-types.ts` via `pnpm generate:types`.
4. Updated `PackageItem` (`src/content/types.ts`), `mapPackage` (`src/content/cmsMappers.ts`), `getPackages` (`src/content/index.ts`), and `src/content/static/packages.ts` so:
   - `route` appends `extraStops` names after the emirate names (`['Dubai', 'Sharjah', 'Al Ain']`).
   - `routeEmirates` stores the unique emirate names from `route` plus `extraStops[].emirate.name`, and `getPackages({ emirateName })` filters on `routeEmirates`.
   - Verified `PackageDetailTemplate.tsx`, `PackageRows.tsx`, and `PackagesStackBlock.tsx` already render `pkg.route`.
5. Updated `scripts/fix-content-phase18.ts` (B1) to add `{ name: 'Al Ain', emirate: <abu-dhabi id> }` to `heritage-trails-of-the-emirates.extraStops` when not already present, leaving `route` unchanged, and skipping when `"Al Ain"` is already in `extraStops`.

## Migration SQL (`src/migrations/20261212_135844_phase_21_package_extra_stops.ts`)

### `up`
```sql
CREATE TABLE "packages_extra_stops" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"name" varchar,
	"emirate_id" integer
);

CREATE TABLE "_packages_v_version_extra_stops" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar,
	"emirate_id" integer,
	"_uuid" varchar
);

ALTER TABLE "packages_extra_stops" ADD CONSTRAINT "packages_extra_stops_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "packages_extra_stops" ADD CONSTRAINT "packages_extra_stops_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_packages_v_version_extra_stops" ADD CONSTRAINT "_packages_v_version_extra_stops_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "_packages_v_version_extra_stops" ADD CONSTRAINT "_packages_v_version_extra_stops_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
CREATE INDEX "packages_extra_stops_order_idx" ON "packages_extra_stops" USING btree ("_order");
CREATE INDEX "packages_extra_stops_parent_id_idx" ON "packages_extra_stops" USING btree ("_parent_id");
CREATE INDEX "packages_extra_stops_emirate_idx" ON "packages_extra_stops" USING btree ("emirate_id");
CREATE INDEX "_packages_v_version_extra_stops_order_idx" ON "_packages_v_version_extra_stops" USING btree ("_order");
CREATE INDEX "_packages_v_version_extra_stops_parent_id_idx" ON "_packages_v_version_extra_stops" USING btree ("_parent_id");
CREATE INDEX "_packages_v_version_extra_stops_emirate_idx" ON "_packages_v_version_extra_stops" USING btree ("emirate_id");
```

### `down`
```sql
DROP TABLE "packages_extra_stops" CASCADE;
DROP TABLE "_packages_v_version_extra_stops" CASCADE;
```

## `--live-api` Dry-Run Output

```text
=== B1. UAE PACKAGES ===
[B1] SKIP adrenaline-northern-emirates style: already "Adventure · Outdoor"
[B1] SKIP adrenaline-emirates style: already "Adventure · Outdoor"
[B1] heritage-trails-of-the-emirates extraStops: add "Al Ain" (emirate: abu-dhabi)
=== B2. EMIRATE PAGES ===
=== B3. COMPANY PROFILE ===
[B3] SKIP company-profile: editorialTextImage ("Who we are") already present.
=== B4. HOLIDAY DESTINATION IMAGES ===
[B4] SKIP cruises-european-river-cruises-danube-rhine: already "Gemini_Generated_European River Cruise_Image.jpg"
[B4] SKIP cruises-caribbean-bahamas: already "Gemini_Generated_Caribbean and Bahamas Cruise_Image.jpg"
[B4] SKIP cruises-alaska-pacific-northwest: already "Gemini_Generated_Alaska and Pacific Northwest Cruise_Image.jpg"
[B4] SKIP cruises-japan-east-asia: already "Gemini_Generated_Japan and East Asia Cruise_Image.jpg"
[B4] SKIP cruises-southeast-asia-singapore-roundtrip: already "Gemini_Generated_South East Asia Cruise_Image.jpg"
[B4] SKIP cruises-eastern-norwegian-fjords: already "Gemini_Generated_Eastern Norwegian Fjords_Image.jpg"
[B4] SKIP cruises-eastern-mediterranean-greek-isles: already "Gemini_Generated_Eastern Mediterannean_Image.jpg"
[B4] SKIP cruises-western-mediterranean: already "Gemini_Generated_Western Mediterannean_Image.jpg"
[B4] SKIP cruises-arabian-gulf: already "Gemini_Generated_MSC Arabian Cruise Image.jpg"
[B4] SKIP premium-packages-tanzania: already "tanzania-ngorongoro-7523944-tribe-6758620_1920.jpg"
[B4] SKIP premium-packages-kenya: already "kenya-peterjohnball0-rhino-6065480_1920.jpg"
[B4] SKIP premium-packages-south-africa: already "south africa-capetown-fietzfotos-road-5904909_1920.jpg"
[B4] SKIP premium-packages-indonesia: already "indonesia-thibaultjugain-real-estate-4955086_1920.jpg"
[B4] SKIP premium-packages-japan: already "Japan-nick115-heritage-5430081.jpg"
[B4] SKIP premium-packages-india: already "india-yosratawakol-cultural-tourism-5264542.jpg"
[B4] SKIP premium-packages-iceland: already "12019-iceland-1768744.jpg"
[B4] SKIP premium-packages-finland: already "finland-pasja1000-sled-3953650.jpg"
[B4] SKIP premium-packages-norway: already "norway-nicos_fotowelt-landscape-9772229.jpg"
[B4] SKIP premium-packages-united-kingdom: already "uk-alfcermed-royal-guard-1815020.jpg"
[B4] SKIP premium-packages-spain: already "spain-granada-elg21-church-7410428.jpg"
[B4] SKIP premium-packages-greece: already "greece-michelle-maria-santorini-416136.jpg"
[B4] SKIP premium-packages-italy: already "zebby-italy-8266783.jpg"
[B4] SKIP premium-packages-france: already "france-thedigitalartist-eiffel-tower-3349075.jpg"
[B4] SKIP premium-packages-switzerland: already "switzerland-julius_silver-schilthorn-3033448.jpg"
[B4] SKIP premium-packages-mauritius: already "mauritius-wurliburli-waterfall-5056207.jpg"
[B4] SKIP premium-packages-seychelles: already "Seychelles-scapin-sea-1404191_1920.jpg"
[B4] SKIP premium-packages-maldives: already "Maldives-romaneau-beach-666122.jpg"
[B4] SKIP midrange-packages-south-korea-seoul-nami-island: already "seoul-huongnguyen123-korea-7366036.jpg"
[B4] SKIP midrange-packages-morocco-casablanca-marrakech: already "marrakech-misebastian-market-10326681.jpg"
[B4] SKIP midrange-packages-jordan-amman-petra-dead-sea: already "loggawiggler-ed-deir-3009.jpg"
[B4] SKIP midrange-packages-eastern-europe-prague-budapest: already "pexels-prague-1845560.jpg"
[B4] SKIP midrange-packages-t-rkiye-istanbul-cappadocia: already "cappadocia-mario555-uchisar-277031.jpg"
[B4] SKIP midrange-packages-vietnam-hanoi-ha-long-bay: already "thinhla-ha-long-4364342.jpg"
[B4] SKIP midrange-packages-bali-indonesia: already "bali-agungatmaja-temple-7195520.jpg"
[B4] SKIP midrange-packages-malaysia-kuala-lumpur-penang: already "penang-foursummers-khoo-kongsi-2676193.jpg"
[B4] SKIP midrange-packages-singapore-discovery: already "graham-h-singapore-2358810.jpg"
[B4] SKIP midrange-packages-thailand-phuket-krabi: already "phuket-qimono-beach-2084350.jpg"
[B4] SKIP midrange-packages-sri-lanka-kandy-bentota: already "dezalb-sri-lanka-897819.jpg"
[B4] SKIP budget-packages-almaty-kazakhstan: already "almaty-tom_aaa-kazakhstan-2726987_1920.jpg"
[B4] SKIP budget-packages-armenia-yerevan: already "yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg"
[B4] SKIP budget-packages-vietnam-ho-chi-minh-mekong-delta: already "ho chi minh-tuan86-ben-thanh-market-2203445.jpg"
[B4] SKIP budget-packages-malaysia-kuala-lumpur-genting-highlands: already "kuala lumpur-1965937-twin-towers-1379220.jpg"
[B4] SKIP budget-packages-egypt-cairo-giza: already "nadinedoerle-egypt-1179193.jpg"
[B4] SKIP budget-packages-thailand-bangkok-pattaya: already "bangkok-terimakasih0-fruits-1023722.jpg"
[B4] SKIP budget-packages-georgia-tbilisi-gudauri: already "tbilisi-murrrphoto-buildings-5969549.jpg"
[B4] SKIP budget-packages-sri-lanka-colombo-kandy: already "kandy-lin2015-tea-7331591.jpg"
[B4] SKIP budget-packages-azerbaijan-baku: already "Baku-ghazalehtaeb-baku-3513392_1920.jpg"
[B4] SKIP easy-visa-destinations-thailand-bangkok-pattaya: already "analogicus-thailand-7997042_1920.jpg"
[B4] SKIP easy-visa-destinations-sri-lanka-kandy-bentota: already "kandy sri lanka-musthaqsms-temple-204803_pixabay.jpg"
[B4] SKIP easy-visa-destinations-almaty-kazakhstan: already "almaty-tom_aaa-kazakhstan-2726987_1920.jpg"
[B4] SKIP easy-visa-destinations-armenia-yerevan: already "yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg"
[B4] SKIP easy-visa-destinations-azerbaijan-baku: already "Baku-ghazalehtaeb-baku-3513392_1920.jpg"
[B4] SKIP easy-visa-destinations-georgia-tbilisi-gudauri: already "tbilisi-murrrphoto-buildings-5969549.jpg"
=== B5. TICKET AND ACTIVITY PHOTOS ===
[B5] SKIP tickets/dubai-miracle-garden: already "Dubai Miracle Garden_Generated_Image_gconnlgconnlgcon.jpg"
[B5] SKIP tickets/dubai-frame: already "Dubai Frame_Generated_Image_m5r1dym5r1dym5r1.jpg"
[B5] SKIP tickets/dubai-aquarium-underwater-zoo-and-penguin-cove: already "Dubai Aquarium_Generated_Image_wrckxbwrckxbwrck.jpg"
[B5] SKIP activities/dubai-half-day-city-tour: already "Dubai Half-Day City Tour_Generated_Image_90is3f90is3f90is.jpg"
[B5] SKIP activities/jet-ski-abu-dhabi-corniche-30-min: already "Jet Ski Abu Dhabi Corniche_Generated_Image_dr3j68dr3j68dr3j.jpg"
[fix-content-phase18] Done (dryRun=true). holidayUpdated=0 holidaySkipped=53 experienceUpdated=0
```

## Verification
- `pnpm lint`: passed (exit 0).
- `pnpm typecheck` (`tsc --noEmit`): passed (exit 0).
- `pnpm generate:types`: passed (`src/payload-types.ts` updated with `extraStops`).
- `pnpm tsx scripts/fix-content-phase18.ts --live-api`: passed (`holidayUpdated=0 holidaySkipped=53 experienceUpdated=0`; only `[B1] heritage-trails-of-the-emirates extraStops: add "Al Ain" (emirate: abu-dhabi)` is to-do).
- **Dev server checks (pending `pnpm dev`):** `http://localhost:3000` was not running during this session (`Unable to connect to the remote server`), so the before/after emirate page package listings on dev could not be fetched. Once `pnpm dev` is running and `Al Ain` (with Emirate = `Abu Dhabi`) is added to `Heritage Trails of the Emirates` in `/admin`:
  - `/uae-experiences/multi-city-packages` and `/uae-experiences/multi-city-packages/heritage-trails-of-the-emirates` will display `Dubai → Sharjah → Al Ain`.
  - `/uae-experiences/abu-dhabi` will list `Heritage Trails of the Emirates` alongside existing Abu Dhabi packages.
  - `/uae-experiences/dubai` and `/uae-experiences/sharjah` will continue listing `Heritage Trails of the Emirates`.
  - Other emirate pages (`ras-al-khaimah`, `fujairah`, `umm-al-quwain`, `ajman`) are unaffected.
