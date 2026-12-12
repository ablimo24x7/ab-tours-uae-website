# Phase 22 Report — Per-Collection Editorial Text & Image Tables

## Summary
1. Updated `EditorialTextImageBlockConfig` in `src/blocks/generalBlocks.ts` from `dbName: 'ed_txt_img'` to `dbName: ({ tableName }) => `${tableName ?? 'shared'}_eti`` so each parent collection and its versions table get their own block tables and enums instead of sharing `ed_txt_img` / `_ed_txt_img_v`.
2. Checked all 5 other fixed `dbName` values in `src/blocks/*.ts`:
   - `btn_var` (`src/blocks/generalBlocks.ts`) — single-value `select` (`variant`), names only an enum/column type, harmless.
   - `cg_src` (`src/blocks/generalBlocks.ts`) — single-value `select` (`source`), names only an enum/column type, harmless.
   - `cg_sty` (`src/blocks/generalBlocks.ts`) — single-value `select` (`cardStyle`), names only an enum/column type, harmless.
   - `cc_col` (`src/blocks/generalBlocks.ts`) — single-value `select` (`colour`), names only an enum/column type, harmless.
   - `ps_grp` (`src/blocks/homepageBlocks.ts`) — single-value `select` (`filterGroup`), names only an enum/column type, harmless.
3. Verified existing dev database row counts before migration:
   - `ed_txt_img`: 1 row (`_parent_id: 14`, `_path: 'layout'`, `heading: 'Who we are'`)
   - `ed_txt_img_list`: 0 rows
   - `_ed_txt_img_v`: 34 rows (all `_path: 'version.layout'`, `heading: 'Who we are'`)
   - `_ed_txt_img_v_list`: 0 rows
4. Verified all generated SQL identifiers stay within Postgres's 63-character limit (longest: `__holiday_styles_v_eti_v_download_file_id_media_id_fk`, 53 characters).
5. Created migration `src/migrations/20261212_141054_phase_22_per_collection_editorial_tables.ts` (registered in `src/migrations/index.ts`) and added `INSERT INTO ... SELECT ... FROM` data-copy statements (plus `setval` on serial sequences) before dropping the old shared tables in `up()` and before dropping the per-collection tables in `down()`.
6. Regenerated `src/payload-types.ts` via `pnpm generate:types`.

## Verification
- `pnpm generate:types`: passed (exit 0).
- `pnpm lint`: passed (exit 0).
- `pnpm typecheck` (`tsc --noEmit`): passed (exit 0).
- **Dev server / admin checks (pending `pnpm dev`):** Neither `http://localhost:3000` nor Chrome DevTools MCP is running in this session, so the interactive admin checks (Company Profile `"Who we are"` persisting after saving a package/emirate/activity, and adding/removing a test `Editorial Text & Image` section on a package) need to be verified once `pnpm dev` is running.

## Migration (`src/migrations/20261212_141054_phase_22_per_collection_editorial_tables.ts`)

```ts
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___pages_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_emirates_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___emirates_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_activities_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___activities_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_day_trips_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___day_trips_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_packages_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___packages_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_holiday_styles_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___holiday_styles_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_b2b_services_eti_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum___b2b_services_v_eti_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TABLE "pages_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_pages_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__pages_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__pages_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___pages_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "emirates_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_emirates_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__emirates_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__emirates_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___emirates_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "activities_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_activities_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__activities_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__activities_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___activities_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "day_trips_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_day_trips_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__day_trips_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__day_trips_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___day_trips_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "packages_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_packages_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__packages_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__packages_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___packages_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "holiday_styles_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_holiday_styles_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__holiday_styles_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__holiday_styles_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___holiday_styles_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_eti_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "b2b_services_eti" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_b2b_services_eti_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "__b2b_services_v_eti_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "__b2b_services_v_eti_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum___b2b_services_v_eti_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  INSERT INTO "pages_eti" (
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label", "button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "block_name"
  )
  SELECT
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label",
  	"button_link_type"::text::"public"."enum_pages_eti_button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "block_name"
  FROM "ed_txt_img";

  INSERT INTO "pages_eti_list" ("_order", "_parent_id", "id", "text")
  SELECT "_order", "_parent_id", "id", "text" FROM "ed_txt_img_list";

  INSERT INTO "__pages_v_eti_v" (
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label", "button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "_uuid", "block_name"
  )
  SELECT
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label",
  	"button_link_type"::text::"public"."enum___pages_v_eti_v_button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "_uuid", "block_name"
  FROM "_ed_txt_img_v";
  SELECT setval(pg_get_serial_sequence('"__pages_v_eti_v"', 'id'), COALESCE((SELECT MAX("id") FROM "__pages_v_eti_v"), 1), (SELECT COUNT(*) > 0 FROM "__pages_v_eti_v"));

  INSERT INTO "__pages_v_eti_v_list" ("_order", "_parent_id", "id", "text", "_uuid")
  SELECT "_order", "_parent_id", "id", "text", "_uuid" FROM "_ed_txt_img_v_list";
  SELECT setval(pg_get_serial_sequence('"__pages_v_eti_v_list"', 'id'), COALESCE((SELECT MAX("id") FROM "__pages_v_eti_v_list"), 1), (SELECT COUNT(*) > 0 FROM "__pages_v_eti_v_list"));

  DROP TABLE "ed_txt_img_list" CASCADE;
  DROP TABLE "ed_txt_img" CASCADE;
  DROP TABLE "_ed_txt_img_v_list" CASCADE;
  DROP TABLE "_ed_txt_img_v" CASCADE;
  ALTER TABLE "pages_eti_list" ADD CONSTRAINT "pages_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_eti" ADD CONSTRAINT "pages_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_eti" ADD CONSTRAINT "pages_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_eti" ADD CONSTRAINT "pages_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_eti_v_list" ADD CONSTRAINT "__pages_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__pages_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__pages_v_eti_v" ADD CONSTRAINT "__pages_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_eti_v" ADD CONSTRAINT "__pages_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__pages_v_eti_v" ADD CONSTRAINT "__pages_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_eti_list" ADD CONSTRAINT "emirates_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_eti" ADD CONSTRAINT "emirates_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_eti" ADD CONSTRAINT "emirates_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_eti" ADD CONSTRAINT "emirates_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__emirates_v_eti_v_list" ADD CONSTRAINT "__emirates_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__emirates_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__emirates_v_eti_v" ADD CONSTRAINT "__emirates_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__emirates_v_eti_v" ADD CONSTRAINT "__emirates_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__emirates_v_eti_v" ADD CONSTRAINT "__emirates_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_eti_list" ADD CONSTRAINT "activities_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_eti" ADD CONSTRAINT "activities_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_eti" ADD CONSTRAINT "activities_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_eti" ADD CONSTRAINT "activities_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__activities_v_eti_v_list" ADD CONSTRAINT "__activities_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__activities_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__activities_v_eti_v" ADD CONSTRAINT "__activities_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__activities_v_eti_v" ADD CONSTRAINT "__activities_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__activities_v_eti_v" ADD CONSTRAINT "__activities_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_eti_list" ADD CONSTRAINT "day_trips_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_eti" ADD CONSTRAINT "day_trips_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_eti" ADD CONSTRAINT "day_trips_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_eti" ADD CONSTRAINT "day_trips_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__day_trips_v_eti_v_list" ADD CONSTRAINT "__day_trips_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__day_trips_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__day_trips_v_eti_v" ADD CONSTRAINT "__day_trips_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__day_trips_v_eti_v" ADD CONSTRAINT "__day_trips_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__day_trips_v_eti_v" ADD CONSTRAINT "__day_trips_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_eti_list" ADD CONSTRAINT "packages_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_eti" ADD CONSTRAINT "packages_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_eti" ADD CONSTRAINT "packages_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_eti" ADD CONSTRAINT "packages_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__packages_v_eti_v_list" ADD CONSTRAINT "__packages_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__packages_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__packages_v_eti_v" ADD CONSTRAINT "__packages_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__packages_v_eti_v" ADD CONSTRAINT "__packages_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__packages_v_eti_v" ADD CONSTRAINT "__packages_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_eti_list" ADD CONSTRAINT "holiday_styles_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_eti" ADD CONSTRAINT "holiday_styles_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_eti" ADD CONSTRAINT "holiday_styles_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_eti" ADD CONSTRAINT "holiday_styles_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__holiday_styles_v_eti_v_list" ADD CONSTRAINT "__holiday_styles_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__holiday_styles_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__holiday_styles_v_eti_v" ADD CONSTRAINT "__holiday_styles_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__holiday_styles_v_eti_v" ADD CONSTRAINT "__holiday_styles_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__holiday_styles_v_eti_v" ADD CONSTRAINT "__holiday_styles_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_eti_list" ADD CONSTRAINT "b2b_services_eti_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_eti"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_eti" ADD CONSTRAINT "b2b_services_eti_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_eti" ADD CONSTRAINT "b2b_services_eti_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_eti" ADD CONSTRAINT "b2b_services_eti_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__b2b_services_v_eti_v_list" ADD CONSTRAINT "__b2b_services_v_eti_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."__b2b_services_v_eti_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "__b2b_services_v_eti_v" ADD CONSTRAINT "__b2b_services_v_eti_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__b2b_services_v_eti_v" ADD CONSTRAINT "__b2b_services_v_eti_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "__b2b_services_v_eti_v" ADD CONSTRAINT "__b2b_services_v_eti_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_eti_list_order_idx" ON "pages_eti_list" USING btree ("_order");
  CREATE INDEX "pages_eti_list_parent_id_idx" ON "pages_eti_list" USING btree ("_parent_id");
  CREATE INDEX "pages_eti_order_idx" ON "pages_eti" USING btree ("_order");
  CREATE INDEX "pages_eti_parent_id_idx" ON "pages_eti" USING btree ("_parent_id");
  CREATE INDEX "pages_eti_path_idx" ON "pages_eti" USING btree ("_path");
  CREATE INDEX "pages_eti_image_idx" ON "pages_eti" USING btree ("image_id");
  CREATE INDEX "pages_eti_download_file_idx" ON "pages_eti" USING btree ("download_file_id");
  CREATE INDEX "__pages_v_eti_v_list_order_idx" ON "__pages_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__pages_v_eti_v_list_parent_id_idx" ON "__pages_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_eti_v_order_idx" ON "__pages_v_eti_v" USING btree ("_order");
  CREATE INDEX "__pages_v_eti_v_parent_id_idx" ON "__pages_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__pages_v_eti_v_path_idx" ON "__pages_v_eti_v" USING btree ("_path");
  CREATE INDEX "__pages_v_eti_v_image_idx" ON "__pages_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__pages_v_eti_v_download_file_idx" ON "__pages_v_eti_v" USING btree ("download_file_id");
  CREATE INDEX "emirates_eti_list_order_idx" ON "emirates_eti_list" USING btree ("_order");
  CREATE INDEX "emirates_eti_list_parent_id_idx" ON "emirates_eti_list" USING btree ("_parent_id");
  CREATE INDEX "emirates_eti_order_idx" ON "emirates_eti" USING btree ("_order");
  CREATE INDEX "emirates_eti_parent_id_idx" ON "emirates_eti" USING btree ("_parent_id");
  CREATE INDEX "emirates_eti_path_idx" ON "emirates_eti" USING btree ("_path");
  CREATE INDEX "emirates_eti_image_idx" ON "emirates_eti" USING btree ("image_id");
  CREATE INDEX "emirates_eti_download_file_idx" ON "emirates_eti" USING btree ("download_file_id");
  CREATE INDEX "__emirates_v_eti_v_list_order_idx" ON "__emirates_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__emirates_v_eti_v_list_parent_id_idx" ON "__emirates_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__emirates_v_eti_v_order_idx" ON "__emirates_v_eti_v" USING btree ("_order");
  CREATE INDEX "__emirates_v_eti_v_parent_id_idx" ON "__emirates_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__emirates_v_eti_v_path_idx" ON "__emirates_v_eti_v" USING btree ("_path");
  CREATE INDEX "__emirates_v_eti_v_image_idx" ON "__emirates_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__emirates_v_eti_v_download_file_idx" ON "__emirates_v_eti_v" USING btree ("download_file_id");
  CREATE INDEX "activities_eti_list_order_idx" ON "activities_eti_list" USING btree ("_order");
  CREATE INDEX "activities_eti_list_parent_id_idx" ON "activities_eti_list" USING btree ("_parent_id");
  CREATE INDEX "activities_eti_order_idx" ON "activities_eti" USING btree ("_order");
  CREATE INDEX "activities_eti_parent_id_idx" ON "activities_eti" USING btree ("_parent_id");
  CREATE INDEX "activities_eti_path_idx" ON "activities_eti" USING btree ("_path");
  CREATE INDEX "activities_eti_image_idx" ON "activities_eti" USING btree ("image_id");
  CREATE INDEX "activities_eti_download_file_idx" ON "activities_eti" USING btree ("download_file_id");
  CREATE INDEX "__activities_v_eti_v_list_order_idx" ON "__activities_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__activities_v_eti_v_list_parent_id_idx" ON "__activities_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__activities_v_eti_v_order_idx" ON "__activities_v_eti_v" USING btree ("_order");
  CREATE INDEX "__activities_v_eti_v_parent_id_idx" ON "__activities_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__activities_v_eti_v_path_idx" ON "__activities_v_eti_v" USING btree ("_path");
  CREATE INDEX "__activities_v_eti_v_image_idx" ON "__activities_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__activities_v_eti_v_download_file_idx" ON "__activities_v_eti_v" USING btree ("download_file_id");
  CREATE INDEX "day_trips_eti_list_order_idx" ON "day_trips_eti_list" USING btree ("_order");
  CREATE INDEX "day_trips_eti_list_parent_id_idx" ON "day_trips_eti_list" USING btree ("_parent_id");
  CREATE INDEX "day_trips_eti_order_idx" ON "day_trips_eti" USING btree ("_order");
  CREATE INDEX "day_trips_eti_parent_id_idx" ON "day_trips_eti" USING btree ("_parent_id");
  CREATE INDEX "day_trips_eti_path_idx" ON "day_trips_eti" USING btree ("_path");
  CREATE INDEX "day_trips_eti_image_idx" ON "day_trips_eti" USING btree ("image_id");
  CREATE INDEX "day_trips_eti_download_file_idx" ON "day_trips_eti" USING btree ("download_file_id");
  CREATE INDEX "__day_trips_v_eti_v_list_order_idx" ON "__day_trips_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__day_trips_v_eti_v_list_parent_id_idx" ON "__day_trips_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__day_trips_v_eti_v_order_idx" ON "__day_trips_v_eti_v" USING btree ("_order");
  CREATE INDEX "__day_trips_v_eti_v_parent_id_idx" ON "__day_trips_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__day_trips_v_eti_v_path_idx" ON "__day_trips_v_eti_v" USING btree ("_path");
  CREATE INDEX "__day_trips_v_eti_v_image_idx" ON "__day_trips_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__day_trips_v_eti_v_download_file_idx" ON "__day_trips_v_eti_v" USING btree ("download_file_id");
  CREATE INDEX "packages_eti_list_order_idx" ON "packages_eti_list" USING btree ("_order");
  CREATE INDEX "packages_eti_list_parent_id_idx" ON "packages_eti_list" USING btree ("_parent_id");
  CREATE INDEX "packages_eti_order_idx" ON "packages_eti" USING btree ("_order");
  CREATE INDEX "packages_eti_parent_id_idx" ON "packages_eti" USING btree ("_parent_id");
  CREATE INDEX "packages_eti_path_idx" ON "packages_eti" USING btree ("_path");
  CREATE INDEX "packages_eti_image_idx" ON "packages_eti" USING btree ("image_id");
  CREATE INDEX "packages_eti_download_file_idx" ON "packages_eti" USING btree ("download_file_id");
  CREATE INDEX "__packages_v_eti_v_list_order_idx" ON "__packages_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__packages_v_eti_v_list_parent_id_idx" ON "__packages_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__packages_v_eti_v_order_idx" ON "__packages_v_eti_v" USING btree ("_order");
  CREATE INDEX "__packages_v_eti_v_parent_id_idx" ON "__packages_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__packages_v_eti_v_path_idx" ON "__packages_v_eti_v" USING btree ("_path");
  CREATE INDEX "__packages_v_eti_v_image_idx" ON "__packages_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__packages_v_eti_v_download_file_idx" ON "__packages_v_eti_v" USING btree ("download_file_id");
  CREATE INDEX "holiday_styles_eti_list_order_idx" ON "holiday_styles_eti_list" USING btree ("_order");
  CREATE INDEX "holiday_styles_eti_list_parent_id_idx" ON "holiday_styles_eti_list" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_eti_order_idx" ON "holiday_styles_eti" USING btree ("_order");
  CREATE INDEX "holiday_styles_eti_parent_id_idx" ON "holiday_styles_eti" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_eti_path_idx" ON "holiday_styles_eti" USING btree ("_path");
  CREATE INDEX "holiday_styles_eti_image_idx" ON "holiday_styles_eti" USING btree ("image_id");
  CREATE INDEX "holiday_styles_eti_download_file_idx" ON "holiday_styles_eti" USING btree ("download_file_id");
  CREATE INDEX "__holiday_styles_v_eti_v_list_order_idx" ON "__holiday_styles_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__holiday_styles_v_eti_v_list_parent_id_idx" ON "__holiday_styles_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__holiday_styles_v_eti_v_order_idx" ON "__holiday_styles_v_eti_v" USING btree ("_order");
  CREATE INDEX "__holiday_styles_v_eti_v_parent_id_idx" ON "__holiday_styles_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__holiday_styles_v_eti_v_path_idx" ON "__holiday_styles_v_eti_v" USING btree ("_path");
  CREATE INDEX "__holiday_styles_v_eti_v_image_idx" ON "__holiday_styles_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__holiday_styles_v_eti_v_download_file_idx" ON "__holiday_styles_v_eti_v" USING btree ("download_file_id");
  CREATE INDEX "b2b_services_eti_list_order_idx" ON "b2b_services_eti_list" USING btree ("_order");
  CREATE INDEX "b2b_services_eti_list_parent_id_idx" ON "b2b_services_eti_list" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_eti_order_idx" ON "b2b_services_eti" USING btree ("_order");
  CREATE INDEX "b2b_services_eti_parent_id_idx" ON "b2b_services_eti" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_eti_path_idx" ON "b2b_services_eti" USING btree ("_path");
  CREATE INDEX "b2b_services_eti_image_idx" ON "b2b_services_eti" USING btree ("image_id");
  CREATE INDEX "b2b_services_eti_download_file_idx" ON "b2b_services_eti" USING btree ("download_file_id");
  CREATE INDEX "__b2b_services_v_eti_v_list_order_idx" ON "__b2b_services_v_eti_v_list" USING btree ("_order");
  CREATE INDEX "__b2b_services_v_eti_v_list_parent_id_idx" ON "__b2b_services_v_eti_v_list" USING btree ("_parent_id");
  CREATE INDEX "__b2b_services_v_eti_v_order_idx" ON "__b2b_services_v_eti_v" USING btree ("_order");
  CREATE INDEX "__b2b_services_v_eti_v_parent_id_idx" ON "__b2b_services_v_eti_v" USING btree ("_parent_id");
  CREATE INDEX "__b2b_services_v_eti_v_path_idx" ON "__b2b_services_v_eti_v" USING btree ("_path");
  CREATE INDEX "__b2b_services_v_eti_v_image_idx" ON "__b2b_services_v_eti_v" USING btree ("image_id");
  CREATE INDEX "__b2b_services_v_eti_v_download_file_idx" ON "__b2b_services_v_eti_v" USING btree ("download_file_id");
  DROP TYPE "public"."enum_ed_txt_img_button_link_type";
  DROP TYPE "public"."enum__ed_txt_img_v_button_link_type";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_ed_txt_img_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__ed_txt_img_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TABLE "ed_txt_img_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "ed_txt_img" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_ed_txt_img_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ed_txt_img_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ed_txt_img_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum__ed_txt_img_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  INSERT INTO "ed_txt_img" (
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label", "button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "block_name"
  )
  SELECT
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label",
  	"button_link_type"::text::"public"."enum_ed_txt_img_button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "block_name"
  FROM "pages_eti";

  INSERT INTO "ed_txt_img_list" ("_order", "_parent_id", "id", "text")
  SELECT "_order", "_parent_id", "id", "text" FROM "pages_eti_list";

  INSERT INTO "_ed_txt_img_v" (
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label", "button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "_uuid", "block_name"
  )
  SELECT
  	"_order", "_parent_id", "_path", "id", "settings_hidden", "settings_anchor_id",
  	"heading", "body", "image_id", "button_label",
  	"button_link_type"::text::"public"."enum__ed_txt_img_v_button_link_type",
  	"button_link_internal_path", "button_link_url", "button_link_new_tab",
  	"download_file_id", "_uuid", "block_name"
  FROM "__pages_v_eti_v";
  SELECT setval(pg_get_serial_sequence('"_ed_txt_img_v"', 'id'), COALESCE((SELECT MAX("id") FROM "_ed_txt_img_v"), 1), (SELECT COUNT(*) > 0 FROM "_ed_txt_img_v"));

  INSERT INTO "_ed_txt_img_v_list" ("_order", "_parent_id", "id", "text", "_uuid")
  SELECT "_order", "_parent_id", "id", "text", "_uuid" FROM "__pages_v_eti_v_list";
  SELECT setval(pg_get_serial_sequence('"_ed_txt_img_v_list"', 'id'), COALESCE((SELECT MAX("id") FROM "_ed_txt_img_v_list"), 1), (SELECT COUNT(*) > 0 FROM "_ed_txt_img_v_list"));

  DROP TABLE "pages_eti_list" CASCADE;
  DROP TABLE "pages_eti" CASCADE;
  DROP TABLE "__pages_v_eti_v_list" CASCADE;
  DROP TABLE "__pages_v_eti_v" CASCADE;
  DROP TABLE "emirates_eti_list" CASCADE;
  DROP TABLE "emirates_eti" CASCADE;
  DROP TABLE "__emirates_v_eti_v_list" CASCADE;
  DROP TABLE "__emirates_v_eti_v" CASCADE;
  DROP TABLE "activities_eti_list" CASCADE;
  DROP TABLE "activities_eti" CASCADE;
  DROP TABLE "__activities_v_eti_v_list" CASCADE;
  DROP TABLE "__activities_v_eti_v" CASCADE;
  DROP TABLE "day_trips_eti_list" CASCADE;
  DROP TABLE "day_trips_eti" CASCADE;
  DROP TABLE "__day_trips_v_eti_v_list" CASCADE;
  DROP TABLE "__day_trips_v_eti_v" CASCADE;
  DROP TABLE "packages_eti_list" CASCADE;
  DROP TABLE "packages_eti" CASCADE;
  DROP TABLE "__packages_v_eti_v_list" CASCADE;
  DROP TABLE "__packages_v_eti_v" CASCADE;
  DROP TABLE "holiday_styles_eti_list" CASCADE;
  DROP TABLE "holiday_styles_eti" CASCADE;
  DROP TABLE "__holiday_styles_v_eti_v_list" CASCADE;
  DROP TABLE "__holiday_styles_v_eti_v" CASCADE;
  DROP TABLE "b2b_services_eti_list" CASCADE;
  DROP TABLE "b2b_services_eti" CASCADE;
  DROP TABLE "__b2b_services_v_eti_v_list" CASCADE;
  DROP TABLE "__b2b_services_v_eti_v" CASCADE;
  ALTER TABLE "ed_txt_img_list" ADD CONSTRAINT "ed_txt_img_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ed_txt_img"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ed_txt_img" ADD CONSTRAINT "ed_txt_img_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ed_txt_img" ADD CONSTRAINT "ed_txt_img_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ed_txt_img" ADD CONSTRAINT "ed_txt_img_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v_list" ADD CONSTRAINT "_ed_txt_img_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ed_txt_img_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v" ADD CONSTRAINT "_ed_txt_img_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v" ADD CONSTRAINT "_ed_txt_img_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v" ADD CONSTRAINT "_ed_txt_img_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "ed_txt_img_list_order_idx" ON "ed_txt_img_list" USING btree ("_order");
  CREATE INDEX "ed_txt_img_list_parent_id_idx" ON "ed_txt_img_list" USING btree ("_parent_id");
  CREATE INDEX "ed_txt_img_order_idx" ON "ed_txt_img" USING btree ("_order");
  CREATE INDEX "ed_txt_img_parent_id_idx" ON "ed_txt_img" USING btree ("_parent_id");
  CREATE INDEX "ed_txt_img_path_idx" ON "ed_txt_img" USING btree ("_path");
  CREATE INDEX "ed_txt_img_image_idx" ON "ed_txt_img" USING btree ("image_id");
  CREATE INDEX "ed_txt_img_download_file_idx" ON "ed_txt_img" USING btree ("download_file_id");
  CREATE INDEX "_ed_txt_img_v_list_order_idx" ON "_ed_txt_img_v_list" USING btree ("_order");
  CREATE INDEX "_ed_txt_img_v_list_parent_id_idx" ON "_ed_txt_img_v_list" USING btree ("_parent_id");
  CREATE INDEX "_ed_txt_img_v_order_idx" ON "_ed_txt_img_v" USING btree ("_order");
  CREATE INDEX "_ed_txt_img_v_parent_id_idx" ON "_ed_txt_img_v" USING btree ("_parent_id");
  CREATE INDEX "_ed_txt_img_v_path_idx" ON "_ed_txt_img_v" USING btree ("_path");
  CREATE INDEX "_ed_txt_img_v_image_idx" ON "_ed_txt_img_v" USING btree ("image_id");
  CREATE INDEX "_ed_txt_img_v_download_file_idx" ON "_ed_txt_img_v" USING btree ("download_file_id");
  DROP TYPE "public"."enum_pages_eti_button_link_type";
  DROP TYPE "public"."enum___pages_v_eti_v_button_link_type";
  DROP TYPE "public"."enum_emirates_eti_button_link_type";
  DROP TYPE "public"."enum___emirates_v_eti_v_button_link_type";
  DROP TYPE "public"."enum_activities_eti_button_link_type";
  DROP TYPE "public"."enum___activities_v_eti_v_button_link_type";
  DROP TYPE "public"."enum_day_trips_eti_button_link_type";
  DROP TYPE "public"."enum___day_trips_v_eti_v_button_link_type";
  DROP TYPE "public"."enum_packages_eti_button_link_type";
  DROP TYPE "public"."enum___packages_v_eti_v_button_link_type";
  DROP TYPE "public"."enum_holiday_styles_eti_button_link_type";
  DROP TYPE "public"."enum___holiday_styles_v_eti_v_button_link_type";
  DROP TYPE "public"."enum_b2b_services_eti_button_link_type";
  DROP TYPE "public"."enum___b2b_services_v_eti_v_button_link_type";`)
}
```
