import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_destinations_region" AS ENUM('Middle East & Gulf', 'Caucasus & Central Asia', 'Europe & Mediterranean', 'Asia', 'Indian Ocean', 'Africa', 'Americas');
  CREATE TYPE "public"."enum__destinations_v_version_region" AS ENUM('Middle East & Gulf', 'Caucasus & Central Asia', 'Europe & Mediterranean', 'Asia', 'Indian Ocean', 'Africa', 'Americas');
  ALTER TABLE "pages_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "pages_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_pages_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "emirates_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "emirates_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_emirates_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_emirates_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "activities_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "activities_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_activities_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_activities_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "day_trips_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "day_trips_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_day_trips_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_day_trips_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "packages_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "packages_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_packages_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_packages_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "holiday_styles_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "holiday_styles_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "holiday_styles" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_holiday_styles_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_holiday_styles_v" ADD COLUMN "version_show_filters" boolean DEFAULT true;
  ALTER TABLE "destinations" ADD COLUMN "region" "enum_destinations_region";
  ALTER TABLE "_destinations_v" ADD COLUMN "version_region" "enum__destinations_v_version_region";
  ALTER TABLE "b2b_services_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "b2b_services_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ADD COLUMN "show_filters" boolean DEFAULT true;
  ALTER TABLE "_b2b_services_v_blocks_package_rows" ADD COLUMN "show_filters" boolean DEFAULT true;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "pages_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_pages_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_pages_v_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "emirates_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "emirates_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_emirates_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_emirates_v_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "activities_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "activities_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_activities_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_activities_v_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "day_trips_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "day_trips_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_day_trips_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_day_trips_v_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "packages_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "packages_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_packages_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_packages_v_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "holiday_styles_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "holiday_styles_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "holiday_styles" DROP COLUMN "show_filters";
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_holiday_styles_v_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_holiday_styles_v" DROP COLUMN "version_show_filters";
  ALTER TABLE "destinations" DROP COLUMN "region";
  ALTER TABLE "_destinations_v" DROP COLUMN "version_region";
  ALTER TABLE "b2b_services_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "b2b_services_blocks_package_rows" DROP COLUMN "show_filters";
  ALTER TABLE "_b2b_services_v_blocks_card_grid" DROP COLUMN "show_filters";
  ALTER TABLE "_b2b_services_v_blocks_package_rows" DROP COLUMN "show_filters";
  DROP TYPE "public"."enum_destinations_region";
  DROP TYPE "public"."enum__destinations_v_version_region";`)
}
