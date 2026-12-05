import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_packages_style" ADD VALUE 'Culture · Heritage' BEFORE 'Family';
  ALTER TYPE "public"."enum_packages_style" ADD VALUE 'Family · Couples' BEFORE 'Desert';
  ALTER TYPE "public"."enum_packages_style" ADD VALUE 'Shopping' BEFORE 'Desert';
  ALTER TYPE "public"."enum__packages_v_version_style" ADD VALUE 'Culture · Heritage' BEFORE 'Family';
  ALTER TYPE "public"."enum__packages_v_version_style" ADD VALUE 'Family · Couples' BEFORE 'Desert';
  ALTER TYPE "public"."enum__packages_v_version_style" ADD VALUE 'Shopping' BEFORE 'Desert';
  ALTER TYPE "public"."enum_destinations_region" ADD VALUE 'Europe' BEFORE 'Europe & Mediterranean';
  ALTER TYPE "public"."enum_destinations_region" ADD VALUE 'Scandinavia' BEFORE 'Asia';
  ALTER TYPE "public"."enum__destinations_v_version_region" ADD VALUE 'Europe' BEFORE 'Europe & Mediterranean';
  ALTER TYPE "public"."enum__destinations_v_version_region" ADD VALUE 'Scandinavia' BEFORE 'Asia';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "packages" ALTER COLUMN "style" SET DATA TYPE text;
  DROP TYPE "public"."enum_packages_style";
  CREATE TYPE "public"."enum_packages_style" AS ENUM('Culture', 'Family', 'Desert', 'Adventure');
  ALTER TABLE "packages" ALTER COLUMN "style" SET DATA TYPE "public"."enum_packages_style" USING "style"::"public"."enum_packages_style";
  ALTER TABLE "_packages_v" ALTER COLUMN "version_style" SET DATA TYPE text;
  DROP TYPE "public"."enum__packages_v_version_style";
  CREATE TYPE "public"."enum__packages_v_version_style" AS ENUM('Culture', 'Family', 'Desert', 'Adventure');
  ALTER TABLE "_packages_v" ALTER COLUMN "version_style" SET DATA TYPE "public"."enum__packages_v_version_style" USING "version_style"::"public"."enum__packages_v_version_style";
  ALTER TABLE "destinations" ALTER COLUMN "region" SET DATA TYPE text;
  DROP TYPE "public"."enum_destinations_region";
  CREATE TYPE "public"."enum_destinations_region" AS ENUM('Middle East & Gulf', 'Caucasus & Central Asia', 'Europe & Mediterranean', 'Asia', 'Indian Ocean', 'Africa', 'Americas');
  ALTER TABLE "destinations" ALTER COLUMN "region" SET DATA TYPE "public"."enum_destinations_region" USING "region"::"public"."enum_destinations_region";
  ALTER TABLE "_destinations_v" ALTER COLUMN "version_region" SET DATA TYPE text;
  DROP TYPE "public"."enum__destinations_v_version_region";
  CREATE TYPE "public"."enum__destinations_v_version_region" AS ENUM('Middle East & Gulf', 'Caucasus & Central Asia', 'Europe & Mediterranean', 'Asia', 'Indian Ocean', 'Africa', 'Americas');
  ALTER TABLE "_destinations_v" ALTER COLUMN "version_region" SET DATA TYPE "public"."enum__destinations_v_version_region" USING "version_region"::"public"."enum__destinations_v_version_region";`)
}
