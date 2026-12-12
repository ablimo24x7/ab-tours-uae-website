import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_packages_style" ADD VALUE 'Adventure · Outdoor';
  ALTER TYPE "public"."enum__packages_v_version_style" ADD VALUE 'Adventure · Outdoor';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "packages" ALTER COLUMN "style" SET DATA TYPE text;
  UPDATE "packages" SET "style" = 'Adventure' WHERE "style" = 'Adventure · Outdoor';
  DROP TYPE "public"."enum_packages_style";
  CREATE TYPE "public"."enum_packages_style" AS ENUM('Culture', 'Culture · Heritage', 'Family', 'Family · Couples', 'Shopping', 'Desert', 'Adventure');
  ALTER TABLE "packages" ALTER COLUMN "style" SET DATA TYPE "public"."enum_packages_style" USING "style"::"public"."enum_packages_style";
  ALTER TABLE "_packages_v" ALTER COLUMN "version_style" SET DATA TYPE text;
  UPDATE "_packages_v" SET "version_style" = 'Adventure' WHERE "version_style" = 'Adventure · Outdoor';
  DROP TYPE "public"."enum__packages_v_version_style";
  CREATE TYPE "public"."enum__packages_v_version_style" AS ENUM('Culture', 'Culture · Heritage', 'Family', 'Family · Couples', 'Shopping', 'Desert', 'Adventure');
  ALTER TABLE "_packages_v" ALTER COLUMN "version_style" SET DATA TYPE "public"."enum__packages_v_version_style" USING "version_style"::"public"."enum__packages_v_version_style";`)
}
