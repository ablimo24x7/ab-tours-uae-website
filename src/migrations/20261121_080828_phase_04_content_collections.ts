import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_emirates_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_day_trips_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum_day_trips_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_packages_style" AS ENUM('Culture', 'Family', 'Desert', 'Adventure');
  CREATE TYPE "public"."enum_packages_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum_packages_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_tickets_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum_tickets_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_holiday_styles_variant" AS ENUM('standard', 'bespoke');
  CREATE TYPE "public"."enum_holiday_styles_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_destinations_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum_destinations_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_b2b_services_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_adventures_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_partners_group" AS ENUM('Hotels & resorts', 'Attractions', 'Airlines & cruise lines');
  CREATE TYPE "public"."enum_partners_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_testimonials_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_guides_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_blog_posts_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_faqs_group" AS ENUM('UAE experiences', 'International holidays', 'B2B & corporate');
  CREATE TYPE "public"."enum_faqs_market" AS ENUM('UAE');
  CREATE TABLE "emirates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"intro" varchar NOT NULL,
  	"cover_image_id" integer,
  	"cover_video_id" integer,
  	"card_image_id" integer,
  	"story_heading" varchar,
  	"story" jsonb,
  	"story_image_id" integer,
  	"best_time" varchar DEFAULT '[Months]',
  	"getting_there" varchar DEFAULT '[From Dubai: time]',
  	"visa_note" varchar DEFAULT 'Depends on passport',
  	"transfers" varchar DEFAULT 'AB Transport',
  	"enquiry_band_heading" varchar,
  	"section_controls_story_hidden" boolean DEFAULT false,
  	"section_controls_story_heading" varchar,
  	"section_controls_story_intro" varchar,
  	"section_controls_adventures_hidden" boolean DEFAULT false,
  	"section_controls_adventures_heading" varchar,
  	"section_controls_adventures_intro" varchar,
  	"section_controls_day_trips_hidden" boolean DEFAULT false,
  	"section_controls_day_trips_heading" varchar,
  	"section_controls_day_trips_intro" varchar,
  	"section_controls_packages_hidden" boolean DEFAULT false,
  	"section_controls_packages_heading" varchar,
  	"section_controls_packages_intro" varchar,
  	"section_controls_tickets_hidden" boolean DEFAULT false,
  	"section_controls_tickets_heading" varchar,
  	"section_controls_tickets_intro" varchar,
  	"section_controls_good_to_know_hidden" boolean DEFAULT false,
  	"section_controls_good_to_know_heading" varchar,
  	"section_controls_good_to_know_intro" varchar,
  	"section_controls_faqs_hidden" boolean DEFAULT false,
  	"section_controls_faqs_heading" varchar,
  	"section_controls_faqs_intro" varchar,
  	"section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"section_controls_enquiry_band_heading" varchar,
  	"section_controls_enquiry_band_intro" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"market" "enum_emirates_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "emirates_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer
  );
  
  CREATE TABLE "day_trips_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "day_trips_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "day_trips_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "day_trips" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"emirate_id" integer NOT NULL,
  	"short_description" varchar NOT NULL,
  	"card_image_id" integer,
  	"duration_and_transport" varchar DEFAULT 'Full day · private transport',
  	"pickup" varchar,
  	"price_price_type" "enum_day_trips_price_price_type" DEFAULT 'onRequest' NOT NULL,
  	"price_amount_a_e_d" numeric,
  	"price_price_note" varchar DEFAULT 'per person',
  	"section_controls_key_facts_hidden" boolean DEFAULT false,
  	"section_controls_key_facts_heading" varchar,
  	"section_controls_key_facts_intro" varchar,
  	"section_controls_highlights_and_included_hidden" boolean DEFAULT false,
  	"section_controls_highlights_and_included_heading" varchar,
  	"section_controls_highlights_and_included_intro" varchar,
  	"section_controls_gallery_hidden" boolean DEFAULT false,
  	"section_controls_gallery_heading" varchar,
  	"section_controls_gallery_intro" varchar,
  	"section_controls_faqs_hidden" boolean DEFAULT false,
  	"section_controls_faqs_heading" varchar,
  	"section_controls_faqs_intro" varchar,
  	"section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"section_controls_enquiry_band_heading" varchar,
  	"section_controls_enquiry_band_intro" varchar,
  	"market" "enum_day_trips_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "day_trips_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer
  );
  
  CREATE TABLE "packages_itinerary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"place" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "packages_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "packages_shaped_around_you" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "packages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"days" numeric NOT NULL,
  	"style" "enum_packages_style" NOT NULL,
  	"intro" varchar NOT NULL,
  	"main_image_id" integer,
  	"summary" varchar,
  	"price_price_type" "enum_packages_price_price_type" DEFAULT 'onRequest' NOT NULL,
  	"price_amount_a_e_d" numeric,
  	"price_price_note" varchar DEFAULT 'per person',
  	"itinerary_pdf_id" integer,
  	"section_controls_summary_hidden" boolean DEFAULT false,
  	"section_controls_summary_heading" varchar,
  	"section_controls_summary_intro" varchar,
  	"section_controls_itinerary_hidden" boolean DEFAULT false,
  	"section_controls_itinerary_heading" varchar,
  	"section_controls_itinerary_intro" varchar,
  	"section_controls_included_hidden" boolean DEFAULT false,
  	"section_controls_included_heading" varchar,
  	"section_controls_included_intro" varchar,
  	"section_controls_faqs_hidden" boolean DEFAULT false,
  	"section_controls_faqs_heading" varchar,
  	"section_controls_faqs_intro" varchar,
  	"market" "enum_packages_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "packages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"emirates_id" integer,
  	"faqs_id" integer
  );
  
  CREATE TABLE "tickets_whats_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "tickets_ticket_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar
  );
  
  CREATE TABLE "tickets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"emirate_id" integer NOT NULL,
  	"image_id" integer,
  	"price_price_type" "enum_tickets_price_price_type" DEFAULT 'onRequest' NOT NULL,
  	"price_amount_a_e_d" numeric,
  	"price_price_note" varchar DEFAULT 'per person',
  	"market" "enum_tickets_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "holiday_styles_bespoke_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar
  );
  
  CREATE TABLE "holiday_styles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"variant" "enum_holiday_styles_variant" DEFAULT 'standard' NOT NULL,
  	"cover_image_id" integer,
  	"intro" varchar NOT NULL,
  	"card_note" varchar,
  	"enquiry_band_heading" varchar,
  	"section_controls_destinations_hidden" boolean DEFAULT false,
  	"section_controls_destinations_heading" varchar,
  	"section_controls_destinations_intro" varchar,
  	"section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"section_controls_enquiry_band_heading" varchar,
  	"section_controls_enquiry_band_intro" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"market" "enum_holiday_styles_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "holiday_styles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"destinations_id" integer
  );
  
  CREATE TABLE "destinations_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "destinations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"image_id" integer,
  	"short_description" varchar,
  	"best_season" varchar,
  	"price_price_type" "enum_destinations_price_price_type" DEFAULT 'onRequest' NOT NULL,
  	"price_amount_a_e_d" numeric,
  	"price_price_note" varchar DEFAULT 'per person',
  	"visa_note" varchar,
  	"market" "enum_destinations_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "destinations_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"holiday_styles_id" integer
  );
  
  CREATE TABLE "b2b_services_what_we_handle" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "b2b_services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"cover_image_id" integer,
  	"intro" varchar NOT NULL,
  	"service_description" jsonb,
  	"section_image_id" integer,
  	"external_link_label" varchar,
  	"external_link_url" varchar,
  	"enquiry_band_heading" varchar,
  	"row_line" varchar,
  	"section_controls_what_we_handle_hidden" boolean DEFAULT false,
  	"section_controls_what_we_handle_heading" varchar,
  	"section_controls_what_we_handle_intro" varchar,
  	"section_controls_how_we_work_hidden" boolean DEFAULT false,
  	"section_controls_how_we_work_heading" varchar,
  	"section_controls_how_we_work_intro" varchar,
  	"section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"section_controls_enquiry_band_heading" varchar,
  	"section_controls_enquiry_band_intro" varchar,
  	"sort_order" numeric DEFAULT 0,
  	"market" "enum_b2b_services_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "adventures" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"emirate_id" integer NOT NULL,
  	"badge" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"portrait_image_id" integer,
  	"hover_video_id" integer,
  	"sort_order" numeric DEFAULT 0,
  	"market" "enum_adventures_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "partners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"logo_id" integer,
  	"group" "enum_partners_group" NOT NULL,
  	"website" varchar,
  	"show_on_homepage" boolean DEFAULT false,
  	"permission_confirmed" boolean DEFAULT false,
  	"market" "enum_partners_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar NOT NULL,
  	"name" varchar NOT NULL,
  	"country_or_company" varchar NOT NULL,
  	"consent_given" boolean DEFAULT false NOT NULL,
  	"market" "enum_testimonials_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials_rels" (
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
  
  CREATE TABLE "guides" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"tag" varchar NOT NULL,
  	"cover_image_id" integer,
  	"intro" varchar NOT NULL,
  	"body" jsonb,
  	"published_date" timestamp(3) with time zone,
  	"author_id" integer,
  	"market" "enum_guides_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "guides_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"destinations_id" integer
  );
  
  CREATE TABLE "blog_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"category" varchar NOT NULL,
  	"cover_image_id" integer,
  	"summary" varchar NOT NULL,
  	"body" jsonb,
  	"published_date" timestamp(3) with time zone,
  	"author_id" integer,
  	"market" "enum_blog_posts_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" jsonb NOT NULL,
  	"group" "enum_faqs_group" NOT NULL,
  	"sort_order" numeric DEFAULT 0,
  	"market" "enum_faqs_market" DEFAULT 'UAE',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "emirates_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "day_trips_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "packages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "tickets_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "holiday_styles_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "destinations_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "b2b_services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "adventures_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "blog_posts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "faqs_id" integer;
  ALTER TABLE "emirates" ADD CONSTRAINT "emirates_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates" ADD CONSTRAINT "emirates_cover_video_id_media_id_fk" FOREIGN KEY ("cover_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates" ADD CONSTRAINT "emirates_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates" ADD CONSTRAINT "emirates_story_image_id_media_id_fk" FOREIGN KEY ("story_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_highlights" ADD CONSTRAINT "day_trips_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_included" ADD CONSTRAINT "day_trips_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_gallery" ADD CONSTRAINT "day_trips_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_gallery" ADD CONSTRAINT "day_trips_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips" ADD CONSTRAINT "day_trips_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips" ADD CONSTRAINT "day_trips_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_itinerary" ADD CONSTRAINT "packages_itinerary_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_itinerary" ADD CONSTRAINT "packages_itinerary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_included" ADD CONSTRAINT "packages_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_shaped_around_you" ADD CONSTRAINT "packages_shaped_around_you_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages" ADD CONSTRAINT "packages_main_image_id_media_id_fk" FOREIGN KEY ("main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages" ADD CONSTRAINT "packages_itinerary_pdf_id_media_id_fk" FOREIGN KEY ("itinerary_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tickets_whats_included" ADD CONSTRAINT "tickets_whats_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tickets_ticket_types" ADD CONSTRAINT "tickets_ticket_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tickets" ADD CONSTRAINT "tickets_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tickets" ADD CONSTRAINT "tickets_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_bespoke_steps" ADD CONSTRAINT "holiday_styles_bespoke_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles" ADD CONSTRAINT "holiday_styles_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "destinations_included" ADD CONSTRAINT "destinations_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "destinations" ADD CONSTRAINT "destinations_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "destinations_rels" ADD CONSTRAINT "destinations_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "destinations_rels" ADD CONSTRAINT "destinations_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_what_we_handle" ADD CONSTRAINT "b2b_services_what_we_handle_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services" ADD CONSTRAINT "b2b_services_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services" ADD CONSTRAINT "b2b_services_section_image_id_media_id_fk" FOREIGN KEY ("section_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "adventures" ADD CONSTRAINT "adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "adventures" ADD CONSTRAINT "adventures_portrait_image_id_media_id_fk" FOREIGN KEY ("portrait_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "adventures" ADD CONSTRAINT "adventures_hover_video_id_media_id_fk" FOREIGN KEY ("hover_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "partners" ADD CONSTRAINT "partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials_rels" ADD CONSTRAINT "testimonials_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_rels" ADD CONSTRAINT "testimonials_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_rels" ADD CONSTRAINT "testimonials_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_rels" ADD CONSTRAINT "testimonials_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_rels" ADD CONSTRAINT "testimonials_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_rels" ADD CONSTRAINT "testimonials_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides" ADD CONSTRAINT "guides_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides" ADD CONSTRAINT "guides_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "guides_rels" ADD CONSTRAINT "guides_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_cover_image_id_media_id_fk" FOREIGN KEY ("cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "emirates_slug_idx" ON "emirates" USING btree ("slug");
  CREATE INDEX "emirates_cover_image_idx" ON "emirates" USING btree ("cover_image_id");
  CREATE INDEX "emirates_cover_video_idx" ON "emirates" USING btree ("cover_video_id");
  CREATE INDEX "emirates_card_image_idx" ON "emirates" USING btree ("card_image_id");
  CREATE INDEX "emirates_story_image_idx" ON "emirates" USING btree ("story_image_id");
  CREATE INDEX "emirates_updated_at_idx" ON "emirates" USING btree ("updated_at");
  CREATE INDEX "emirates_created_at_idx" ON "emirates" USING btree ("created_at");
  CREATE INDEX "emirates_rels_order_idx" ON "emirates_rels" USING btree ("order");
  CREATE INDEX "emirates_rels_parent_idx" ON "emirates_rels" USING btree ("parent_id");
  CREATE INDEX "emirates_rels_path_idx" ON "emirates_rels" USING btree ("path");
  CREATE INDEX "emirates_rels_faqs_id_idx" ON "emirates_rels" USING btree ("faqs_id");
  CREATE INDEX "day_trips_highlights_order_idx" ON "day_trips_highlights" USING btree ("_order");
  CREATE INDEX "day_trips_highlights_parent_id_idx" ON "day_trips_highlights" USING btree ("_parent_id");
  CREATE INDEX "day_trips_included_order_idx" ON "day_trips_included" USING btree ("_order");
  CREATE INDEX "day_trips_included_parent_id_idx" ON "day_trips_included" USING btree ("_parent_id");
  CREATE INDEX "day_trips_gallery_order_idx" ON "day_trips_gallery" USING btree ("_order");
  CREATE INDEX "day_trips_gallery_parent_id_idx" ON "day_trips_gallery" USING btree ("_parent_id");
  CREATE INDEX "day_trips_gallery_image_idx" ON "day_trips_gallery" USING btree ("image_id");
  CREATE UNIQUE INDEX "day_trips_slug_idx" ON "day_trips" USING btree ("slug");
  CREATE INDEX "day_trips_emirate_idx" ON "day_trips" USING btree ("emirate_id");
  CREATE INDEX "day_trips_card_image_idx" ON "day_trips" USING btree ("card_image_id");
  CREATE INDEX "day_trips_updated_at_idx" ON "day_trips" USING btree ("updated_at");
  CREATE INDEX "day_trips_created_at_idx" ON "day_trips" USING btree ("created_at");
  CREATE INDEX "day_trips_rels_order_idx" ON "day_trips_rels" USING btree ("order");
  CREATE INDEX "day_trips_rels_parent_idx" ON "day_trips_rels" USING btree ("parent_id");
  CREATE INDEX "day_trips_rels_path_idx" ON "day_trips_rels" USING btree ("path");
  CREATE INDEX "day_trips_rels_faqs_id_idx" ON "day_trips_rels" USING btree ("faqs_id");
  CREATE INDEX "packages_itinerary_order_idx" ON "packages_itinerary" USING btree ("_order");
  CREATE INDEX "packages_itinerary_parent_id_idx" ON "packages_itinerary" USING btree ("_parent_id");
  CREATE INDEX "packages_itinerary_image_idx" ON "packages_itinerary" USING btree ("image_id");
  CREATE INDEX "packages_included_order_idx" ON "packages_included" USING btree ("_order");
  CREATE INDEX "packages_included_parent_id_idx" ON "packages_included" USING btree ("_parent_id");
  CREATE INDEX "packages_shaped_around_you_order_idx" ON "packages_shaped_around_you" USING btree ("_order");
  CREATE INDEX "packages_shaped_around_you_parent_id_idx" ON "packages_shaped_around_you" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "packages_slug_idx" ON "packages" USING btree ("slug");
  CREATE INDEX "packages_main_image_idx" ON "packages" USING btree ("main_image_id");
  CREATE INDEX "packages_itinerary_pdf_idx" ON "packages" USING btree ("itinerary_pdf_id");
  CREATE INDEX "packages_updated_at_idx" ON "packages" USING btree ("updated_at");
  CREATE INDEX "packages_created_at_idx" ON "packages" USING btree ("created_at");
  CREATE INDEX "packages_rels_order_idx" ON "packages_rels" USING btree ("order");
  CREATE INDEX "packages_rels_parent_idx" ON "packages_rels" USING btree ("parent_id");
  CREATE INDEX "packages_rels_path_idx" ON "packages_rels" USING btree ("path");
  CREATE INDEX "packages_rels_emirates_id_idx" ON "packages_rels" USING btree ("emirates_id");
  CREATE INDEX "packages_rels_faqs_id_idx" ON "packages_rels" USING btree ("faqs_id");
  CREATE INDEX "tickets_whats_included_order_idx" ON "tickets_whats_included" USING btree ("_order");
  CREATE INDEX "tickets_whats_included_parent_id_idx" ON "tickets_whats_included" USING btree ("_parent_id");
  CREATE INDEX "tickets_ticket_types_order_idx" ON "tickets_ticket_types" USING btree ("_order");
  CREATE INDEX "tickets_ticket_types_parent_id_idx" ON "tickets_ticket_types" USING btree ("_parent_id");
  CREATE INDEX "tickets_emirate_idx" ON "tickets" USING btree ("emirate_id");
  CREATE INDEX "tickets_image_idx" ON "tickets" USING btree ("image_id");
  CREATE INDEX "tickets_updated_at_idx" ON "tickets" USING btree ("updated_at");
  CREATE INDEX "tickets_created_at_idx" ON "tickets" USING btree ("created_at");
  CREATE INDEX "holiday_styles_bespoke_steps_order_idx" ON "holiday_styles_bespoke_steps" USING btree ("_order");
  CREATE INDEX "holiday_styles_bespoke_steps_parent_id_idx" ON "holiday_styles_bespoke_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "holiday_styles_slug_idx" ON "holiday_styles" USING btree ("slug");
  CREATE INDEX "holiday_styles_cover_image_idx" ON "holiday_styles" USING btree ("cover_image_id");
  CREATE INDEX "holiday_styles_updated_at_idx" ON "holiday_styles" USING btree ("updated_at");
  CREATE INDEX "holiday_styles_created_at_idx" ON "holiday_styles" USING btree ("created_at");
  CREATE INDEX "holiday_styles_rels_order_idx" ON "holiday_styles_rels" USING btree ("order");
  CREATE INDEX "holiday_styles_rels_parent_idx" ON "holiday_styles_rels" USING btree ("parent_id");
  CREATE INDEX "holiday_styles_rels_path_idx" ON "holiday_styles_rels" USING btree ("path");
  CREATE INDEX "holiday_styles_rels_destinations_id_idx" ON "holiday_styles_rels" USING btree ("destinations_id");
  CREATE INDEX "destinations_included_order_idx" ON "destinations_included" USING btree ("_order");
  CREATE INDEX "destinations_included_parent_id_idx" ON "destinations_included" USING btree ("_parent_id");
  CREATE INDEX "destinations_image_idx" ON "destinations" USING btree ("image_id");
  CREATE INDEX "destinations_updated_at_idx" ON "destinations" USING btree ("updated_at");
  CREATE INDEX "destinations_created_at_idx" ON "destinations" USING btree ("created_at");
  CREATE INDEX "destinations_rels_order_idx" ON "destinations_rels" USING btree ("order");
  CREATE INDEX "destinations_rels_parent_idx" ON "destinations_rels" USING btree ("parent_id");
  CREATE INDEX "destinations_rels_path_idx" ON "destinations_rels" USING btree ("path");
  CREATE INDEX "destinations_rels_holiday_styles_id_idx" ON "destinations_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "b2b_services_what_we_handle_order_idx" ON "b2b_services_what_we_handle" USING btree ("_order");
  CREATE INDEX "b2b_services_what_we_handle_parent_id_idx" ON "b2b_services_what_we_handle" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "b2b_services_slug_idx" ON "b2b_services" USING btree ("slug");
  CREATE INDEX "b2b_services_cover_image_idx" ON "b2b_services" USING btree ("cover_image_id");
  CREATE INDEX "b2b_services_section_image_idx" ON "b2b_services" USING btree ("section_image_id");
  CREATE INDEX "b2b_services_updated_at_idx" ON "b2b_services" USING btree ("updated_at");
  CREATE INDEX "b2b_services_created_at_idx" ON "b2b_services" USING btree ("created_at");
  CREATE INDEX "adventures_emirate_idx" ON "adventures" USING btree ("emirate_id");
  CREATE INDEX "adventures_portrait_image_idx" ON "adventures" USING btree ("portrait_image_id");
  CREATE INDEX "adventures_hover_video_idx" ON "adventures" USING btree ("hover_video_id");
  CREATE INDEX "adventures_updated_at_idx" ON "adventures" USING btree ("updated_at");
  CREATE INDEX "adventures_created_at_idx" ON "adventures" USING btree ("created_at");
  CREATE INDEX "partners_logo_idx" ON "partners" USING btree ("logo_id");
  CREATE INDEX "partners_updated_at_idx" ON "partners" USING btree ("updated_at");
  CREATE INDEX "partners_created_at_idx" ON "partners" USING btree ("created_at");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "testimonials_rels_order_idx" ON "testimonials_rels" USING btree ("order");
  CREATE INDEX "testimonials_rels_parent_idx" ON "testimonials_rels" USING btree ("parent_id");
  CREATE INDEX "testimonials_rels_path_idx" ON "testimonials_rels" USING btree ("path");
  CREATE INDEX "testimonials_rels_emirates_id_idx" ON "testimonials_rels" USING btree ("emirates_id");
  CREATE INDEX "testimonials_rels_day_trips_id_idx" ON "testimonials_rels" USING btree ("day_trips_id");
  CREATE INDEX "testimonials_rels_packages_id_idx" ON "testimonials_rels" USING btree ("packages_id");
  CREATE INDEX "testimonials_rels_holiday_styles_id_idx" ON "testimonials_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "testimonials_rels_b2b_services_id_idx" ON "testimonials_rels" USING btree ("b2b_services_id");
  CREATE UNIQUE INDEX "guides_slug_idx" ON "guides" USING btree ("slug");
  CREATE INDEX "guides_cover_image_idx" ON "guides" USING btree ("cover_image_id");
  CREATE INDEX "guides_author_idx" ON "guides" USING btree ("author_id");
  CREATE INDEX "guides_updated_at_idx" ON "guides" USING btree ("updated_at");
  CREATE INDEX "guides_created_at_idx" ON "guides" USING btree ("created_at");
  CREATE INDEX "guides_rels_order_idx" ON "guides_rels" USING btree ("order");
  CREATE INDEX "guides_rels_parent_idx" ON "guides_rels" USING btree ("parent_id");
  CREATE INDEX "guides_rels_path_idx" ON "guides_rels" USING btree ("path");
  CREATE INDEX "guides_rels_emirates_id_idx" ON "guides_rels" USING btree ("emirates_id");
  CREATE INDEX "guides_rels_day_trips_id_idx" ON "guides_rels" USING btree ("day_trips_id");
  CREATE INDEX "guides_rels_packages_id_idx" ON "guides_rels" USING btree ("packages_id");
  CREATE INDEX "guides_rels_destinations_id_idx" ON "guides_rels" USING btree ("destinations_id");
  CREATE UNIQUE INDEX "blog_posts_slug_idx" ON "blog_posts" USING btree ("slug");
  CREATE INDEX "blog_posts_cover_image_idx" ON "blog_posts" USING btree ("cover_image_id");
  CREATE INDEX "blog_posts_author_idx" ON "blog_posts" USING btree ("author_id");
  CREATE INDEX "blog_posts_updated_at_idx" ON "blog_posts" USING btree ("updated_at");
  CREATE INDEX "blog_posts_created_at_idx" ON "blog_posts" USING btree ("created_at");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tickets_fk" FOREIGN KEY ("tickets_id") REFERENCES "public"."tickets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_adventures_fk" FOREIGN KEY ("adventures_id") REFERENCES "public"."adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_emirates_id_idx" ON "payload_locked_documents_rels" USING btree ("emirates_id");
  CREATE INDEX "payload_locked_documents_rels_day_trips_id_idx" ON "payload_locked_documents_rels" USING btree ("day_trips_id");
  CREATE INDEX "payload_locked_documents_rels_packages_id_idx" ON "payload_locked_documents_rels" USING btree ("packages_id");
  CREATE INDEX "payload_locked_documents_rels_tickets_id_idx" ON "payload_locked_documents_rels" USING btree ("tickets_id");
  CREATE INDEX "payload_locked_documents_rels_holiday_styles_id_idx" ON "payload_locked_documents_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "payload_locked_documents_rels_destinations_id_idx" ON "payload_locked_documents_rels" USING btree ("destinations_id");
  CREATE INDEX "payload_locked_documents_rels_b2b_services_id_idx" ON "payload_locked_documents_rels" USING btree ("b2b_services_id");
  CREATE INDEX "payload_locked_documents_rels_adventures_id_idx" ON "payload_locked_documents_rels" USING btree ("adventures_id");
  CREATE INDEX "payload_locked_documents_rels_partners_id_idx" ON "payload_locked_documents_rels" USING btree ("partners_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_guides_id_idx" ON "payload_locked_documents_rels" USING btree ("guides_id");
  CREATE INDEX "payload_locked_documents_rels_blog_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_posts_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "emirates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_itinerary" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_shaped_around_you" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tickets_whats_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tickets_ticket_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "tickets" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_bespoke_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "destinations_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "destinations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "destinations_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_what_we_handle" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "partners" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "testimonials_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "guides_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "blog_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "faqs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "emirates" CASCADE;
  DROP TABLE "emirates_rels" CASCADE;
  DROP TABLE "day_trips_highlights" CASCADE;
  DROP TABLE "day_trips_included" CASCADE;
  DROP TABLE "day_trips_gallery" CASCADE;
  DROP TABLE "day_trips" CASCADE;
  DROP TABLE "day_trips_rels" CASCADE;
  DROP TABLE "packages_itinerary" CASCADE;
  DROP TABLE "packages_included" CASCADE;
  DROP TABLE "packages_shaped_around_you" CASCADE;
  DROP TABLE "packages" CASCADE;
  DROP TABLE "packages_rels" CASCADE;
  DROP TABLE "tickets_whats_included" CASCADE;
  DROP TABLE "tickets_ticket_types" CASCADE;
  DROP TABLE "tickets" CASCADE;
  DROP TABLE "holiday_styles_bespoke_steps" CASCADE;
  DROP TABLE "holiday_styles" CASCADE;
  DROP TABLE "holiday_styles_rels" CASCADE;
  DROP TABLE "destinations_included" CASCADE;
  DROP TABLE "destinations" CASCADE;
  DROP TABLE "destinations_rels" CASCADE;
  DROP TABLE "b2b_services_what_we_handle" CASCADE;
  DROP TABLE "b2b_services" CASCADE;
  DROP TABLE "adventures" CASCADE;
  DROP TABLE "partners" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "testimonials_rels" CASCADE;
  DROP TABLE "guides" CASCADE;
  DROP TABLE "guides_rels" CASCADE;
  DROP TABLE "blog_posts" CASCADE;
  DROP TABLE "faqs" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_emirates_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_day_trips_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_packages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_tickets_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_holiday_styles_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_destinations_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_b2b_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_adventures_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_partners_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testimonials_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_guides_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_blog_posts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_faqs_fk";
  
  DROP INDEX "payload_locked_documents_rels_emirates_id_idx";
  DROP INDEX "payload_locked_documents_rels_day_trips_id_idx";
  DROP INDEX "payload_locked_documents_rels_packages_id_idx";
  DROP INDEX "payload_locked_documents_rels_tickets_id_idx";
  DROP INDEX "payload_locked_documents_rels_holiday_styles_id_idx";
  DROP INDEX "payload_locked_documents_rels_destinations_id_idx";
  DROP INDEX "payload_locked_documents_rels_b2b_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_adventures_id_idx";
  DROP INDEX "payload_locked_documents_rels_partners_id_idx";
  DROP INDEX "payload_locked_documents_rels_testimonials_id_idx";
  DROP INDEX "payload_locked_documents_rels_guides_id_idx";
  DROP INDEX "payload_locked_documents_rels_blog_posts_id_idx";
  DROP INDEX "payload_locked_documents_rels_faqs_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "emirates_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "day_trips_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "packages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "tickets_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "holiday_styles_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "destinations_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "b2b_services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "adventures_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "partners_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "guides_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "blog_posts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "faqs_id";
  DROP TYPE "public"."enum_emirates_market";
  DROP TYPE "public"."enum_day_trips_price_price_type";
  DROP TYPE "public"."enum_day_trips_market";
  DROP TYPE "public"."enum_packages_style";
  DROP TYPE "public"."enum_packages_price_price_type";
  DROP TYPE "public"."enum_packages_market";
  DROP TYPE "public"."enum_tickets_price_price_type";
  DROP TYPE "public"."enum_tickets_market";
  DROP TYPE "public"."enum_holiday_styles_variant";
  DROP TYPE "public"."enum_holiday_styles_market";
  DROP TYPE "public"."enum_destinations_price_price_type";
  DROP TYPE "public"."enum_destinations_market";
  DROP TYPE "public"."enum_b2b_services_market";
  DROP TYPE "public"."enum_adventures_market";
  DROP TYPE "public"."enum_partners_group";
  DROP TYPE "public"."enum_partners_market";
  DROP TYPE "public"."enum_testimonials_market";
  DROP TYPE "public"."enum_guides_market";
  DROP TYPE "public"."enum_blog_posts_market";
  DROP TYPE "public"."enum_faqs_group";
  DROP TYPE "public"."enum_faqs_market";`)
}
