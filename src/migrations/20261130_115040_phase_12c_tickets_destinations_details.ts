import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "tickets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer
  );
  
  CREATE TABLE "_tickets_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer
  );
  
  CREATE TABLE "destinations_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "_destinations_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  ALTER TABLE "emirates" ADD COLUMN "best_time_details" varchar;
  ALTER TABLE "emirates" ADD COLUMN "getting_there_details" varchar;
  ALTER TABLE "emirates" ADD COLUMN "visa_note_details" varchar;
  ALTER TABLE "emirates" ADD COLUMN "transfers_details" varchar;
  ALTER TABLE "_emirates_v" ADD COLUMN "version_best_time_details" varchar;
  ALTER TABLE "_emirates_v" ADD COLUMN "version_getting_there_details" varchar;
  ALTER TABLE "_emirates_v" ADD COLUMN "version_visa_note_details" varchar;
  ALTER TABLE "_emirates_v" ADD COLUMN "version_transfers_details" varchar;
  ALTER TABLE "tickets" ADD COLUMN "slug" varchar;
  ALTER TABLE "_tickets_v" ADD COLUMN "version_slug" varchar;
  ALTER TABLE "destinations" ADD COLUMN "slug" varchar;
  ALTER TABLE "destinations" ADD COLUMN "long_description" varchar;
  ALTER TABLE "_destinations_v" ADD COLUMN "version_slug" varchar;
  ALTER TABLE "_destinations_v" ADD COLUMN "version_long_description" varchar;
  UPDATE "tickets"
    SET "slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE "slug" IS NULL AND "name" IS NOT NULL;
  UPDATE "_tickets_v"
    SET "version_slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("version_name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE "version_slug" IS NULL AND "version_name" IS NOT NULL;
  UPDATE "destinations"
    SET "slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE "slug" IS NULL AND "name" IS NOT NULL;
  UPDATE "_destinations_v"
    SET "version_slug" = trim(both '-' from regexp_replace(lower(replace(coalesce("version_name", ''), '&', 'and')), '[^a-z0-9]+', '-', 'g'))
    WHERE "version_slug" IS NULL AND "version_name" IS NOT NULL;
  ALTER TABLE "tickets_rels" ADD CONSTRAINT "tickets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tickets_rels" ADD CONSTRAINT "tickets_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tickets_v_rels" ADD CONSTRAINT "_tickets_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tickets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tickets_v_rels" ADD CONSTRAINT "_tickets_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "destinations_gallery" ADD CONSTRAINT "destinations_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "destinations_gallery" ADD CONSTRAINT "destinations_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_destinations_v_version_gallery" ADD CONSTRAINT "_destinations_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_destinations_v_version_gallery" ADD CONSTRAINT "_destinations_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_destinations_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "tickets_rels_order_idx" ON "tickets_rels" USING btree ("order");
  CREATE INDEX "tickets_rels_parent_idx" ON "tickets_rels" USING btree ("parent_id");
  CREATE INDEX "tickets_rels_path_idx" ON "tickets_rels" USING btree ("path");
  CREATE INDEX "tickets_rels_faqs_id_idx" ON "tickets_rels" USING btree ("faqs_id");
  CREATE INDEX "_tickets_v_rels_order_idx" ON "_tickets_v_rels" USING btree ("order");
  CREATE INDEX "_tickets_v_rels_parent_idx" ON "_tickets_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tickets_v_rels_path_idx" ON "_tickets_v_rels" USING btree ("path");
  CREATE INDEX "_tickets_v_rels_faqs_id_idx" ON "_tickets_v_rels" USING btree ("faqs_id");
  CREATE INDEX "destinations_gallery_order_idx" ON "destinations_gallery" USING btree ("_order");
  CREATE INDEX "destinations_gallery_parent_id_idx" ON "destinations_gallery" USING btree ("_parent_id");
  CREATE INDEX "destinations_gallery_image_idx" ON "destinations_gallery" USING btree ("image_id");
  CREATE INDEX "_destinations_v_version_gallery_order_idx" ON "_destinations_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_destinations_v_version_gallery_parent_id_idx" ON "_destinations_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_destinations_v_version_gallery_image_idx" ON "_destinations_v_version_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "tickets_slug_idx" ON "tickets" USING btree ("slug");
  CREATE INDEX "_tickets_v_version_version_slug_idx" ON "_tickets_v" USING btree ("version_slug");
  CREATE UNIQUE INDEX "destinations_slug_idx" ON "destinations" USING btree ("slug");
  CREATE INDEX "_destinations_v_version_version_slug_idx" ON "_destinations_v" USING btree ("version_slug");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "tickets_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tickets_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "destinations_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_destinations_v_version_gallery" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "tickets_rels" CASCADE;
  DROP TABLE "_tickets_v_rels" CASCADE;
  DROP TABLE "destinations_gallery" CASCADE;
  DROP TABLE "_destinations_v_version_gallery" CASCADE;
  DROP INDEX "tickets_slug_idx";
  DROP INDEX "_tickets_v_version_version_slug_idx";
  DROP INDEX "destinations_slug_idx";
  DROP INDEX "_destinations_v_version_version_slug_idx";
  ALTER TABLE "emirates" DROP COLUMN "best_time_details";
  ALTER TABLE "emirates" DROP COLUMN "getting_there_details";
  ALTER TABLE "emirates" DROP COLUMN "visa_note_details";
  ALTER TABLE "emirates" DROP COLUMN "transfers_details";
  ALTER TABLE "_emirates_v" DROP COLUMN "version_best_time_details";
  ALTER TABLE "_emirates_v" DROP COLUMN "version_getting_there_details";
  ALTER TABLE "_emirates_v" DROP COLUMN "version_visa_note_details";
  ALTER TABLE "_emirates_v" DROP COLUMN "version_transfers_details";
  ALTER TABLE "tickets" DROP COLUMN "slug";
  ALTER TABLE "_tickets_v" DROP COLUMN "version_slug";
  ALTER TABLE "destinations" DROP COLUMN "slug";
  ALTER TABLE "destinations" DROP COLUMN "long_description";
  ALTER TABLE "_destinations_v" DROP COLUMN "version_slug";
  ALTER TABLE "_destinations_v" DROP COLUMN "version_long_description";`)
}
