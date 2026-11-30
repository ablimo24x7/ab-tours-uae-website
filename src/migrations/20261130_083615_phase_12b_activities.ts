import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_activities_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_activities_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_activities_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_activities_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_activities_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_activities_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum_activities_category" AS ENUM('Adventure', 'Desert', 'Water', 'Culture', 'Family', 'Attractions', 'Food');
  CREATE TYPE "public"."enum_activities_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum_activities_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_activities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__activities_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__activities_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__activities_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__activities_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__activities_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__activities_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__activities_v_version_category" AS ENUM('Adventure', 'Desert', 'Water', 'Culture', 'Family', 'Attractions', 'Food');
  CREATE TYPE "public"."enum__activities_v_version_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum__activities_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__activities_v_version_status" AS ENUM('draft', 'published');
  ALTER TYPE "public"."cg_src" ADD VALUE 'activities' BEFORE 'dayTrips';
  CREATE TABLE "activities_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "activities_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "activities_ticket_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "activities_good_to_know" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "activities_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "activities_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum_activities_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "activities_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_activities_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "activities_blocks_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"show_child_pages_automatically" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_activities_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "activities_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips',
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar
  );
  
  CREATE TABLE "activities_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "activities_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "activities_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_activities_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_activities_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "activities_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_activities_blocks_form_form_type" DEFAULT 'quote',
  	"block_name" varchar
  );
  
  CREATE TABLE "activities_blocks_adventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar DEFAULT 'Go big. The UAE does.',
  	"emirate_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "activities" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"emirate_id" integer,
  	"category" "enum_activities_category",
  	"short_description" varchar,
  	"card_image_id" integer,
  	"duration" varchar,
  	"pickup" varchar,
  	"price_price_type" "enum_activities_price_price_type" DEFAULT 'onRequest',
  	"price_amount_a_e_d" numeric,
  	"price_price_note" varchar DEFAULT 'per person',
  	"sort_order" numeric DEFAULT 0,
  	"featured_on_emirate_page" boolean DEFAULT false,
  	"section_controls_key_facts_hidden" boolean DEFAULT false,
  	"section_controls_highlights_and_included_hidden" boolean DEFAULT false,
  	"section_controls_gallery_hidden" boolean DEFAULT false,
  	"section_controls_faqs_hidden" boolean DEFAULT false,
  	"section_controls_faqs_heading" varchar,
  	"section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"section_controls_enquiry_band_heading" varchar,
  	"section_controls_enquiry_band_intro" varchar,
  	"market" "enum_activities_market" DEFAULT 'UAE',
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_noindex" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_activities_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "activities_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer,
  	"pages_id" integer,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer,
  	"partners_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "_activities_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_ticket_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_good_to_know" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__activities_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__activities_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"show_child_pages_automatically" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__activities_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips',
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__activities_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"default_interest" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__activities_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__activities_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v_blocks_adventures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar DEFAULT 'Go big. The UAE does.',
  	"emirate_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_activities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_emirate_id" integer,
  	"version_category" "enum__activities_v_version_category",
  	"version_short_description" varchar,
  	"version_card_image_id" integer,
  	"version_duration" varchar,
  	"version_pickup" varchar,
  	"version_price_price_type" "enum__activities_v_version_price_price_type" DEFAULT 'onRequest',
  	"version_price_amount_a_e_d" numeric,
  	"version_price_price_note" varchar DEFAULT 'per person',
  	"version_sort_order" numeric DEFAULT 0,
  	"version_featured_on_emirate_page" boolean DEFAULT false,
  	"version_section_controls_key_facts_hidden" boolean DEFAULT false,
  	"version_section_controls_highlights_and_included_hidden" boolean DEFAULT false,
  	"version_section_controls_gallery_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_heading" varchar,
  	"version_section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"version_section_controls_enquiry_band_heading" varchar,
  	"version_section_controls_enquiry_band_intro" varchar,
  	"version_market" "enum__activities_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__activities_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_activities_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"faqs_id" integer,
  	"pages_id" integer,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer,
  	"partners_id" integer,
  	"testimonials_id" integer
  );
  
  ALTER TABLE "pages_blocks_packages_stack" ALTER COLUMN "eyebrow" SET DEFAULT 'UAE Packages';
  ALTER TABLE "pages_blocks_packages_stack" ALTER COLUMN "link_href" SET DEFAULT '/uae-experiences/uae-packages';
  ALTER TABLE "_pages_v_blocks_packages_stack" ALTER COLUMN "eyebrow" SET DEFAULT 'UAE Packages';
  ALTER TABLE "_pages_v_blocks_packages_stack" ALTER COLUMN "link_href" SET DEFAULT '/uae-experiences/uae-packages';
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ADD COLUMN "activity_id" integer;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" ADD COLUMN "activity_id" integer;
  ALTER TABLE "adventures" ADD COLUMN "activity_id" integer;
  ALTER TABLE "_adventures_v" ADD COLUMN "version_activity_id" integer;
  ALTER TABLE "redirects_rels" ADD COLUMN "activities_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "activities_id" integer;
  ALTER TABLE "activities_highlights" ADD CONSTRAINT "activities_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_included" ADD CONSTRAINT "activities_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_ticket_types" ADD CONSTRAINT "activities_ticket_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_good_to_know" ADD CONSTRAINT "activities_good_to_know_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_gallery" ADD CONSTRAINT "activities_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_gallery" ADD CONSTRAINT "activities_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_page_hero_buttons" ADD CONSTRAINT "activities_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_page_hero" ADD CONSTRAINT "activities_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_blocks_page_hero" ADD CONSTRAINT "activities_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_blocks_page_hero" ADD CONSTRAINT "activities_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_plain_hero" ADD CONSTRAINT "activities_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_link_cards_cards" ADD CONSTRAINT "activities_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_link_cards" ADD CONSTRAINT "activities_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_card_grid_manual_cards" ADD CONSTRAINT "activities_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_blocks_card_grid_manual_cards" ADD CONSTRAINT "activities_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_card_grid" ADD CONSTRAINT "activities_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_blocks_card_grid" ADD CONSTRAINT "activities_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_package_rows" ADD CONSTRAINT "activities_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_steps_steps" ADD CONSTRAINT "activities_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_steps" ADD CONSTRAINT "activities_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_key_facts_facts" ADD CONSTRAINT "activities_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_key_facts" ADD CONSTRAINT "activities_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_numbered_cards_cards" ADD CONSTRAINT "activities_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_numbered_cards" ADD CONSTRAINT "activities_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_logo_grid" ADD CONSTRAINT "activities_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_testimonials_grid" ADD CONSTRAINT "activities_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_blog_list" ADD CONSTRAINT "activities_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_faq_groups" ADD CONSTRAINT "activities_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_enquiry_band" ADD CONSTRAINT "activities_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_contact_cards_cards" ADD CONSTRAINT "activities_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_contact_cards" ADD CONSTRAINT "activities_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_rich_text" ADD CONSTRAINT "activities_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_form" ADD CONSTRAINT "activities_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_blocks_adventures" ADD CONSTRAINT "activities_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_blocks_adventures" ADD CONSTRAINT "activities_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities" ADD CONSTRAINT "activities_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities" ADD CONSTRAINT "activities_card_image_id_media_id_fk" FOREIGN KEY ("card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities" ADD CONSTRAINT "activities_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "activities_rels" ADD CONSTRAINT "activities_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_highlights" ADD CONSTRAINT "_activities_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_included" ADD CONSTRAINT "_activities_v_version_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_ticket_types" ADD CONSTRAINT "_activities_v_version_ticket_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_good_to_know" ADD CONSTRAINT "_activities_v_version_good_to_know_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_version_gallery" ADD CONSTRAINT "_activities_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_version_gallery" ADD CONSTRAINT "_activities_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_page_hero_buttons" ADD CONSTRAINT "_activities_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_page_hero" ADD CONSTRAINT "_activities_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_page_hero" ADD CONSTRAINT "_activities_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_page_hero" ADD CONSTRAINT "_activities_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_plain_hero" ADD CONSTRAINT "_activities_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_link_cards_cards" ADD CONSTRAINT "_activities_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_link_cards" ADD CONSTRAINT "_activities_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_activities_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_activities_v_blocks_card_grid_manual_cards_image_i_43e36cc7_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_card_grid" ADD CONSTRAINT "_activities_v_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_card_grid" ADD CONSTRAINT "_activities_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_package_rows" ADD CONSTRAINT "_activities_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_steps_steps" ADD CONSTRAINT "_activities_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_steps" ADD CONSTRAINT "_activities_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_key_facts_facts" ADD CONSTRAINT "_activities_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_key_facts" ADD CONSTRAINT "_activities_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_activities_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_numbered_cards" ADD CONSTRAINT "_activities_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_logo_grid" ADD CONSTRAINT "_activities_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_testimonials_grid" ADD CONSTRAINT "_activities_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_blog_list" ADD CONSTRAINT "_activities_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_faq_groups" ADD CONSTRAINT "_activities_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_enquiry_band" ADD CONSTRAINT "_activities_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_contact_cards_cards" ADD CONSTRAINT "_activities_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_contact_cards" ADD CONSTRAINT "_activities_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_rich_text" ADD CONSTRAINT "_activities_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_form" ADD CONSTRAINT "_activities_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_adventures" ADD CONSTRAINT "_activities_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_blocks_adventures" ADD CONSTRAINT "_activities_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v" ADD CONSTRAINT "_activities_v_parent_id_activities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."activities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v" ADD CONSTRAINT "_activities_v_version_emirate_id_emirates_id_fk" FOREIGN KEY ("version_emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v" ADD CONSTRAINT "_activities_v_version_card_image_id_media_id_fk" FOREIGN KEY ("version_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v" ADD CONSTRAINT "_activities_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_activities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_activities_v_rels" ADD CONSTRAINT "_activities_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "activities_highlights_order_idx" ON "activities_highlights" USING btree ("_order");
  CREATE INDEX "activities_highlights_parent_id_idx" ON "activities_highlights" USING btree ("_parent_id");
  CREATE INDEX "activities_included_order_idx" ON "activities_included" USING btree ("_order");
  CREATE INDEX "activities_included_parent_id_idx" ON "activities_included" USING btree ("_parent_id");
  CREATE INDEX "activities_ticket_types_order_idx" ON "activities_ticket_types" USING btree ("_order");
  CREATE INDEX "activities_ticket_types_parent_id_idx" ON "activities_ticket_types" USING btree ("_parent_id");
  CREATE INDEX "activities_good_to_know_order_idx" ON "activities_good_to_know" USING btree ("_order");
  CREATE INDEX "activities_good_to_know_parent_id_idx" ON "activities_good_to_know" USING btree ("_parent_id");
  CREATE INDEX "activities_gallery_order_idx" ON "activities_gallery" USING btree ("_order");
  CREATE INDEX "activities_gallery_parent_id_idx" ON "activities_gallery" USING btree ("_parent_id");
  CREATE INDEX "activities_gallery_image_idx" ON "activities_gallery" USING btree ("image_id");
  CREATE INDEX "activities_blocks_page_hero_buttons_order_idx" ON "activities_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "activities_blocks_page_hero_buttons_parent_id_idx" ON "activities_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_page_hero_order_idx" ON "activities_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "activities_blocks_page_hero_parent_id_idx" ON "activities_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_page_hero_path_idx" ON "activities_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "activities_blocks_page_hero_image_idx" ON "activities_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "activities_blocks_page_hero_video_idx" ON "activities_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "activities_blocks_plain_hero_order_idx" ON "activities_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "activities_blocks_plain_hero_parent_id_idx" ON "activities_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_plain_hero_path_idx" ON "activities_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "activities_blocks_link_cards_cards_order_idx" ON "activities_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_link_cards_cards_parent_id_idx" ON "activities_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_link_cards_order_idx" ON "activities_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_link_cards_parent_id_idx" ON "activities_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_link_cards_path_idx" ON "activities_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "activities_blocks_card_grid_manual_cards_order_idx" ON "activities_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_card_grid_manual_cards_parent_id_idx" ON "activities_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_card_grid_manual_cards_image_idx" ON "activities_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "activities_blocks_card_grid_order_idx" ON "activities_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "activities_blocks_card_grid_parent_id_idx" ON "activities_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_card_grid_path_idx" ON "activities_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "activities_blocks_card_grid_emirate_filter_idx" ON "activities_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "activities_blocks_package_rows_order_idx" ON "activities_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "activities_blocks_package_rows_parent_id_idx" ON "activities_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_package_rows_path_idx" ON "activities_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "activities_blocks_steps_steps_order_idx" ON "activities_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "activities_blocks_steps_steps_parent_id_idx" ON "activities_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_steps_order_idx" ON "activities_blocks_steps" USING btree ("_order");
  CREATE INDEX "activities_blocks_steps_parent_id_idx" ON "activities_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_steps_path_idx" ON "activities_blocks_steps" USING btree ("_path");
  CREATE INDEX "activities_blocks_key_facts_facts_order_idx" ON "activities_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "activities_blocks_key_facts_facts_parent_id_idx" ON "activities_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_key_facts_order_idx" ON "activities_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "activities_blocks_key_facts_parent_id_idx" ON "activities_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_key_facts_path_idx" ON "activities_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "activities_blocks_numbered_cards_cards_order_idx" ON "activities_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_numbered_cards_cards_parent_id_idx" ON "activities_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_numbered_cards_order_idx" ON "activities_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_numbered_cards_parent_id_idx" ON "activities_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_numbered_cards_path_idx" ON "activities_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "activities_blocks_logo_grid_order_idx" ON "activities_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "activities_blocks_logo_grid_parent_id_idx" ON "activities_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_logo_grid_path_idx" ON "activities_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "activities_blocks_testimonials_grid_order_idx" ON "activities_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "activities_blocks_testimonials_grid_parent_id_idx" ON "activities_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_testimonials_grid_path_idx" ON "activities_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "activities_blocks_blog_list_order_idx" ON "activities_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "activities_blocks_blog_list_parent_id_idx" ON "activities_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_blog_list_path_idx" ON "activities_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "activities_blocks_faq_groups_order_idx" ON "activities_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "activities_blocks_faq_groups_parent_id_idx" ON "activities_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_faq_groups_path_idx" ON "activities_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "activities_blocks_enquiry_band_order_idx" ON "activities_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "activities_blocks_enquiry_band_parent_id_idx" ON "activities_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_enquiry_band_path_idx" ON "activities_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "activities_blocks_contact_cards_cards_order_idx" ON "activities_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_contact_cards_cards_parent_id_idx" ON "activities_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_contact_cards_order_idx" ON "activities_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "activities_blocks_contact_cards_parent_id_idx" ON "activities_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_contact_cards_path_idx" ON "activities_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "activities_blocks_rich_text_order_idx" ON "activities_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "activities_blocks_rich_text_parent_id_idx" ON "activities_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_rich_text_path_idx" ON "activities_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "activities_blocks_form_order_idx" ON "activities_blocks_form" USING btree ("_order");
  CREATE INDEX "activities_blocks_form_parent_id_idx" ON "activities_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_form_path_idx" ON "activities_blocks_form" USING btree ("_path");
  CREATE INDEX "activities_blocks_adventures_order_idx" ON "activities_blocks_adventures" USING btree ("_order");
  CREATE INDEX "activities_blocks_adventures_parent_id_idx" ON "activities_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "activities_blocks_adventures_path_idx" ON "activities_blocks_adventures" USING btree ("_path");
  CREATE INDEX "activities_blocks_adventures_emirate_idx" ON "activities_blocks_adventures" USING btree ("emirate_id");
  CREATE UNIQUE INDEX "activities_slug_idx" ON "activities" USING btree ("slug");
  CREATE INDEX "activities_emirate_idx" ON "activities" USING btree ("emirate_id");
  CREATE INDEX "activities_card_image_idx" ON "activities" USING btree ("card_image_id");
  CREATE INDEX "activities_meta_meta_image_idx" ON "activities" USING btree ("meta_image_id");
  CREATE INDEX "activities_updated_at_idx" ON "activities" USING btree ("updated_at");
  CREATE INDEX "activities_created_at_idx" ON "activities" USING btree ("created_at");
  CREATE INDEX "activities__status_idx" ON "activities" USING btree ("_status");
  CREATE INDEX "activities_rels_order_idx" ON "activities_rels" USING btree ("order");
  CREATE INDEX "activities_rels_parent_idx" ON "activities_rels" USING btree ("parent_id");
  CREATE INDEX "activities_rels_path_idx" ON "activities_rels" USING btree ("path");
  CREATE INDEX "activities_rels_faqs_id_idx" ON "activities_rels" USING btree ("faqs_id");
  CREATE INDEX "activities_rels_pages_id_idx" ON "activities_rels" USING btree ("pages_id");
  CREATE INDEX "activities_rels_emirates_id_idx" ON "activities_rels" USING btree ("emirates_id");
  CREATE INDEX "activities_rels_day_trips_id_idx" ON "activities_rels" USING btree ("day_trips_id");
  CREATE INDEX "activities_rels_packages_id_idx" ON "activities_rels" USING btree ("packages_id");
  CREATE INDEX "activities_rels_holiday_styles_id_idx" ON "activities_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "activities_rels_b2b_services_id_idx" ON "activities_rels" USING btree ("b2b_services_id");
  CREATE INDEX "activities_rels_guides_id_idx" ON "activities_rels" USING btree ("guides_id");
  CREATE INDEX "activities_rels_blog_posts_id_idx" ON "activities_rels" USING btree ("blog_posts_id");
  CREATE INDEX "activities_rels_partners_id_idx" ON "activities_rels" USING btree ("partners_id");
  CREATE INDEX "activities_rels_testimonials_id_idx" ON "activities_rels" USING btree ("testimonials_id");
  CREATE INDEX "_activities_v_version_highlights_order_idx" ON "_activities_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_activities_v_version_highlights_parent_id_idx" ON "_activities_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_included_order_idx" ON "_activities_v_version_included" USING btree ("_order");
  CREATE INDEX "_activities_v_version_included_parent_id_idx" ON "_activities_v_version_included" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_ticket_types_order_idx" ON "_activities_v_version_ticket_types" USING btree ("_order");
  CREATE INDEX "_activities_v_version_ticket_types_parent_id_idx" ON "_activities_v_version_ticket_types" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_good_to_know_order_idx" ON "_activities_v_version_good_to_know" USING btree ("_order");
  CREATE INDEX "_activities_v_version_good_to_know_parent_id_idx" ON "_activities_v_version_good_to_know" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_gallery_order_idx" ON "_activities_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_activities_v_version_gallery_parent_id_idx" ON "_activities_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_version_gallery_image_idx" ON "_activities_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_activities_v_blocks_page_hero_buttons_order_idx" ON "_activities_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_page_hero_buttons_parent_id_idx" ON "_activities_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_page_hero_order_idx" ON "_activities_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_page_hero_parent_id_idx" ON "_activities_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_page_hero_path_idx" ON "_activities_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_page_hero_image_idx" ON "_activities_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_activities_v_blocks_page_hero_video_idx" ON "_activities_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_activities_v_blocks_plain_hero_order_idx" ON "_activities_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_plain_hero_parent_id_idx" ON "_activities_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_plain_hero_path_idx" ON "_activities_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_link_cards_cards_order_idx" ON "_activities_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_link_cards_cards_parent_id_idx" ON "_activities_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_link_cards_order_idx" ON "_activities_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_link_cards_parent_id_idx" ON "_activities_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_link_cards_path_idx" ON "_activities_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_card_grid_manual_cards_order_idx" ON "_activities_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_activities_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_card_grid_manual_cards_image_idx" ON "_activities_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_activities_v_blocks_card_grid_order_idx" ON "_activities_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_card_grid_parent_id_idx" ON "_activities_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_card_grid_path_idx" ON "_activities_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_card_grid_emirate_filter_idx" ON "_activities_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_activities_v_blocks_package_rows_order_idx" ON "_activities_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_package_rows_parent_id_idx" ON "_activities_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_package_rows_path_idx" ON "_activities_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_steps_steps_order_idx" ON "_activities_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_steps_steps_parent_id_idx" ON "_activities_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_steps_order_idx" ON "_activities_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_steps_parent_id_idx" ON "_activities_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_steps_path_idx" ON "_activities_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_key_facts_facts_order_idx" ON "_activities_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_key_facts_facts_parent_id_idx" ON "_activities_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_key_facts_order_idx" ON "_activities_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_key_facts_parent_id_idx" ON "_activities_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_key_facts_path_idx" ON "_activities_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_numbered_cards_cards_order_idx" ON "_activities_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_numbered_cards_cards_parent_id_idx" ON "_activities_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_numbered_cards_order_idx" ON "_activities_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_numbered_cards_parent_id_idx" ON "_activities_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_numbered_cards_path_idx" ON "_activities_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_logo_grid_order_idx" ON "_activities_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_logo_grid_parent_id_idx" ON "_activities_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_logo_grid_path_idx" ON "_activities_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_testimonials_grid_order_idx" ON "_activities_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_testimonials_grid_parent_id_idx" ON "_activities_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_testimonials_grid_path_idx" ON "_activities_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_blog_list_order_idx" ON "_activities_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_blog_list_parent_id_idx" ON "_activities_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_blog_list_path_idx" ON "_activities_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_faq_groups_order_idx" ON "_activities_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_faq_groups_parent_id_idx" ON "_activities_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_faq_groups_path_idx" ON "_activities_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_enquiry_band_order_idx" ON "_activities_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_enquiry_band_parent_id_idx" ON "_activities_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_enquiry_band_path_idx" ON "_activities_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_contact_cards_cards_order_idx" ON "_activities_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_contact_cards_cards_parent_id_idx" ON "_activities_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_contact_cards_order_idx" ON "_activities_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_contact_cards_parent_id_idx" ON "_activities_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_contact_cards_path_idx" ON "_activities_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_rich_text_order_idx" ON "_activities_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_rich_text_parent_id_idx" ON "_activities_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_rich_text_path_idx" ON "_activities_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_form_order_idx" ON "_activities_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_form_parent_id_idx" ON "_activities_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_form_path_idx" ON "_activities_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_adventures_order_idx" ON "_activities_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_activities_v_blocks_adventures_parent_id_idx" ON "_activities_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_activities_v_blocks_adventures_path_idx" ON "_activities_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_activities_v_blocks_adventures_emirate_idx" ON "_activities_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_activities_v_parent_idx" ON "_activities_v" USING btree ("parent_id");
  CREATE INDEX "_activities_v_version_version_slug_idx" ON "_activities_v" USING btree ("version_slug");
  CREATE INDEX "_activities_v_version_version_emirate_idx" ON "_activities_v" USING btree ("version_emirate_id");
  CREATE INDEX "_activities_v_version_version_card_image_idx" ON "_activities_v" USING btree ("version_card_image_id");
  CREATE INDEX "_activities_v_version_meta_version_meta_image_idx" ON "_activities_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_activities_v_version_version_updated_at_idx" ON "_activities_v" USING btree ("version_updated_at");
  CREATE INDEX "_activities_v_version_version_created_at_idx" ON "_activities_v" USING btree ("version_created_at");
  CREATE INDEX "_activities_v_version_version__status_idx" ON "_activities_v" USING btree ("version__status");
  CREATE INDEX "_activities_v_created_at_idx" ON "_activities_v" USING btree ("created_at");
  CREATE INDEX "_activities_v_updated_at_idx" ON "_activities_v" USING btree ("updated_at");
  CREATE INDEX "_activities_v_latest_idx" ON "_activities_v" USING btree ("latest");
  CREATE INDEX "_activities_v_rels_order_idx" ON "_activities_v_rels" USING btree ("order");
  CREATE INDEX "_activities_v_rels_parent_idx" ON "_activities_v_rels" USING btree ("parent_id");
  CREATE INDEX "_activities_v_rels_path_idx" ON "_activities_v_rels" USING btree ("path");
  CREATE INDEX "_activities_v_rels_faqs_id_idx" ON "_activities_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_activities_v_rels_pages_id_idx" ON "_activities_v_rels" USING btree ("pages_id");
  CREATE INDEX "_activities_v_rels_emirates_id_idx" ON "_activities_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_activities_v_rels_day_trips_id_idx" ON "_activities_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_activities_v_rels_packages_id_idx" ON "_activities_v_rels" USING btree ("packages_id");
  CREATE INDEX "_activities_v_rels_holiday_styles_id_idx" ON "_activities_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_activities_v_rels_b2b_services_id_idx" ON "_activities_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_activities_v_rels_guides_id_idx" ON "_activities_v_rels" USING btree ("guides_id");
  CREATE INDEX "_activities_v_rels_blog_posts_id_idx" ON "_activities_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_activities_v_rels_partners_id_idx" ON "_activities_v_rels" USING btree ("partners_id");
  CREATE INDEX "_activities_v_rels_testimonials_id_idx" ON "_activities_v_rels" USING btree ("testimonials_id");
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ADD CONSTRAINT "pages_blocks_things_to_do_moods_items_activity_id_a_535b6cc0_fk" FOREIGN KEY ("activity_id") REFERENCES "public"."activities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" ADD CONSTRAINT "_pages_v_blocks_things_to_do_moods_items_activity_i_cd028db4_fk" FOREIGN KEY ("activity_id") REFERENCES "public"."activities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "adventures" ADD CONSTRAINT "adventures_activity_id_activities_id_fk" FOREIGN KEY ("activity_id") REFERENCES "public"."activities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_adventures_v" ADD CONSTRAINT "_adventures_v_version_activity_id_activities_id_fk" FOREIGN KEY ("version_activity_id") REFERENCES "public"."activities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_activities_fk" FOREIGN KEY ("activities_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_activities_fk" FOREIGN KEY ("activities_id") REFERENCES "public"."activities"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_things_to_do_moods_items_activity_idx" ON "pages_blocks_things_to_do_moods_items" USING btree ("activity_id");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_items_activity_idx" ON "_pages_v_blocks_things_to_do_moods_items" USING btree ("activity_id");
  CREATE INDEX "adventures_activity_idx" ON "adventures" USING btree ("activity_id");
  CREATE INDEX "_adventures_v_version_version_activity_idx" ON "_adventures_v" USING btree ("version_activity_id");
  CREATE INDEX "redirects_rels_activities_id_idx" ON "redirects_rels" USING btree ("activities_id");
  CREATE INDEX "payload_locked_documents_rels_activities_id_idx" ON "payload_locked_documents_rels" USING btree ("activities_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "activities_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_ticket_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_good_to_know" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "activities_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_ticket_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_good_to_know" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_version_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_activities_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "activities_highlights" CASCADE;
  DROP TABLE "activities_included" CASCADE;
  DROP TABLE "activities_ticket_types" CASCADE;
  DROP TABLE "activities_good_to_know" CASCADE;
  DROP TABLE "activities_gallery" CASCADE;
  DROP TABLE "activities_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "activities_blocks_page_hero" CASCADE;
  DROP TABLE "activities_blocks_plain_hero" CASCADE;
  DROP TABLE "activities_blocks_link_cards_cards" CASCADE;
  DROP TABLE "activities_blocks_link_cards" CASCADE;
  DROP TABLE "activities_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "activities_blocks_card_grid" CASCADE;
  DROP TABLE "activities_blocks_package_rows" CASCADE;
  DROP TABLE "activities_blocks_steps_steps" CASCADE;
  DROP TABLE "activities_blocks_steps" CASCADE;
  DROP TABLE "activities_blocks_key_facts_facts" CASCADE;
  DROP TABLE "activities_blocks_key_facts" CASCADE;
  DROP TABLE "activities_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "activities_blocks_numbered_cards" CASCADE;
  DROP TABLE "activities_blocks_logo_grid" CASCADE;
  DROP TABLE "activities_blocks_testimonials_grid" CASCADE;
  DROP TABLE "activities_blocks_blog_list" CASCADE;
  DROP TABLE "activities_blocks_faq_groups" CASCADE;
  DROP TABLE "activities_blocks_enquiry_band" CASCADE;
  DROP TABLE "activities_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "activities_blocks_contact_cards" CASCADE;
  DROP TABLE "activities_blocks_rich_text" CASCADE;
  DROP TABLE "activities_blocks_form" CASCADE;
  DROP TABLE "activities_blocks_adventures" CASCADE;
  DROP TABLE "activities" CASCADE;
  DROP TABLE "activities_rels" CASCADE;
  DROP TABLE "_activities_v_version_highlights" CASCADE;
  DROP TABLE "_activities_v_version_included" CASCADE;
  DROP TABLE "_activities_v_version_ticket_types" CASCADE;
  DROP TABLE "_activities_v_version_good_to_know" CASCADE;
  DROP TABLE "_activities_v_version_gallery" CASCADE;
  DROP TABLE "_activities_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_activities_v_blocks_page_hero" CASCADE;
  DROP TABLE "_activities_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_activities_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_link_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_card_grid" CASCADE;
  DROP TABLE "_activities_v_blocks_package_rows" CASCADE;
  DROP TABLE "_activities_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_activities_v_blocks_steps" CASCADE;
  DROP TABLE "_activities_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_activities_v_blocks_key_facts" CASCADE;
  DROP TABLE "_activities_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_activities_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_activities_v_blocks_blog_list" CASCADE;
  DROP TABLE "_activities_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_activities_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_activities_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_activities_v_blocks_rich_text" CASCADE;
  DROP TABLE "_activities_v_blocks_form" CASCADE;
  DROP TABLE "_activities_v_blocks_adventures" CASCADE;
  DROP TABLE "_activities_v" CASCADE;
  DROP TABLE "_activities_v_rels" CASCADE;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" DROP CONSTRAINT "pages_blocks_things_to_do_moods_items_activity_id_a_535b6cc0_fk";
  
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" DROP CONSTRAINT "_pages_v_blocks_things_to_do_moods_items_activity_i_cd028db4_fk";
  
  ALTER TABLE "adventures" DROP CONSTRAINT "adventures_activity_id_activities_id_fk";
  
  ALTER TABLE "_adventures_v" DROP CONSTRAINT "_adventures_v_version_activity_id_activities_id_fk";
  
  ALTER TABLE "redirects_rels" DROP CONSTRAINT "redirects_rels_activities_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_activities_fk";
  
  ALTER TABLE "pages_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "_pages_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "emirates_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "emirates_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "_emirates_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "_emirates_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "day_trips_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "day_trips_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "_day_trips_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "_day_trips_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "packages_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "packages_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "_packages_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "_packages_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "holiday_styles_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "holiday_styles_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "b2b_services_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "b2b_services_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE text;
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::text;
  DROP TYPE "public"."cg_src";
  CREATE TYPE "public"."cg_src" AS ENUM('dayTrips', 'tickets', 'guides', 'destinations', 'packages', 'manual');
  ALTER TABLE "pages_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "pages_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "_pages_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "_pages_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "emirates_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "emirates_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "_emirates_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "_emirates_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "day_trips_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "day_trips_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "_day_trips_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "_day_trips_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "packages_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "packages_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "_packages_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "_packages_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "holiday_styles_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "holiday_styles_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "b2b_services_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "b2b_services_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ALTER COLUMN "source" SET DEFAULT 'dayTrips'::"public"."cg_src";
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ALTER COLUMN "source" SET DATA TYPE "public"."cg_src" USING "source"::"public"."cg_src";
  DROP INDEX "pages_blocks_things_to_do_moods_items_activity_idx";
  DROP INDEX "_pages_v_blocks_things_to_do_moods_items_activity_idx";
  DROP INDEX "adventures_activity_idx";
  DROP INDEX "_adventures_v_version_version_activity_idx";
  DROP INDEX "redirects_rels_activities_id_idx";
  DROP INDEX "payload_locked_documents_rels_activities_id_idx";
  ALTER TABLE "pages_blocks_packages_stack" ALTER COLUMN "eyebrow" SET DEFAULT 'Multi-City Packages';
  ALTER TABLE "pages_blocks_packages_stack" ALTER COLUMN "link_href" SET DEFAULT '/uae-experiences/multi-city-packages';
  ALTER TABLE "_pages_v_blocks_packages_stack" ALTER COLUMN "eyebrow" SET DEFAULT 'Multi-City Packages';
  ALTER TABLE "_pages_v_blocks_packages_stack" ALTER COLUMN "link_href" SET DEFAULT '/uae-experiences/multi-city-packages';
  ALTER TABLE "pages_blocks_things_to_do_moods_items" DROP COLUMN "activity_id";
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" DROP COLUMN "activity_id";
  ALTER TABLE "adventures" DROP COLUMN "activity_id";
  ALTER TABLE "_adventures_v" DROP COLUMN "version_activity_id";
  ALTER TABLE "redirects_rels" DROP COLUMN "activities_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "activities_id";
  DROP TYPE "public"."enum_activities_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum_activities_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_activities_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum_activities_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_activities_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum_activities_blocks_form_form_type";
  DROP TYPE "public"."enum_activities_category";
  DROP TYPE "public"."enum_activities_price_price_type";
  DROP TYPE "public"."enum_activities_market";
  DROP TYPE "public"."enum_activities_status";
  DROP TYPE "public"."enum__activities_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__activities_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__activities_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__activities_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__activities_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__activities_v_blocks_form_form_type";
  DROP TYPE "public"."enum__activities_v_version_category";
  DROP TYPE "public"."enum__activities_v_version_price_price_type";
  DROP TYPE "public"."enum__activities_v_version_market";
  DROP TYPE "public"."enum__activities_v_version_status";`)
}
