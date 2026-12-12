import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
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
  CREATE INDEX "_packages_v_version_extra_stops_emirate_idx" ON "_packages_v_version_extra_stops" USING btree ("emirate_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "packages_extra_stops" CASCADE;
  DROP TABLE "_packages_v_version_extra_stops" CASCADE;`)
}
