import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "destinations" ADD COLUMN "trip_length" varchar;
  ALTER TABLE "_destinations_v" ADD COLUMN "version_trip_length" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "destinations" DROP COLUMN "trip_length";
  ALTER TABLE "_destinations_v" DROP COLUMN "version_trip_length";`)
}
