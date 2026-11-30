import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."ps_grp" AS ENUM('homepage', 'Hotels & resorts', 'Attractions', 'Airlines & cruise lines');
  ALTER TABLE "pages_blocks_partners_strip" ADD COLUMN "heading" varchar;
  ALTER TABLE "pages_blocks_partners_strip" ADD COLUMN "filter_group" "ps_grp" DEFAULT 'homepage';
  ALTER TABLE "_pages_v_blocks_partners_strip" ADD COLUMN "heading" varchar;
  ALTER TABLE "_pages_v_blocks_partners_strip" ADD COLUMN "filter_group" "ps_grp" DEFAULT 'homepage';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_partners_strip" DROP COLUMN "heading";
  ALTER TABLE "pages_blocks_partners_strip" DROP COLUMN "filter_group";
  ALTER TABLE "_pages_v_blocks_partners_strip" DROP COLUMN "heading";
  ALTER TABLE "_pages_v_blocks_partners_strip" DROP COLUMN "filter_group";
  DROP TYPE "public"."ps_grp";`)
}
