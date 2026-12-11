import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "destinations_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"details" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "_destinations_v_version_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"details" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  ALTER TABLE "form_settings" ALTER COLUMN "reply_time_promise" DROP DEFAULT;
  ALTER TABLE "form_settings" ALTER COLUMN "thank_you_text" SET DEFAULT 'We''ve received your request and our team will be in touch shortly.';
  ALTER TABLE "form_settings" ADD COLUMN "messages_quote_success" varchar DEFAULT 'Thank you, {name}. We''ve received your request and our team will be in touch shortly.';
  ALTER TABLE "form_settings" ADD COLUMN "messages_consultation_success" varchar DEFAULT 'Thank you, {name}. We''ve received your request and our team will be in touch shortly.';
  ALTER TABLE "form_settings" ADD COLUMN "messages_partner_success" varchar DEFAULT 'Thank you, {name}. We''ve received your request and our team will be in touch shortly.';
  ALTER TABLE "form_settings" ADD COLUMN "messages_quick_enquiry_success" varchar DEFAULT 'Thank you, {name}. We''ve received your request and our team will be in touch shortly.';
  ALTER TABLE "form_settings" ADD COLUMN "messages_error_message" varchar DEFAULT 'Unable to submit your request. Please try again.';
  ALTER TABLE "destinations_days" ADD CONSTRAINT "destinations_days_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "destinations_days" ADD CONSTRAINT "destinations_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_destinations_v_version_days" ADD CONSTRAINT "_destinations_v_version_days_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_destinations_v_version_days" ADD CONSTRAINT "_destinations_v_version_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_destinations_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "destinations_days_order_idx" ON "destinations_days" USING btree ("_order");
  CREATE INDEX "destinations_days_parent_id_idx" ON "destinations_days" USING btree ("_parent_id");
  CREATE INDEX "destinations_days_image_idx" ON "destinations_days" USING btree ("image_id");
  CREATE INDEX "_destinations_v_version_days_order_idx" ON "_destinations_v_version_days" USING btree ("_order");
  CREATE INDEX "_destinations_v_version_days_parent_id_idx" ON "_destinations_v_version_days" USING btree ("_parent_id");
  CREATE INDEX "_destinations_v_version_days_image_idx" ON "_destinations_v_version_days" USING btree ("image_id");
  ALTER TABLE "destinations" DROP COLUMN "long_description";
  ALTER TABLE "_destinations_v" DROP COLUMN "version_long_description";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "destinations_days" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_destinations_v_version_days" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "destinations_days" CASCADE;
  DROP TABLE "_destinations_v_version_days" CASCADE;
  ALTER TABLE "form_settings" ALTER COLUMN "reply_time_promise" SET DEFAULT '[response time]';
  ALTER TABLE "form_settings" ALTER COLUMN "thank_you_text" SET DEFAULT 'Our team will reply within [response time].';
  ALTER TABLE "destinations" ADD COLUMN "long_description" varchar;
  ALTER TABLE "_destinations_v" ADD COLUMN "version_long_description" varchar;
  ALTER TABLE "form_settings" DROP COLUMN "messages_quote_success";
  ALTER TABLE "form_settings" DROP COLUMN "messages_consultation_success";
  ALTER TABLE "form_settings" DROP COLUMN "messages_partner_success";
  ALTER TABLE "form_settings" DROP COLUMN "messages_quick_enquiry_success";
  ALTER TABLE "form_settings" DROP COLUMN "messages_error_message";`)
}
