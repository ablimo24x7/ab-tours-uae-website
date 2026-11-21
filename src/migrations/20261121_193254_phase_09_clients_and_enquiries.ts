import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_clients_client_type" AS ENUM('Individual', 'Travel agency / tour operator', 'Hotel or attraction', 'Corporate client', 'Other supplier');
  CREATE TYPE "public"."enum_enquiries_type" AS ENUM('quote_panel', 'request_a_quote', 'consultation', 'partner', 'enquiry_band');
  CREATE TYPE "public"."enum_enquiries_route" AS ENUM('leisure', 'outbound', 'b2b');
  CREATE TYPE "public"."enum_enquiries_status" AS ENUM('new', 'contacted', 'proposal_sent', 'won', 'lost');
  CREATE TABLE "clients_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar NOT NULL
  );
  
  CREATE TABLE "clients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar,
  	"phone" varchar,
  	"country" varchar,
  	"company" varchar,
  	"client_type" "enum_clients_client_type" DEFAULT 'Individual',
  	"preferred_contact" varchar,
  	"first_source_page" varchar,
  	"first_enquiry_date" timestamp(3) with time zone,
  	"last_enquiry_date" timestamp(3) with time zone,
  	"owner_id" integer,
  	"internal_notes" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "enquiries_internal_notes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"note" varchar NOT NULL,
  	"author_id" integer,
  	"date" timestamp(3) with time zone
  );
  
  CREATE TABLE "enquiries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_enquiries_type" NOT NULL,
  	"client_id" integer NOT NULL,
  	"interested_in" varchar,
  	"source_page" varchar,
  	"route" "enum_enquiries_route" NOT NULL,
  	"status" "enum_enquiries_status" DEFAULT 'new' NOT NULL,
  	"owner_id" integer,
  	"submitter_name" varchar,
  	"submitter_email" varchar,
  	"submitter_phone" varchar,
  	"travel_dates" varchar,
  	"nights" numeric,
  	"adults" numeric,
  	"children" numeric,
  	"where_to" varchar,
  	"budget" varchar,
  	"preferred_contact" varchar,
  	"consultation_topic" varchar,
  	"consultation_method" varchar,
  	"preferred_date" varchar,
  	"time_slot" varchar,
  	"partner_type" varchar,
  	"company" varchar,
  	"country" varchar,
  	"licence_number" varchar,
  	"message" varchar,
  	"utm_source" varchar,
  	"utm_medium" varchar,
  	"utm_campaign" varchar,
  	"raw_submission" jsonb,
  	"email_status" varchar,
  	"email_error" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "enquiries_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "clients_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "enquiries_id" integer;
  ALTER TABLE "clients_tags" ADD CONSTRAINT "clients_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "clients" ADD CONSTRAINT "clients_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "enquiries_internal_notes" ADD CONSTRAINT "enquiries_internal_notes_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "enquiries_internal_notes" ADD CONSTRAINT "enquiries_internal_notes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "enquiries" ADD CONSTRAINT "enquiries_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "enquiries_rels" ADD CONSTRAINT "enquiries_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries_rels" ADD CONSTRAINT "enquiries_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries_rels" ADD CONSTRAINT "enquiries_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries_rels" ADD CONSTRAINT "enquiries_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries_rels" ADD CONSTRAINT "enquiries_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "enquiries_rels" ADD CONSTRAINT "enquiries_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "clients_tags_order_idx" ON "clients_tags" USING btree ("_order");
  CREATE INDEX "clients_tags_parent_id_idx" ON "clients_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "clients_email_idx" ON "clients" USING btree ("email");
  CREATE INDEX "clients_phone_idx" ON "clients" USING btree ("phone");
  CREATE INDEX "clients_owner_idx" ON "clients" USING btree ("owner_id");
  CREATE INDEX "clients_updated_at_idx" ON "clients" USING btree ("updated_at");
  CREATE INDEX "clients_created_at_idx" ON "clients" USING btree ("created_at");
  CREATE INDEX "enquiries_internal_notes_order_idx" ON "enquiries_internal_notes" USING btree ("_order");
  CREATE INDEX "enquiries_internal_notes_parent_id_idx" ON "enquiries_internal_notes" USING btree ("_parent_id");
  CREATE INDEX "enquiries_internal_notes_author_idx" ON "enquiries_internal_notes" USING btree ("author_id");
  CREATE INDEX "enquiries_client_idx" ON "enquiries" USING btree ("client_id");
  CREATE INDEX "enquiries_owner_idx" ON "enquiries" USING btree ("owner_id");
  CREATE INDEX "enquiries_updated_at_idx" ON "enquiries" USING btree ("updated_at");
  CREATE INDEX "enquiries_created_at_idx" ON "enquiries" USING btree ("created_at");
  CREATE INDEX "enquiries_rels_order_idx" ON "enquiries_rels" USING btree ("order");
  CREATE INDEX "enquiries_rels_parent_idx" ON "enquiries_rels" USING btree ("parent_id");
  CREATE INDEX "enquiries_rels_path_idx" ON "enquiries_rels" USING btree ("path");
  CREATE INDEX "enquiries_rels_emirates_id_idx" ON "enquiries_rels" USING btree ("emirates_id");
  CREATE INDEX "enquiries_rels_day_trips_id_idx" ON "enquiries_rels" USING btree ("day_trips_id");
  CREATE INDEX "enquiries_rels_packages_id_idx" ON "enquiries_rels" USING btree ("packages_id");
  CREATE INDEX "enquiries_rels_holiday_styles_id_idx" ON "enquiries_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "enquiries_rels_b2b_services_id_idx" ON "enquiries_rels" USING btree ("b2b_services_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_clients_fk" FOREIGN KEY ("clients_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_enquiries_fk" FOREIGN KEY ("enquiries_id") REFERENCES "public"."enquiries"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_clients_id_idx" ON "payload_locked_documents_rels" USING btree ("clients_id");
  CREATE INDEX "payload_locked_documents_rels_enquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("enquiries_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "clients_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "clients" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "enquiries_internal_notes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "enquiries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "enquiries_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "clients_tags" CASCADE;
  DROP TABLE "clients" CASCADE;
  DROP TABLE "enquiries_internal_notes" CASCADE;
  DROP TABLE "enquiries" CASCADE;
  DROP TABLE "enquiries_rels" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_clients_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_enquiries_fk";
  
  DROP INDEX "payload_locked_documents_rels_clients_id_idx";
  DROP INDEX "payload_locked_documents_rels_enquiries_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "clients_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "enquiries_id";
  DROP TYPE "public"."enum_clients_client_type";
  DROP TYPE "public"."enum_enquiries_type";
  DROP TYPE "public"."enum_enquiries_route";
  DROP TYPE "public"."enum_enquiries_status";`)
}
