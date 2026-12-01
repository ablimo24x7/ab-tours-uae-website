import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_partners_group" ADD VALUE 'Other';
  ALTER TYPE "public"."enum__partners_v_version_group" ADD VALUE 'Other';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "partners" ALTER COLUMN "group" SET DATA TYPE text;
  DROP TYPE "public"."enum_partners_group";
  CREATE TYPE "public"."enum_partners_group" AS ENUM('Hotels & resorts', 'Attractions', 'Airlines & cruise lines');
  ALTER TABLE "partners" ALTER COLUMN "group" SET DATA TYPE "public"."enum_partners_group" USING "group"::"public"."enum_partners_group";
  ALTER TABLE "_partners_v" ALTER COLUMN "version_group" SET DATA TYPE text;
  DROP TYPE "public"."enum__partners_v_version_group";
  CREATE TYPE "public"."enum__partners_v_version_group" AS ENUM('Hotels & resorts', 'Attractions', 'Airlines & cruise lines');
  ALTER TABLE "_partners_v" ALTER COLUMN "version_group" SET DATA TYPE "public"."enum__partners_v_version_group" USING "version_group"::"public"."enum__partners_v_version_group";`)
}
