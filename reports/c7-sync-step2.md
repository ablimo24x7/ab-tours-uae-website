# C7 Content Sync — Steps 1 & 2 Report

## Step 1: Migration for C7 select options
- Deleted the first generated `20261205_063612_c7_content_options` migration (which dropped `media._objectkey` because `BLOB_READ_WRITE_TOKEN` was unset).
- Regenerated with `$env:BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_abc123_def456"; pnpm payload migrate:create c7_content_options`:
  - `src/migrations/20261205_064332_c7_content_options.ts`
  - `src/migrations/20261205_064332_c7_content_options.json` (confirmed `_objectkey` remains on `media`)
  - `src/migrations/index.ts`
- Confirmed `up()` contains **only** the 10 `ALTER TYPE ... ADD VALUE ...` statements for `enum_packages_style`, `enum__packages_v_version_style`, `enum_destinations_region`, and `enum__destinations_v_version_region`.
- Added `"migrate:create": "cross-env NODE_OPTIONS=--no-deprecation BLOB_READ_WRITE_TOKEN=vercel_blob_rw_abc123_def456 payload migrate:create"` to `package.json` so future migrations always include the Blob plugin schema.

## Step 2: Safe `--sync-content` & `--dry-run` mode
- Updated `src/seed/index.ts`, `src/seed/pages.ts`, and `src/seed/mediaHelper.ts`:
  - `--sync-content`: upserts all static records and globals, then deletes stale records not present in static data across the 15 content collections (`pages`, `dayTrips`, `packages`, `activities`, `tickets`, `emirates`, `holidayStyles`, `destinations`, `b2bServices`, `partners`, `faqs`, `testimonials`, `guides`, `blogPosts`, `adventures`). Never deletes from `users`, `media`, `enquiries`, `clients`, or `redirects`.
  - `--dry-run`: skips all writes/deletes/uploads and prints `create`, `update`, and `delete` counts (plus every key that would be deleted) for each of the 15 collections.
- Updated `scripts/build-vercel.mjs`:
  - When `RUN_SEED_ONCE=true`, runs `pnpm seed --allow-production --sync-content` (and appends `--dry-run` when `SEED_DRY_RUN=true`).

## Dev Database Test Outputs

### 1. Dry Run (`pnpm exec cross-env PLAYWRIGHT_NO_PUSH=1 tsx --tsconfig tsconfig.json src/seed/index.ts --sync-content --dry-run`)
```text
[11:55:14] WARN: No email adapter provided. Email will be written to console. More info at https://payloadcms.com/docs/email/overview.
[seed] 2. FAQs...
[seed] 3. Emirates...
[seed] 4. Day Trips...
[seed] 5. Packages...
[seed] 6. Tickets...
[seed] Seeding 24 activities...
[seed] Seeding partners...
[seed] Seeding pages...
[seed] [dry-run] Checking stale records across 15 content collections...
[seed] [dry-run] Sync summary:
[seed] [dry-run] pages: create=0 update=23 delete=0
[seed] [dry-run] dayTrips: create=0 update=8 delete=0
[seed] [dry-run] packages: create=0 update=5 delete=0
[seed] [dry-run] activities: create=0 update=24 delete=0
[seed] [dry-run] tickets: create=0 update=21 delete=0
[seed] [dry-run] emirates: create=0 update=7 delete=0
[seed] [dry-run] holidayStyles: create=0 update=6 delete=0
[seed] [dry-run] destinations: create=0 update=53 delete=0
[seed] [dry-run] b2bServices: create=0 update=5 delete=0
[seed] [dry-run] partners: create=0 update=25 delete=0
[seed] [dry-run] faqs: create=0 update=49 delete=0
[seed] [dry-run] testimonials: create=0 update=6 delete=0
[seed] [dry-run] guides: create=0 update=6 delete=0
[seed] [dry-run] blogPosts: create=0 update=3 delete=0
[seed] [dry-run] adventures: create=0 update=8 delete=0
[seed] All media assets downloaded/verified successfully.
[seed] Seed complete.
```

### 2. Real Sync (`pnpm exec cross-env PLAYWRIGHT_NO_PUSH=1 tsx --tsconfig tsconfig.json src/seed/index.ts --sync-content`)
```text
[12:02:46] WARN: No email adapter provided. Email will be written to console. More info at https://payloadcms.com/docs/email/overview.
[seed] SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set; skipping admin user creation.
[seed] 2. FAQs...
[seed] 3. Emirates...
[seed] 4. Day Trips...
[seed] 5. Packages...
[seed] 6. Tickets...
[seed] Seeding 24 activities...
[seed] Seeding partners...
[seed] Seeding pages...
[seed] Checking stale records across 15 content collections...
[seed] Sync summary:
[seed] pages: create=0 update=23 delete=0
[seed] dayTrips: create=0 update=8 delete=0
[seed] packages: create=0 update=5 delete=0
[seed] activities: create=0 update=24 delete=0
[seed] tickets: create=0 update=21 delete=0
[seed] emirates: create=0 update=7 delete=0
[seed] holidayStyles: create=0 update=6 delete=0
[seed] destinations: create=0 update=53 delete=0
[seed] b2bServices: create=0 update=5 delete=0
[seed] partners: create=0 update=25 delete=0
[seed] faqs: create=0 update=49 delete=0
[seed] testimonials: create=0 update=6 delete=0
[seed] guides: create=0 update=6 delete=0
[seed] blogPosts: create=0 update=3 delete=0
[seed] adventures: create=0 update=8 delete=0
[seed] All media assets downloaded/verified successfully.
[seed] Seed complete.
```
