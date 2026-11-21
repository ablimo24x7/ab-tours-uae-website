import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_things_to_do_moods_icon_key" AS ENUM('thrill', 'culture', 'relax', 'family', 'city');
  CREATE TYPE "public"."blk_thm" AS ENUM('default', 'light', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_adventures_rail_source" AS ENUM('all', 'emirate', 'selected');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."btn_var" AS ENUM('green', 'sun', 'ghost', 'line');
  CREATE TYPE "public"."enum_pages_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."cg_src" AS ENUM('dayTrips', 'tickets', 'guides', 'destinations', 'packages', 'manual');
  CREATE TYPE "public"."cg_sty" AS ENUM('wide', 'portrait');
  CREATE TYPE "public"."enum_ed_txt_img_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_pages_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."cc_col" AS ENUM('green', 'blue', 'tintBlue');
  CREATE TYPE "public"."enum_pages_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum_pages_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum_emirates_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_emirates_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_emirates_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_emirates_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_emirates_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_emirates_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum_day_trips_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_day_trips_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_day_trips_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_day_trips_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_day_trips_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_day_trips_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum_packages_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_packages_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_packages_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_packages_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_packages_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_packages_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum_holiday_styles_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_holiday_styles_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_holiday_styles_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_holiday_styles_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_holiday_styles_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_holiday_styles_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum_b2b_services_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_b2b_services_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_b2b_services_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_b2b_services_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_b2b_services_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum_b2b_services_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TABLE "pages_blocks_hero_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"location_label" varchar NOT NULL,
  	"headline" varchar NOT NULL,
  	"video_id" integer,
  	"fallback_image_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"film_button_label" varchar DEFAULT 'Watch the film',
  	"film_anchor_id" varchar DEFAULT 'cine',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_plan_bar_date_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_plan_bar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"explore_label" varchar DEFAULT 'Explore',
  	"dates_label" varchar DEFAULT 'Travel dates',
  	"submit_label" varchar DEFAULT 'Start planning',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_things_to_do_moods_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"emirate_id" integer,
  	"image_id" integer,
  	"link" varchar
  );
  
  CREATE TABLE "pages_blocks_things_to_do_moods" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar,
  	"icon_key" "enum_pages_blocks_things_to_do_moods_icon_key" DEFAULT 'thrill' NOT NULL
  );
  
  CREATE TABLE "pages_blocks_things_to_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Day trips & tickets',
  	"heading" varchar DEFAULT 'Top things to do',
  	"intro" varchar DEFAULT 'What’s your travel mood? Pick one — every idea is arranged by our UAE team.',
  	"link_label" varchar DEFAULT 'View all day trips',
  	"link_href" varchar DEFAULT '/uae-experiences/day-trips',
  	"all_label" varchar DEFAULT 'All day trips',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_packages_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Multi-City Packages',
  	"heading" varchar DEFAULT 'Journeys across the Emirates',
  	"intro" varchar DEFAULT 'Ready-made routes our travel designers adjust to your dates, pace and budget.',
  	"link_label" varchar DEFAULT 'All packages',
  	"link_href" varchar DEFAULT '/uae-experiences/multi-city-packages',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_adventures_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"eyebrow" varchar DEFAULT 'Bucket-list adventures',
  	"heading" varchar DEFAULT 'Go big. The UAE does.',
  	"intro" varchar DEFAULT 'Skies, dunes, mountains and sea — the experiences guests talk about for years.',
  	"source" "enum_pages_blocks_adventures_rail_source" DEFAULT 'all',
  	"emirate_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_holiday_styles_filter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'International Outbound Holidays',
  	"heading" varchar DEFAULT 'Beyond the UAE',
  	"intro" varchar DEFAULT 'Holidays for UAE residents, from easy-visa escapes to premium journeys — planned by the same team.',
  	"link_label" varchar DEFAULT 'All holidays',
  	"link_href" varchar DEFAULT '/international-holidays',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_film_chapters_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"place" varchar NOT NULL,
  	"video_id" integer,
  	"poster_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_blocks_film_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Watch the UAE',
  	"heading" varchar DEFAULT 'See it before you go',
  	"intro" varchar DEFAULT 'Five short films from the places our guests love most.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'AB Tours UAE',
  	"prefix_text" varchar DEFAULT 'Desert, mountains, sea and city. ',
  	"highlighted_phrase" varchar DEFAULT 'Every journey planned by locals',
  	"suffix_text" varchar DEFAULT ' — and every request answered by a real person.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_emirates_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'UAE Experiences',
  	"heading" varchar DEFAULT 'Discover the Emirates',
  	"intro" varchar DEFAULT 'Each emirate has its own character. Most guests combine two or three. Tap the heart to save one to your trip.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_spin_compass" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Can’t decide?',
  	"heading" varchar DEFAULT 'Spin for an adventure',
  	"line" varchar DEFAULT 'Let the compass choose your next UAE experience.',
  	"button_label" varchar DEFAULT 'Spin the compass',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_season_campaign_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_season_campaign" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"tag" varchar DEFAULT 'This season',
  	"headline_prefix" varchar DEFAULT 'Winter in the UAE is',
  	"headline_highlight" varchar DEFAULT 'on',
  	"text" varchar DEFAULT 'Desert camps under the stars, sunrise balloon flights, mountain trails and beach days — the best months to be outside.',
  	"button_label" varchar DEFAULT 'Plan my winter escape',
  	"quote_item" varchar DEFAULT 'Winter in the UAE',
  	"background_image_id" integer,
  	"bridge_to_dark" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_b2b_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'B2B & Corporate Solutions',
  	"heading" varchar DEFAULT 'A partner on the ground',
  	"intro" varchar DEFAULT 'For travel agencies, companies and event organisers working in the UAE.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partners_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"label" varchar DEFAULT 'Strategic Partners',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_moments_wall_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"caption" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_moments_wall" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"hashtag" varchar DEFAULT '#ABToursUAE',
  	"heading" varchar DEFAULT 'Moments from our travellers',
  	"intro" varchar DEFAULT 'Share yours with #ABToursUAE — the best ones end up here.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_guides_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Resources',
  	"heading" varchar DEFAULT 'Travel guides',
  	"link_label" varchar DEFAULT 'All guides',
  	"link_href" varchar DEFAULT '/resources/travel-guides',
  	"count" numeric DEFAULT 4,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"line" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Contact & Enquiries',
  	"heading_prefix" varchar DEFAULT 'Three ways',
  	"heading_highlight" varchar DEFAULT 'to start.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "enum_pages_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "pages_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer NOT NULL,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_pages_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_link_cards" (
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
  
  CREATE TABLE "pages_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_pages_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips' NOT NULL,
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ed_txt_img_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "ed_txt_img" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum_ed_txt_img_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_pages_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_pages_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "pages_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_pages_blocks_form_form_type" DEFAULT 'quote' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_adventures" (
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
  
  CREATE TABLE "pages_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"is_homepage" boolean DEFAULT false,
  	"market" "enum_pages_market" DEFAULT 'UAE',
  	"parent_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"packages_id" integer,
  	"adventures_id" integer,
  	"holiday_styles_id" integer,
  	"emirates_id" integer,
  	"b2b_services_id" integer,
  	"partners_id" integer,
  	"pages_id" integer,
  	"day_trips_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer,
  	"testimonials_id" integer,
  	"faqs_id" integer
  );
  
  CREATE TABLE "emirates_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "enum_emirates_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "emirates_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer NOT NULL,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_emirates_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "emirates_blocks_link_cards" (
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
  
  CREATE TABLE "emirates_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_emirates_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "emirates_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips' NOT NULL,
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "emirates_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "emirates_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "emirates_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_emirates_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_emirates_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "emirates_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_emirates_blocks_form_form_type" DEFAULT 'quote' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "emirates_blocks_adventures" (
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
  
  CREATE TABLE "day_trips_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "enum_day_trips_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "day_trips_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer NOT NULL,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_day_trips_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "day_trips_blocks_link_cards" (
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
  
  CREATE TABLE "day_trips_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_day_trips_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "day_trips_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips' NOT NULL,
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "day_trips_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "day_trips_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "day_trips_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_day_trips_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_day_trips_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "day_trips_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_day_trips_blocks_form_form_type" DEFAULT 'quote' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "day_trips_blocks_adventures" (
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
  
  CREATE TABLE "packages_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "enum_packages_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "packages_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer NOT NULL,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_packages_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "packages_blocks_link_cards" (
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
  
  CREATE TABLE "packages_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_packages_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "packages_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips' NOT NULL,
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "packages_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "packages_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "packages_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_packages_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_packages_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "packages_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_packages_blocks_form_form_type" DEFAULT 'quote' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "packages_blocks_adventures" (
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
  
  CREATE TABLE "holiday_styles_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "enum_holiday_styles_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "holiday_styles_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer NOT NULL,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_holiday_styles_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "holiday_styles_blocks_link_cards" (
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
  
  CREATE TABLE "holiday_styles_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_holiday_styles_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips' NOT NULL,
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "holiday_styles_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "holiday_styles_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "holiday_styles_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_holiday_styles_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_holiday_styles_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "holiday_styles_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_holiday_styles_blocks_form_form_type" DEFAULT 'quote' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "holiday_styles_blocks_adventures" (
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
  
  CREATE TABLE "b2b_services_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"link_type" "enum_b2b_services_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green'
  );
  
  CREATE TABLE "b2b_services_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"image_id" integer NOT NULL,
  	"video_id" integer,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_plain_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_b2b_services_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "b2b_services_blocks_link_cards" (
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
  
  CREATE TABLE "b2b_services_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_b2b_services_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"source" "cg_src" DEFAULT 'dayTrips' NOT NULL,
  	"emirate_filter_id" integer,
  	"card_style" "cg_sty" DEFAULT 'wide',
  	"note_below" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_package_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL
  );
  
  CREATE TABLE "b2b_services_blocks_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"heading" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "b2b_services_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "b2b_services_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum_b2b_services_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_enquiry_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar NOT NULL,
  	"text" varchar,
  	"default_interest" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum_b2b_services_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green'
  );
  
  CREATE TABLE "b2b_services_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"body" jsonb NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum_b2b_services_blocks_form_form_type" DEFAULT 'quote' NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "b2b_services_blocks_adventures" (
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
  
  CREATE TABLE "b2b_services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer,
  	"partners_id" integer,
  	"testimonials_id" integer,
  	"faqs_id" integer
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer
  );
  
  ALTER TABLE "emirates_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "emirates_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "day_trips_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "packages_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "holiday_styles_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "b2b_services_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "blog_posts_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "emirates_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "emirates_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "day_trips_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "packages_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "holiday_styles_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "b2b_services_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "blog_posts_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "day_trips_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "day_trips_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "packages_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "holiday_styles_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "b2b_services_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "blog_posts_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "packages_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "emirates_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "day_trips_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "packages_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "holiday_styles_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "b2b_services_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "guides_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "blog_posts_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "partners_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "holiday_styles_rels" ADD COLUMN "faqs_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pages_id" integer;
  ALTER TABLE "pages_blocks_hero_slider_slides" ADD CONSTRAINT "pages_blocks_hero_slider_slides_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slider_slides" ADD CONSTRAINT "pages_blocks_hero_slider_slides_fallback_image_id_media_id_fk" FOREIGN KEY ("fallback_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slider_slides" ADD CONSTRAINT "pages_blocks_hero_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_slider" ADD CONSTRAINT "pages_blocks_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_plan_bar_date_options" ADD CONSTRAINT "pages_blocks_plan_bar_date_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_plan_bar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_plan_bar" ADD CONSTRAINT "pages_blocks_plan_bar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ADD CONSTRAINT "pages_blocks_things_to_do_moods_items_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ADD CONSTRAINT "pages_blocks_things_to_do_moods_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ADD CONSTRAINT "pages_blocks_things_to_do_moods_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_things_to_do_moods"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_things_to_do_moods" ADD CONSTRAINT "pages_blocks_things_to_do_moods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_things_to_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_things_to_do" ADD CONSTRAINT "pages_blocks_things_to_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_packages_stack" ADD CONSTRAINT "pages_blocks_packages_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adventures_rail" ADD CONSTRAINT "pages_blocks_adventures_rail_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_adventures_rail" ADD CONSTRAINT "pages_blocks_adventures_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_holiday_styles_filter" ADD CONSTRAINT "pages_blocks_holiday_styles_filter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ADD CONSTRAINT "pages_blocks_film_chapters_chapters_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ADD CONSTRAINT "pages_blocks_film_chapters_chapters_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ADD CONSTRAINT "pages_blocks_film_chapters_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_film_chapters"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_film_chapters" ADD CONSTRAINT "pages_blocks_film_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement" ADD CONSTRAINT "pages_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_emirates_rail" ADD CONSTRAINT "pages_blocks_emirates_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spin_compass" ADD CONSTRAINT "pages_blocks_spin_compass_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_season_campaign_quick_links" ADD CONSTRAINT "pages_blocks_season_campaign_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_season_campaign"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_season_campaign" ADD CONSTRAINT "pages_blocks_season_campaign_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_season_campaign" ADD CONSTRAINT "pages_blocks_season_campaign_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_b2b_accordion" ADD CONSTRAINT "pages_blocks_b2b_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partners_strip" ADD CONSTRAINT "pages_blocks_partners_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_moments_wall_photos" ADD CONSTRAINT "pages_blocks_moments_wall_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_moments_wall_photos" ADD CONSTRAINT "pages_blocks_moments_wall_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_moments_wall"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_moments_wall" ADD CONSTRAINT "pages_blocks_moments_wall_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides_grid" ADD CONSTRAINT "pages_blocks_guides_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_rows_rows" ADD CONSTRAINT "pages_blocks_contact_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_rows" ADD CONSTRAINT "pages_blocks_contact_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero_buttons" ADD CONSTRAINT "pages_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_plain_hero" ADD CONSTRAINT "pages_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_cards_cards" ADD CONSTRAINT "pages_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_cards" ADD CONSTRAINT "pages_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_manual_cards" ADD CONSTRAINT "pages_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_manual_cards" ADD CONSTRAINT "pages_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid" ADD CONSTRAINT "pages_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid" ADD CONSTRAINT "pages_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_package_rows" ADD CONSTRAINT "pages_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ed_txt_img_list" ADD CONSTRAINT "ed_txt_img_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ed_txt_img"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ed_txt_img" ADD CONSTRAINT "ed_txt_img_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ed_txt_img" ADD CONSTRAINT "ed_txt_img_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ed_txt_img" ADD CONSTRAINT "ed_txt_img_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps_steps" ADD CONSTRAINT "pages_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_steps" ADD CONSTRAINT "pages_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_facts_facts" ADD CONSTRAINT "pages_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_facts" ADD CONSTRAINT "pages_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbered_cards_cards" ADD CONSTRAINT "pages_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_numbered_cards" ADD CONSTRAINT "pages_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_grid" ADD CONSTRAINT "pages_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_grid" ADD CONSTRAINT "pages_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_blog_list" ADD CONSTRAINT "pages_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_groups" ADD CONSTRAINT "pages_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_enquiry_band" ADD CONSTRAINT "pages_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_cards_cards" ADD CONSTRAINT "pages_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_cards" ADD CONSTRAINT "pages_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form" ADD CONSTRAINT "pages_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_adventures" ADD CONSTRAINT "pages_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_adventures" ADD CONSTRAINT "pages_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_adventures_fk" FOREIGN KEY ("adventures_id") REFERENCES "public"."adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_page_hero_buttons" ADD CONSTRAINT "emirates_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_page_hero" ADD CONSTRAINT "emirates_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_blocks_page_hero" ADD CONSTRAINT "emirates_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_blocks_page_hero" ADD CONSTRAINT "emirates_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_plain_hero" ADD CONSTRAINT "emirates_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_link_cards_cards" ADD CONSTRAINT "emirates_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_link_cards" ADD CONSTRAINT "emirates_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_card_grid_manual_cards" ADD CONSTRAINT "emirates_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_blocks_card_grid_manual_cards" ADD CONSTRAINT "emirates_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_card_grid" ADD CONSTRAINT "emirates_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_blocks_card_grid" ADD CONSTRAINT "emirates_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_package_rows" ADD CONSTRAINT "emirates_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_steps_steps" ADD CONSTRAINT "emirates_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_steps" ADD CONSTRAINT "emirates_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_key_facts_facts" ADD CONSTRAINT "emirates_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_key_facts" ADD CONSTRAINT "emirates_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_numbered_cards_cards" ADD CONSTRAINT "emirates_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_numbered_cards" ADD CONSTRAINT "emirates_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_logo_grid" ADD CONSTRAINT "emirates_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_testimonials_grid" ADD CONSTRAINT "emirates_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_blog_list" ADD CONSTRAINT "emirates_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_faq_groups" ADD CONSTRAINT "emirates_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_enquiry_band" ADD CONSTRAINT "emirates_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_contact_cards_cards" ADD CONSTRAINT "emirates_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_contact_cards" ADD CONSTRAINT "emirates_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_rich_text" ADD CONSTRAINT "emirates_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_form" ADD CONSTRAINT "emirates_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_blocks_adventures" ADD CONSTRAINT "emirates_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates_blocks_adventures" ADD CONSTRAINT "emirates_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_page_hero_buttons" ADD CONSTRAINT "day_trips_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_page_hero" ADD CONSTRAINT "day_trips_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_page_hero" ADD CONSTRAINT "day_trips_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_page_hero" ADD CONSTRAINT "day_trips_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_plain_hero" ADD CONSTRAINT "day_trips_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_link_cards_cards" ADD CONSTRAINT "day_trips_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_link_cards" ADD CONSTRAINT "day_trips_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_card_grid_manual_cards" ADD CONSTRAINT "day_trips_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_card_grid_manual_cards" ADD CONSTRAINT "day_trips_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_card_grid" ADD CONSTRAINT "day_trips_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_card_grid" ADD CONSTRAINT "day_trips_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_package_rows" ADD CONSTRAINT "day_trips_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_steps_steps" ADD CONSTRAINT "day_trips_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_steps" ADD CONSTRAINT "day_trips_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_key_facts_facts" ADD CONSTRAINT "day_trips_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_key_facts" ADD CONSTRAINT "day_trips_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_numbered_cards_cards" ADD CONSTRAINT "day_trips_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_numbered_cards" ADD CONSTRAINT "day_trips_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_logo_grid" ADD CONSTRAINT "day_trips_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_testimonials_grid" ADD CONSTRAINT "day_trips_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_blog_list" ADD CONSTRAINT "day_trips_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_faq_groups" ADD CONSTRAINT "day_trips_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_enquiry_band" ADD CONSTRAINT "day_trips_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_contact_cards_cards" ADD CONSTRAINT "day_trips_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_contact_cards" ADD CONSTRAINT "day_trips_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_rich_text" ADD CONSTRAINT "day_trips_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_form" ADD CONSTRAINT "day_trips_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_adventures" ADD CONSTRAINT "day_trips_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips_blocks_adventures" ADD CONSTRAINT "day_trips_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_page_hero_buttons" ADD CONSTRAINT "packages_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_page_hero" ADD CONSTRAINT "packages_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_blocks_page_hero" ADD CONSTRAINT "packages_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_blocks_page_hero" ADD CONSTRAINT "packages_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_plain_hero" ADD CONSTRAINT "packages_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_link_cards_cards" ADD CONSTRAINT "packages_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_link_cards" ADD CONSTRAINT "packages_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_card_grid_manual_cards" ADD CONSTRAINT "packages_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_blocks_card_grid_manual_cards" ADD CONSTRAINT "packages_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_card_grid" ADD CONSTRAINT "packages_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_blocks_card_grid" ADD CONSTRAINT "packages_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_package_rows" ADD CONSTRAINT "packages_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_steps_steps" ADD CONSTRAINT "packages_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_steps" ADD CONSTRAINT "packages_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_key_facts_facts" ADD CONSTRAINT "packages_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_key_facts" ADD CONSTRAINT "packages_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_numbered_cards_cards" ADD CONSTRAINT "packages_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_numbered_cards" ADD CONSTRAINT "packages_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_logo_grid" ADD CONSTRAINT "packages_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_testimonials_grid" ADD CONSTRAINT "packages_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_blog_list" ADD CONSTRAINT "packages_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_faq_groups" ADD CONSTRAINT "packages_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_enquiry_band" ADD CONSTRAINT "packages_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_contact_cards_cards" ADD CONSTRAINT "packages_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_contact_cards" ADD CONSTRAINT "packages_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_rich_text" ADD CONSTRAINT "packages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_form" ADD CONSTRAINT "packages_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_blocks_adventures" ADD CONSTRAINT "packages_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages_blocks_adventures" ADD CONSTRAINT "packages_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_page_hero_buttons" ADD CONSTRAINT "holiday_styles_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_page_hero" ADD CONSTRAINT "holiday_styles_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_page_hero" ADD CONSTRAINT "holiday_styles_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_page_hero" ADD CONSTRAINT "holiday_styles_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_plain_hero" ADD CONSTRAINT "holiday_styles_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_link_cards_cards" ADD CONSTRAINT "holiday_styles_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_link_cards" ADD CONSTRAINT "holiday_styles_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_card_grid_manual_cards" ADD CONSTRAINT "holiday_styles_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_card_grid_manual_cards" ADD CONSTRAINT "holiday_styles_blocks_card_grid_manual_cards_image__1337d0e7_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_card_grid" ADD CONSTRAINT "holiday_styles_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_card_grid" ADD CONSTRAINT "holiday_styles_blocks_card_grid_emirate_filter_id_e_438820e3_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_package_rows" ADD CONSTRAINT "holiday_styles_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_steps_steps" ADD CONSTRAINT "holiday_styles_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_steps" ADD CONSTRAINT "holiday_styles_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_key_facts_facts" ADD CONSTRAINT "holiday_styles_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_key_facts" ADD CONSTRAINT "holiday_styles_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_numbered_cards_cards" ADD CONSTRAINT "holiday_styles_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_numbered_cards" ADD CONSTRAINT "holiday_styles_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_logo_grid" ADD CONSTRAINT "holiday_styles_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_testimonials_grid" ADD CONSTRAINT "holiday_styles_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_blog_list" ADD CONSTRAINT "holiday_styles_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_faq_groups" ADD CONSTRAINT "holiday_styles_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_enquiry_band" ADD CONSTRAINT "holiday_styles_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_contact_cards_cards" ADD CONSTRAINT "holiday_styles_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_contact_cards" ADD CONSTRAINT "holiday_styles_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_rich_text" ADD CONSTRAINT "holiday_styles_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_form" ADD CONSTRAINT "holiday_styles_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_adventures" ADD CONSTRAINT "holiday_styles_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles_blocks_adventures" ADD CONSTRAINT "holiday_styles_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_page_hero_buttons" ADD CONSTRAINT "b2b_services_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_page_hero" ADD CONSTRAINT "b2b_services_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_page_hero" ADD CONSTRAINT "b2b_services_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_page_hero" ADD CONSTRAINT "b2b_services_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_plain_hero" ADD CONSTRAINT "b2b_services_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_link_cards_cards" ADD CONSTRAINT "b2b_services_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_link_cards" ADD CONSTRAINT "b2b_services_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_card_grid_manual_cards" ADD CONSTRAINT "b2b_services_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_card_grid_manual_cards" ADD CONSTRAINT "b2b_services_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_card_grid" ADD CONSTRAINT "b2b_services_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_card_grid" ADD CONSTRAINT "b2b_services_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_package_rows" ADD CONSTRAINT "b2b_services_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_steps_steps" ADD CONSTRAINT "b2b_services_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_steps" ADD CONSTRAINT "b2b_services_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_key_facts_facts" ADD CONSTRAINT "b2b_services_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_key_facts" ADD CONSTRAINT "b2b_services_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_numbered_cards_cards" ADD CONSTRAINT "b2b_services_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_numbered_cards" ADD CONSTRAINT "b2b_services_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_logo_grid" ADD CONSTRAINT "b2b_services_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_testimonials_grid" ADD CONSTRAINT "b2b_services_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_blog_list" ADD CONSTRAINT "b2b_services_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_faq_groups" ADD CONSTRAINT "b2b_services_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_enquiry_band" ADD CONSTRAINT "b2b_services_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_contact_cards_cards" ADD CONSTRAINT "b2b_services_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_contact_cards" ADD CONSTRAINT "b2b_services_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_rich_text" ADD CONSTRAINT "b2b_services_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_form" ADD CONSTRAINT "b2b_services_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_adventures" ADD CONSTRAINT "b2b_services_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services_blocks_adventures" ADD CONSTRAINT "b2b_services_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "b2b_services_rels" ADD CONSTRAINT "b2b_services_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_slider_slides_order_idx" ON "pages_blocks_hero_slider_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slider_slides_parent_id_idx" ON "pages_blocks_hero_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slider_slides_video_idx" ON "pages_blocks_hero_slider_slides" USING btree ("video_id");
  CREATE INDEX "pages_blocks_hero_slider_slides_fallback_image_idx" ON "pages_blocks_hero_slider_slides" USING btree ("fallback_image_id");
  CREATE INDEX "pages_blocks_hero_slider_order_idx" ON "pages_blocks_hero_slider" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_slider_parent_id_idx" ON "pages_blocks_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_slider_path_idx" ON "pages_blocks_hero_slider" USING btree ("_path");
  CREATE INDEX "pages_blocks_plan_bar_date_options_order_idx" ON "pages_blocks_plan_bar_date_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_plan_bar_date_options_parent_id_idx" ON "pages_blocks_plan_bar_date_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_plan_bar_order_idx" ON "pages_blocks_plan_bar" USING btree ("_order");
  CREATE INDEX "pages_blocks_plan_bar_parent_id_idx" ON "pages_blocks_plan_bar" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_plan_bar_path_idx" ON "pages_blocks_plan_bar" USING btree ("_path");
  CREATE INDEX "pages_blocks_things_to_do_moods_items_order_idx" ON "pages_blocks_things_to_do_moods_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_things_to_do_moods_items_parent_id_idx" ON "pages_blocks_things_to_do_moods_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_things_to_do_moods_items_emirate_idx" ON "pages_blocks_things_to_do_moods_items" USING btree ("emirate_id");
  CREATE INDEX "pages_blocks_things_to_do_moods_items_image_idx" ON "pages_blocks_things_to_do_moods_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_things_to_do_moods_order_idx" ON "pages_blocks_things_to_do_moods" USING btree ("_order");
  CREATE INDEX "pages_blocks_things_to_do_moods_parent_id_idx" ON "pages_blocks_things_to_do_moods" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_things_to_do_order_idx" ON "pages_blocks_things_to_do" USING btree ("_order");
  CREATE INDEX "pages_blocks_things_to_do_parent_id_idx" ON "pages_blocks_things_to_do" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_things_to_do_path_idx" ON "pages_blocks_things_to_do" USING btree ("_path");
  CREATE INDEX "pages_blocks_packages_stack_order_idx" ON "pages_blocks_packages_stack" USING btree ("_order");
  CREATE INDEX "pages_blocks_packages_stack_parent_id_idx" ON "pages_blocks_packages_stack" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_packages_stack_path_idx" ON "pages_blocks_packages_stack" USING btree ("_path");
  CREATE INDEX "pages_blocks_adventures_rail_order_idx" ON "pages_blocks_adventures_rail" USING btree ("_order");
  CREATE INDEX "pages_blocks_adventures_rail_parent_id_idx" ON "pages_blocks_adventures_rail" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adventures_rail_path_idx" ON "pages_blocks_adventures_rail" USING btree ("_path");
  CREATE INDEX "pages_blocks_adventures_rail_emirate_idx" ON "pages_blocks_adventures_rail" USING btree ("emirate_id");
  CREATE INDEX "pages_blocks_holiday_styles_filter_order_idx" ON "pages_blocks_holiday_styles_filter" USING btree ("_order");
  CREATE INDEX "pages_blocks_holiday_styles_filter_parent_id_idx" ON "pages_blocks_holiday_styles_filter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_holiday_styles_filter_path_idx" ON "pages_blocks_holiday_styles_filter" USING btree ("_path");
  CREATE INDEX "pages_blocks_film_chapters_chapters_order_idx" ON "pages_blocks_film_chapters_chapters" USING btree ("_order");
  CREATE INDEX "pages_blocks_film_chapters_chapters_parent_id_idx" ON "pages_blocks_film_chapters_chapters" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_film_chapters_chapters_video_idx" ON "pages_blocks_film_chapters_chapters" USING btree ("video_id");
  CREATE INDEX "pages_blocks_film_chapters_chapters_poster_idx" ON "pages_blocks_film_chapters_chapters" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_film_chapters_order_idx" ON "pages_blocks_film_chapters" USING btree ("_order");
  CREATE INDEX "pages_blocks_film_chapters_parent_id_idx" ON "pages_blocks_film_chapters" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_film_chapters_path_idx" ON "pages_blocks_film_chapters" USING btree ("_path");
  CREATE INDEX "pages_blocks_statement_order_idx" ON "pages_blocks_statement" USING btree ("_order");
  CREATE INDEX "pages_blocks_statement_parent_id_idx" ON "pages_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statement_path_idx" ON "pages_blocks_statement" USING btree ("_path");
  CREATE INDEX "pages_blocks_emirates_rail_order_idx" ON "pages_blocks_emirates_rail" USING btree ("_order");
  CREATE INDEX "pages_blocks_emirates_rail_parent_id_idx" ON "pages_blocks_emirates_rail" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_emirates_rail_path_idx" ON "pages_blocks_emirates_rail" USING btree ("_path");
  CREATE INDEX "pages_blocks_spin_compass_order_idx" ON "pages_blocks_spin_compass" USING btree ("_order");
  CREATE INDEX "pages_blocks_spin_compass_parent_id_idx" ON "pages_blocks_spin_compass" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spin_compass_path_idx" ON "pages_blocks_spin_compass" USING btree ("_path");
  CREATE INDEX "pages_blocks_season_campaign_quick_links_order_idx" ON "pages_blocks_season_campaign_quick_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_season_campaign_quick_links_parent_id_idx" ON "pages_blocks_season_campaign_quick_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_season_campaign_order_idx" ON "pages_blocks_season_campaign" USING btree ("_order");
  CREATE INDEX "pages_blocks_season_campaign_parent_id_idx" ON "pages_blocks_season_campaign" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_season_campaign_path_idx" ON "pages_blocks_season_campaign" USING btree ("_path");
  CREATE INDEX "pages_blocks_season_campaign_background_image_idx" ON "pages_blocks_season_campaign" USING btree ("background_image_id");
  CREATE INDEX "pages_blocks_b2b_accordion_order_idx" ON "pages_blocks_b2b_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_b2b_accordion_parent_id_idx" ON "pages_blocks_b2b_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_b2b_accordion_path_idx" ON "pages_blocks_b2b_accordion" USING btree ("_path");
  CREATE INDEX "pages_blocks_partners_strip_order_idx" ON "pages_blocks_partners_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_partners_strip_parent_id_idx" ON "pages_blocks_partners_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partners_strip_path_idx" ON "pages_blocks_partners_strip" USING btree ("_path");
  CREATE INDEX "pages_blocks_moments_wall_photos_order_idx" ON "pages_blocks_moments_wall_photos" USING btree ("_order");
  CREATE INDEX "pages_blocks_moments_wall_photos_parent_id_idx" ON "pages_blocks_moments_wall_photos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_moments_wall_photos_image_idx" ON "pages_blocks_moments_wall_photos" USING btree ("image_id");
  CREATE INDEX "pages_blocks_moments_wall_order_idx" ON "pages_blocks_moments_wall" USING btree ("_order");
  CREATE INDEX "pages_blocks_moments_wall_parent_id_idx" ON "pages_blocks_moments_wall" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_moments_wall_path_idx" ON "pages_blocks_moments_wall" USING btree ("_path");
  CREATE INDEX "pages_blocks_guides_grid_order_idx" ON "pages_blocks_guides_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_guides_grid_parent_id_idx" ON "pages_blocks_guides_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guides_grid_path_idx" ON "pages_blocks_guides_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_rows_rows_order_idx" ON "pages_blocks_contact_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_rows_rows_parent_id_idx" ON "pages_blocks_contact_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_rows_order_idx" ON "pages_blocks_contact_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_rows_parent_id_idx" ON "pages_blocks_contact_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_rows_path_idx" ON "pages_blocks_contact_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_hero_buttons_order_idx" ON "pages_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_buttons_parent_id_idx" ON "pages_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_order_idx" ON "pages_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_parent_id_idx" ON "pages_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_path_idx" ON "pages_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_hero_image_idx" ON "pages_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_page_hero_video_idx" ON "pages_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "pages_blocks_plain_hero_order_idx" ON "pages_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_plain_hero_parent_id_idx" ON "pages_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_plain_hero_path_idx" ON "pages_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_link_cards_cards_order_idx" ON "pages_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_cards_parent_id_idx" ON "pages_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_order_idx" ON "pages_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_parent_id_idx" ON "pages_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_path_idx" ON "pages_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_card_grid_manual_cards_order_idx" ON "pages_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_manual_cards_parent_id_idx" ON "pages_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_manual_cards_image_idx" ON "pages_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_card_grid_order_idx" ON "pages_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_parent_id_idx" ON "pages_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_path_idx" ON "pages_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_card_grid_emirate_filter_idx" ON "pages_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "pages_blocks_package_rows_order_idx" ON "pages_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_package_rows_parent_id_idx" ON "pages_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_package_rows_path_idx" ON "pages_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "ed_txt_img_list_order_idx" ON "ed_txt_img_list" USING btree ("_order");
  CREATE INDEX "ed_txt_img_list_parent_id_idx" ON "ed_txt_img_list" USING btree ("_parent_id");
  CREATE INDEX "ed_txt_img_order_idx" ON "ed_txt_img" USING btree ("_order");
  CREATE INDEX "ed_txt_img_parent_id_idx" ON "ed_txt_img" USING btree ("_parent_id");
  CREATE INDEX "ed_txt_img_path_idx" ON "ed_txt_img" USING btree ("_path");
  CREATE INDEX "ed_txt_img_image_idx" ON "ed_txt_img" USING btree ("image_id");
  CREATE INDEX "ed_txt_img_download_file_idx" ON "ed_txt_img" USING btree ("download_file_id");
  CREATE INDEX "pages_blocks_steps_steps_order_idx" ON "pages_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_steps_parent_id_idx" ON "pages_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_order_idx" ON "pages_blocks_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_steps_parent_id_idx" ON "pages_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_steps_path_idx" ON "pages_blocks_steps" USING btree ("_path");
  CREATE INDEX "pages_blocks_key_facts_facts_order_idx" ON "pages_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_key_facts_facts_parent_id_idx" ON "pages_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_key_facts_order_idx" ON "pages_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_key_facts_parent_id_idx" ON "pages_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_key_facts_path_idx" ON "pages_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "pages_blocks_numbered_cards_cards_order_idx" ON "pages_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbered_cards_cards_parent_id_idx" ON "pages_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbered_cards_order_idx" ON "pages_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_numbered_cards_parent_id_idx" ON "pages_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_numbered_cards_path_idx" ON "pages_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_logo_grid_order_idx" ON "pages_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_grid_parent_id_idx" ON "pages_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_grid_path_idx" ON "pages_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonials_grid_order_idx" ON "pages_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_grid_parent_id_idx" ON "pages_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_grid_path_idx" ON "pages_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_blog_list_order_idx" ON "pages_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_blog_list_parent_id_idx" ON "pages_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_blog_list_path_idx" ON "pages_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_groups_order_idx" ON "pages_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_groups_parent_id_idx" ON "pages_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_groups_path_idx" ON "pages_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "pages_blocks_enquiry_band_order_idx" ON "pages_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_enquiry_band_parent_id_idx" ON "pages_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_enquiry_band_path_idx" ON "pages_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_cards_cards_order_idx" ON "pages_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_cards_cards_parent_id_idx" ON "pages_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_cards_order_idx" ON "pages_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_cards_parent_id_idx" ON "pages_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_cards_path_idx" ON "pages_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_order_idx" ON "pages_blocks_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_parent_id_idx" ON "pages_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_path_idx" ON "pages_blocks_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_adventures_order_idx" ON "pages_blocks_adventures" USING btree ("_order");
  CREATE INDEX "pages_blocks_adventures_parent_id_idx" ON "pages_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_adventures_path_idx" ON "pages_blocks_adventures" USING btree ("_path");
  CREATE INDEX "pages_blocks_adventures_emirate_idx" ON "pages_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "pages_breadcrumbs_order_idx" ON "pages_breadcrumbs" USING btree ("_order");
  CREATE INDEX "pages_breadcrumbs_parent_id_idx" ON "pages_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "pages_breadcrumbs_doc_idx" ON "pages_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_packages_id_idx" ON "pages_rels" USING btree ("packages_id");
  CREATE INDEX "pages_rels_adventures_id_idx" ON "pages_rels" USING btree ("adventures_id");
  CREATE INDEX "pages_rels_holiday_styles_id_idx" ON "pages_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "pages_rels_emirates_id_idx" ON "pages_rels" USING btree ("emirates_id");
  CREATE INDEX "pages_rels_b2b_services_id_idx" ON "pages_rels" USING btree ("b2b_services_id");
  CREATE INDEX "pages_rels_partners_id_idx" ON "pages_rels" USING btree ("partners_id");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_day_trips_id_idx" ON "pages_rels" USING btree ("day_trips_id");
  CREATE INDEX "pages_rels_guides_id_idx" ON "pages_rels" USING btree ("guides_id");
  CREATE INDEX "pages_rels_blog_posts_id_idx" ON "pages_rels" USING btree ("blog_posts_id");
  CREATE INDEX "pages_rels_testimonials_id_idx" ON "pages_rels" USING btree ("testimonials_id");
  CREATE INDEX "pages_rels_faqs_id_idx" ON "pages_rels" USING btree ("faqs_id");
  CREATE INDEX "emirates_blocks_page_hero_buttons_order_idx" ON "emirates_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "emirates_blocks_page_hero_buttons_parent_id_idx" ON "emirates_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_page_hero_order_idx" ON "emirates_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "emirates_blocks_page_hero_parent_id_idx" ON "emirates_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_page_hero_path_idx" ON "emirates_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "emirates_blocks_page_hero_image_idx" ON "emirates_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "emirates_blocks_page_hero_video_idx" ON "emirates_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "emirates_blocks_plain_hero_order_idx" ON "emirates_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "emirates_blocks_plain_hero_parent_id_idx" ON "emirates_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_plain_hero_path_idx" ON "emirates_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "emirates_blocks_link_cards_cards_order_idx" ON "emirates_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_link_cards_cards_parent_id_idx" ON "emirates_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_link_cards_order_idx" ON "emirates_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_link_cards_parent_id_idx" ON "emirates_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_link_cards_path_idx" ON "emirates_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "emirates_blocks_card_grid_manual_cards_order_idx" ON "emirates_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_card_grid_manual_cards_parent_id_idx" ON "emirates_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_card_grid_manual_cards_image_idx" ON "emirates_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "emirates_blocks_card_grid_order_idx" ON "emirates_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "emirates_blocks_card_grid_parent_id_idx" ON "emirates_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_card_grid_path_idx" ON "emirates_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "emirates_blocks_card_grid_emirate_filter_idx" ON "emirates_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "emirates_blocks_package_rows_order_idx" ON "emirates_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "emirates_blocks_package_rows_parent_id_idx" ON "emirates_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_package_rows_path_idx" ON "emirates_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "emirates_blocks_steps_steps_order_idx" ON "emirates_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "emirates_blocks_steps_steps_parent_id_idx" ON "emirates_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_steps_order_idx" ON "emirates_blocks_steps" USING btree ("_order");
  CREATE INDEX "emirates_blocks_steps_parent_id_idx" ON "emirates_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_steps_path_idx" ON "emirates_blocks_steps" USING btree ("_path");
  CREATE INDEX "emirates_blocks_key_facts_facts_order_idx" ON "emirates_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "emirates_blocks_key_facts_facts_parent_id_idx" ON "emirates_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_key_facts_order_idx" ON "emirates_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "emirates_blocks_key_facts_parent_id_idx" ON "emirates_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_key_facts_path_idx" ON "emirates_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "emirates_blocks_numbered_cards_cards_order_idx" ON "emirates_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_numbered_cards_cards_parent_id_idx" ON "emirates_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_numbered_cards_order_idx" ON "emirates_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_numbered_cards_parent_id_idx" ON "emirates_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_numbered_cards_path_idx" ON "emirates_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "emirates_blocks_logo_grid_order_idx" ON "emirates_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "emirates_blocks_logo_grid_parent_id_idx" ON "emirates_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_logo_grid_path_idx" ON "emirates_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "emirates_blocks_testimonials_grid_order_idx" ON "emirates_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "emirates_blocks_testimonials_grid_parent_id_idx" ON "emirates_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_testimonials_grid_path_idx" ON "emirates_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "emirates_blocks_blog_list_order_idx" ON "emirates_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "emirates_blocks_blog_list_parent_id_idx" ON "emirates_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_blog_list_path_idx" ON "emirates_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "emirates_blocks_faq_groups_order_idx" ON "emirates_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "emirates_blocks_faq_groups_parent_id_idx" ON "emirates_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_faq_groups_path_idx" ON "emirates_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "emirates_blocks_enquiry_band_order_idx" ON "emirates_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "emirates_blocks_enquiry_band_parent_id_idx" ON "emirates_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_enquiry_band_path_idx" ON "emirates_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "emirates_blocks_contact_cards_cards_order_idx" ON "emirates_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_contact_cards_cards_parent_id_idx" ON "emirates_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_contact_cards_order_idx" ON "emirates_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "emirates_blocks_contact_cards_parent_id_idx" ON "emirates_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_contact_cards_path_idx" ON "emirates_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "emirates_blocks_rich_text_order_idx" ON "emirates_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "emirates_blocks_rich_text_parent_id_idx" ON "emirates_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_rich_text_path_idx" ON "emirates_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "emirates_blocks_form_order_idx" ON "emirates_blocks_form" USING btree ("_order");
  CREATE INDEX "emirates_blocks_form_parent_id_idx" ON "emirates_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_form_path_idx" ON "emirates_blocks_form" USING btree ("_path");
  CREATE INDEX "emirates_blocks_adventures_order_idx" ON "emirates_blocks_adventures" USING btree ("_order");
  CREATE INDEX "emirates_blocks_adventures_parent_id_idx" ON "emirates_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "emirates_blocks_adventures_path_idx" ON "emirates_blocks_adventures" USING btree ("_path");
  CREATE INDEX "emirates_blocks_adventures_emirate_idx" ON "emirates_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "day_trips_blocks_page_hero_buttons_order_idx" ON "day_trips_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_page_hero_buttons_parent_id_idx" ON "day_trips_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_page_hero_order_idx" ON "day_trips_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_page_hero_parent_id_idx" ON "day_trips_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_page_hero_path_idx" ON "day_trips_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_page_hero_image_idx" ON "day_trips_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "day_trips_blocks_page_hero_video_idx" ON "day_trips_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "day_trips_blocks_plain_hero_order_idx" ON "day_trips_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_plain_hero_parent_id_idx" ON "day_trips_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_plain_hero_path_idx" ON "day_trips_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_link_cards_cards_order_idx" ON "day_trips_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_link_cards_cards_parent_id_idx" ON "day_trips_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_link_cards_order_idx" ON "day_trips_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_link_cards_parent_id_idx" ON "day_trips_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_link_cards_path_idx" ON "day_trips_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_card_grid_manual_cards_order_idx" ON "day_trips_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_card_grid_manual_cards_parent_id_idx" ON "day_trips_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_card_grid_manual_cards_image_idx" ON "day_trips_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "day_trips_blocks_card_grid_order_idx" ON "day_trips_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_card_grid_parent_id_idx" ON "day_trips_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_card_grid_path_idx" ON "day_trips_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_card_grid_emirate_filter_idx" ON "day_trips_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "day_trips_blocks_package_rows_order_idx" ON "day_trips_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_package_rows_parent_id_idx" ON "day_trips_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_package_rows_path_idx" ON "day_trips_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_steps_steps_order_idx" ON "day_trips_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_steps_steps_parent_id_idx" ON "day_trips_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_steps_order_idx" ON "day_trips_blocks_steps" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_steps_parent_id_idx" ON "day_trips_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_steps_path_idx" ON "day_trips_blocks_steps" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_key_facts_facts_order_idx" ON "day_trips_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_key_facts_facts_parent_id_idx" ON "day_trips_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_key_facts_order_idx" ON "day_trips_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_key_facts_parent_id_idx" ON "day_trips_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_key_facts_path_idx" ON "day_trips_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_numbered_cards_cards_order_idx" ON "day_trips_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_numbered_cards_cards_parent_id_idx" ON "day_trips_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_numbered_cards_order_idx" ON "day_trips_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_numbered_cards_parent_id_idx" ON "day_trips_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_numbered_cards_path_idx" ON "day_trips_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_logo_grid_order_idx" ON "day_trips_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_logo_grid_parent_id_idx" ON "day_trips_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_logo_grid_path_idx" ON "day_trips_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_testimonials_grid_order_idx" ON "day_trips_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_testimonials_grid_parent_id_idx" ON "day_trips_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_testimonials_grid_path_idx" ON "day_trips_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_blog_list_order_idx" ON "day_trips_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_blog_list_parent_id_idx" ON "day_trips_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_blog_list_path_idx" ON "day_trips_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_faq_groups_order_idx" ON "day_trips_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_faq_groups_parent_id_idx" ON "day_trips_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_faq_groups_path_idx" ON "day_trips_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_enquiry_band_order_idx" ON "day_trips_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_enquiry_band_parent_id_idx" ON "day_trips_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_enquiry_band_path_idx" ON "day_trips_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_contact_cards_cards_order_idx" ON "day_trips_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_contact_cards_cards_parent_id_idx" ON "day_trips_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_contact_cards_order_idx" ON "day_trips_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_contact_cards_parent_id_idx" ON "day_trips_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_contact_cards_path_idx" ON "day_trips_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_rich_text_order_idx" ON "day_trips_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_rich_text_parent_id_idx" ON "day_trips_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_rich_text_path_idx" ON "day_trips_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_form_order_idx" ON "day_trips_blocks_form" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_form_parent_id_idx" ON "day_trips_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_form_path_idx" ON "day_trips_blocks_form" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_adventures_order_idx" ON "day_trips_blocks_adventures" USING btree ("_order");
  CREATE INDEX "day_trips_blocks_adventures_parent_id_idx" ON "day_trips_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "day_trips_blocks_adventures_path_idx" ON "day_trips_blocks_adventures" USING btree ("_path");
  CREATE INDEX "day_trips_blocks_adventures_emirate_idx" ON "day_trips_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "packages_blocks_page_hero_buttons_order_idx" ON "packages_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "packages_blocks_page_hero_buttons_parent_id_idx" ON "packages_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_page_hero_order_idx" ON "packages_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "packages_blocks_page_hero_parent_id_idx" ON "packages_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_page_hero_path_idx" ON "packages_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "packages_blocks_page_hero_image_idx" ON "packages_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "packages_blocks_page_hero_video_idx" ON "packages_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "packages_blocks_plain_hero_order_idx" ON "packages_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "packages_blocks_plain_hero_parent_id_idx" ON "packages_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_plain_hero_path_idx" ON "packages_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "packages_blocks_link_cards_cards_order_idx" ON "packages_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_link_cards_cards_parent_id_idx" ON "packages_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_link_cards_order_idx" ON "packages_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_link_cards_parent_id_idx" ON "packages_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_link_cards_path_idx" ON "packages_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "packages_blocks_card_grid_manual_cards_order_idx" ON "packages_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_card_grid_manual_cards_parent_id_idx" ON "packages_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_card_grid_manual_cards_image_idx" ON "packages_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "packages_blocks_card_grid_order_idx" ON "packages_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "packages_blocks_card_grid_parent_id_idx" ON "packages_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_card_grid_path_idx" ON "packages_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "packages_blocks_card_grid_emirate_filter_idx" ON "packages_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "packages_blocks_package_rows_order_idx" ON "packages_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "packages_blocks_package_rows_parent_id_idx" ON "packages_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_package_rows_path_idx" ON "packages_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "packages_blocks_steps_steps_order_idx" ON "packages_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "packages_blocks_steps_steps_parent_id_idx" ON "packages_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_steps_order_idx" ON "packages_blocks_steps" USING btree ("_order");
  CREATE INDEX "packages_blocks_steps_parent_id_idx" ON "packages_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_steps_path_idx" ON "packages_blocks_steps" USING btree ("_path");
  CREATE INDEX "packages_blocks_key_facts_facts_order_idx" ON "packages_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "packages_blocks_key_facts_facts_parent_id_idx" ON "packages_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_key_facts_order_idx" ON "packages_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "packages_blocks_key_facts_parent_id_idx" ON "packages_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_key_facts_path_idx" ON "packages_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "packages_blocks_numbered_cards_cards_order_idx" ON "packages_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_numbered_cards_cards_parent_id_idx" ON "packages_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_numbered_cards_order_idx" ON "packages_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_numbered_cards_parent_id_idx" ON "packages_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_numbered_cards_path_idx" ON "packages_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "packages_blocks_logo_grid_order_idx" ON "packages_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "packages_blocks_logo_grid_parent_id_idx" ON "packages_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_logo_grid_path_idx" ON "packages_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "packages_blocks_testimonials_grid_order_idx" ON "packages_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "packages_blocks_testimonials_grid_parent_id_idx" ON "packages_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_testimonials_grid_path_idx" ON "packages_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "packages_blocks_blog_list_order_idx" ON "packages_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "packages_blocks_blog_list_parent_id_idx" ON "packages_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_blog_list_path_idx" ON "packages_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "packages_blocks_faq_groups_order_idx" ON "packages_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "packages_blocks_faq_groups_parent_id_idx" ON "packages_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_faq_groups_path_idx" ON "packages_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "packages_blocks_enquiry_band_order_idx" ON "packages_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "packages_blocks_enquiry_band_parent_id_idx" ON "packages_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_enquiry_band_path_idx" ON "packages_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "packages_blocks_contact_cards_cards_order_idx" ON "packages_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_contact_cards_cards_parent_id_idx" ON "packages_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_contact_cards_order_idx" ON "packages_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "packages_blocks_contact_cards_parent_id_idx" ON "packages_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_contact_cards_path_idx" ON "packages_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "packages_blocks_rich_text_order_idx" ON "packages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "packages_blocks_rich_text_parent_id_idx" ON "packages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_rich_text_path_idx" ON "packages_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "packages_blocks_form_order_idx" ON "packages_blocks_form" USING btree ("_order");
  CREATE INDEX "packages_blocks_form_parent_id_idx" ON "packages_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_form_path_idx" ON "packages_blocks_form" USING btree ("_path");
  CREATE INDEX "packages_blocks_adventures_order_idx" ON "packages_blocks_adventures" USING btree ("_order");
  CREATE INDEX "packages_blocks_adventures_parent_id_idx" ON "packages_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "packages_blocks_adventures_path_idx" ON "packages_blocks_adventures" USING btree ("_path");
  CREATE INDEX "packages_blocks_adventures_emirate_idx" ON "packages_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "holiday_styles_blocks_page_hero_buttons_order_idx" ON "holiday_styles_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_page_hero_buttons_parent_id_idx" ON "holiday_styles_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_page_hero_order_idx" ON "holiday_styles_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_page_hero_parent_id_idx" ON "holiday_styles_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_page_hero_path_idx" ON "holiday_styles_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_page_hero_image_idx" ON "holiday_styles_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "holiday_styles_blocks_page_hero_video_idx" ON "holiday_styles_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "holiday_styles_blocks_plain_hero_order_idx" ON "holiday_styles_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_plain_hero_parent_id_idx" ON "holiday_styles_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_plain_hero_path_idx" ON "holiday_styles_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_link_cards_cards_order_idx" ON "holiday_styles_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_link_cards_cards_parent_id_idx" ON "holiday_styles_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_link_cards_order_idx" ON "holiday_styles_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_link_cards_parent_id_idx" ON "holiday_styles_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_link_cards_path_idx" ON "holiday_styles_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_card_grid_manual_cards_order_idx" ON "holiday_styles_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_card_grid_manual_cards_parent_id_idx" ON "holiday_styles_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_card_grid_manual_cards_image_idx" ON "holiday_styles_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "holiday_styles_blocks_card_grid_order_idx" ON "holiday_styles_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_card_grid_parent_id_idx" ON "holiday_styles_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_card_grid_path_idx" ON "holiday_styles_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_card_grid_emirate_filter_idx" ON "holiday_styles_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "holiday_styles_blocks_package_rows_order_idx" ON "holiday_styles_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_package_rows_parent_id_idx" ON "holiday_styles_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_package_rows_path_idx" ON "holiday_styles_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_steps_steps_order_idx" ON "holiday_styles_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_steps_steps_parent_id_idx" ON "holiday_styles_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_steps_order_idx" ON "holiday_styles_blocks_steps" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_steps_parent_id_idx" ON "holiday_styles_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_steps_path_idx" ON "holiday_styles_blocks_steps" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_key_facts_facts_order_idx" ON "holiday_styles_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_key_facts_facts_parent_id_idx" ON "holiday_styles_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_key_facts_order_idx" ON "holiday_styles_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_key_facts_parent_id_idx" ON "holiday_styles_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_key_facts_path_idx" ON "holiday_styles_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_numbered_cards_cards_order_idx" ON "holiday_styles_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_numbered_cards_cards_parent_id_idx" ON "holiday_styles_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_numbered_cards_order_idx" ON "holiday_styles_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_numbered_cards_parent_id_idx" ON "holiday_styles_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_numbered_cards_path_idx" ON "holiday_styles_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_logo_grid_order_idx" ON "holiday_styles_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_logo_grid_parent_id_idx" ON "holiday_styles_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_logo_grid_path_idx" ON "holiday_styles_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_testimonials_grid_order_idx" ON "holiday_styles_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_testimonials_grid_parent_id_idx" ON "holiday_styles_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_testimonials_grid_path_idx" ON "holiday_styles_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_blog_list_order_idx" ON "holiday_styles_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_blog_list_parent_id_idx" ON "holiday_styles_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_blog_list_path_idx" ON "holiday_styles_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_faq_groups_order_idx" ON "holiday_styles_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_faq_groups_parent_id_idx" ON "holiday_styles_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_faq_groups_path_idx" ON "holiday_styles_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_enquiry_band_order_idx" ON "holiday_styles_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_enquiry_band_parent_id_idx" ON "holiday_styles_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_enquiry_band_path_idx" ON "holiday_styles_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_contact_cards_cards_order_idx" ON "holiday_styles_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_contact_cards_cards_parent_id_idx" ON "holiday_styles_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_contact_cards_order_idx" ON "holiday_styles_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_contact_cards_parent_id_idx" ON "holiday_styles_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_contact_cards_path_idx" ON "holiday_styles_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_rich_text_order_idx" ON "holiday_styles_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_rich_text_parent_id_idx" ON "holiday_styles_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_rich_text_path_idx" ON "holiday_styles_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_form_order_idx" ON "holiday_styles_blocks_form" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_form_parent_id_idx" ON "holiday_styles_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_form_path_idx" ON "holiday_styles_blocks_form" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_adventures_order_idx" ON "holiday_styles_blocks_adventures" USING btree ("_order");
  CREATE INDEX "holiday_styles_blocks_adventures_parent_id_idx" ON "holiday_styles_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "holiday_styles_blocks_adventures_path_idx" ON "holiday_styles_blocks_adventures" USING btree ("_path");
  CREATE INDEX "holiday_styles_blocks_adventures_emirate_idx" ON "holiday_styles_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "b2b_services_blocks_page_hero_buttons_order_idx" ON "b2b_services_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_page_hero_buttons_parent_id_idx" ON "b2b_services_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_page_hero_order_idx" ON "b2b_services_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_page_hero_parent_id_idx" ON "b2b_services_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_page_hero_path_idx" ON "b2b_services_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_page_hero_image_idx" ON "b2b_services_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "b2b_services_blocks_page_hero_video_idx" ON "b2b_services_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "b2b_services_blocks_plain_hero_order_idx" ON "b2b_services_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_plain_hero_parent_id_idx" ON "b2b_services_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_plain_hero_path_idx" ON "b2b_services_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_link_cards_cards_order_idx" ON "b2b_services_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_link_cards_cards_parent_id_idx" ON "b2b_services_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_link_cards_order_idx" ON "b2b_services_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_link_cards_parent_id_idx" ON "b2b_services_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_link_cards_path_idx" ON "b2b_services_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_card_grid_manual_cards_order_idx" ON "b2b_services_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_card_grid_manual_cards_parent_id_idx" ON "b2b_services_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_card_grid_manual_cards_image_idx" ON "b2b_services_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "b2b_services_blocks_card_grid_order_idx" ON "b2b_services_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_card_grid_parent_id_idx" ON "b2b_services_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_card_grid_path_idx" ON "b2b_services_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_card_grid_emirate_filter_idx" ON "b2b_services_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "b2b_services_blocks_package_rows_order_idx" ON "b2b_services_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_package_rows_parent_id_idx" ON "b2b_services_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_package_rows_path_idx" ON "b2b_services_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_steps_steps_order_idx" ON "b2b_services_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_steps_steps_parent_id_idx" ON "b2b_services_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_steps_order_idx" ON "b2b_services_blocks_steps" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_steps_parent_id_idx" ON "b2b_services_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_steps_path_idx" ON "b2b_services_blocks_steps" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_key_facts_facts_order_idx" ON "b2b_services_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_key_facts_facts_parent_id_idx" ON "b2b_services_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_key_facts_order_idx" ON "b2b_services_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_key_facts_parent_id_idx" ON "b2b_services_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_key_facts_path_idx" ON "b2b_services_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_numbered_cards_cards_order_idx" ON "b2b_services_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_numbered_cards_cards_parent_id_idx" ON "b2b_services_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_numbered_cards_order_idx" ON "b2b_services_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_numbered_cards_parent_id_idx" ON "b2b_services_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_numbered_cards_path_idx" ON "b2b_services_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_logo_grid_order_idx" ON "b2b_services_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_logo_grid_parent_id_idx" ON "b2b_services_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_logo_grid_path_idx" ON "b2b_services_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_testimonials_grid_order_idx" ON "b2b_services_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_testimonials_grid_parent_id_idx" ON "b2b_services_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_testimonials_grid_path_idx" ON "b2b_services_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_blog_list_order_idx" ON "b2b_services_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_blog_list_parent_id_idx" ON "b2b_services_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_blog_list_path_idx" ON "b2b_services_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_faq_groups_order_idx" ON "b2b_services_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_faq_groups_parent_id_idx" ON "b2b_services_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_faq_groups_path_idx" ON "b2b_services_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_enquiry_band_order_idx" ON "b2b_services_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_enquiry_band_parent_id_idx" ON "b2b_services_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_enquiry_band_path_idx" ON "b2b_services_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_contact_cards_cards_order_idx" ON "b2b_services_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_contact_cards_cards_parent_id_idx" ON "b2b_services_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_contact_cards_order_idx" ON "b2b_services_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_contact_cards_parent_id_idx" ON "b2b_services_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_contact_cards_path_idx" ON "b2b_services_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_rich_text_order_idx" ON "b2b_services_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_rich_text_parent_id_idx" ON "b2b_services_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_rich_text_path_idx" ON "b2b_services_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_form_order_idx" ON "b2b_services_blocks_form" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_form_parent_id_idx" ON "b2b_services_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_form_path_idx" ON "b2b_services_blocks_form" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_adventures_order_idx" ON "b2b_services_blocks_adventures" USING btree ("_order");
  CREATE INDEX "b2b_services_blocks_adventures_parent_id_idx" ON "b2b_services_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "b2b_services_blocks_adventures_path_idx" ON "b2b_services_blocks_adventures" USING btree ("_path");
  CREATE INDEX "b2b_services_blocks_adventures_emirate_idx" ON "b2b_services_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "b2b_services_rels_order_idx" ON "b2b_services_rels" USING btree ("order");
  CREATE INDEX "b2b_services_rels_parent_idx" ON "b2b_services_rels" USING btree ("parent_id");
  CREATE INDEX "b2b_services_rels_path_idx" ON "b2b_services_rels" USING btree ("path");
  CREATE INDEX "b2b_services_rels_pages_id_idx" ON "b2b_services_rels" USING btree ("pages_id");
  CREATE INDEX "b2b_services_rels_emirates_id_idx" ON "b2b_services_rels" USING btree ("emirates_id");
  CREATE INDEX "b2b_services_rels_day_trips_id_idx" ON "b2b_services_rels" USING btree ("day_trips_id");
  CREATE INDEX "b2b_services_rels_packages_id_idx" ON "b2b_services_rels" USING btree ("packages_id");
  CREATE INDEX "b2b_services_rels_holiday_styles_id_idx" ON "b2b_services_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "b2b_services_rels_b2b_services_id_idx" ON "b2b_services_rels" USING btree ("b2b_services_id");
  CREATE INDEX "b2b_services_rels_guides_id_idx" ON "b2b_services_rels" USING btree ("guides_id");
  CREATE INDEX "b2b_services_rels_blog_posts_id_idx" ON "b2b_services_rels" USING btree ("blog_posts_id");
  CREATE INDEX "b2b_services_rels_partners_id_idx" ON "b2b_services_rels" USING btree ("partners_id");
  CREATE INDEX "b2b_services_rels_testimonials_id_idx" ON "b2b_services_rels" USING btree ("testimonials_id");
  CREATE INDEX "b2b_services_rels_faqs_id_idx" ON "b2b_services_rels" USING btree ("faqs_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_emirates_id_idx" ON "header_rels" USING btree ("emirates_id");
  CREATE INDEX "header_rels_day_trips_id_idx" ON "header_rels" USING btree ("day_trips_id");
  CREATE INDEX "header_rels_packages_id_idx" ON "header_rels" USING btree ("packages_id");
  CREATE INDEX "header_rels_holiday_styles_id_idx" ON "header_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "header_rels_b2b_services_id_idx" ON "header_rels" USING btree ("b2b_services_id");
  CREATE INDEX "header_rels_guides_id_idx" ON "header_rels" USING btree ("guides_id");
  CREATE INDEX "header_rels_blog_posts_id_idx" ON "header_rels" USING btree ("blog_posts_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_emirates_id_idx" ON "footer_rels" USING btree ("emirates_id");
  CREATE INDEX "footer_rels_day_trips_id_idx" ON "footer_rels" USING btree ("day_trips_id");
  CREATE INDEX "footer_rels_packages_id_idx" ON "footer_rels" USING btree ("packages_id");
  CREATE INDEX "footer_rels_holiday_styles_id_idx" ON "footer_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "footer_rels_b2b_services_id_idx" ON "footer_rels" USING btree ("b2b_services_id");
  CREATE INDEX "footer_rels_guides_id_idx" ON "footer_rels" USING btree ("guides_id");
  CREATE INDEX "footer_rels_blog_posts_id_idx" ON "footer_rels" USING btree ("blog_posts_id");
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "emirates_rels" ADD CONSTRAINT "emirates_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "day_trips_rels" ADD CONSTRAINT "day_trips_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "packages_rels" ADD CONSTRAINT "packages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "holiday_styles_rels" ADD CONSTRAINT "holiday_styles_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "emirates_rels_pages_id_idx" ON "emirates_rels" USING btree ("pages_id");
  CREATE INDEX "emirates_rels_emirates_id_idx" ON "emirates_rels" USING btree ("emirates_id");
  CREATE INDEX "emirates_rels_day_trips_id_idx" ON "emirates_rels" USING btree ("day_trips_id");
  CREATE INDEX "emirates_rels_packages_id_idx" ON "emirates_rels" USING btree ("packages_id");
  CREATE INDEX "emirates_rels_holiday_styles_id_idx" ON "emirates_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "emirates_rels_b2b_services_id_idx" ON "emirates_rels" USING btree ("b2b_services_id");
  CREATE INDEX "emirates_rels_guides_id_idx" ON "emirates_rels" USING btree ("guides_id");
  CREATE INDEX "emirates_rels_blog_posts_id_idx" ON "emirates_rels" USING btree ("blog_posts_id");
  CREATE INDEX "emirates_rels_partners_id_idx" ON "emirates_rels" USING btree ("partners_id");
  CREATE INDEX "emirates_rels_testimonials_id_idx" ON "emirates_rels" USING btree ("testimonials_id");
  CREATE INDEX "day_trips_rels_pages_id_idx" ON "day_trips_rels" USING btree ("pages_id");
  CREATE INDEX "day_trips_rels_emirates_id_idx" ON "day_trips_rels" USING btree ("emirates_id");
  CREATE INDEX "day_trips_rels_day_trips_id_idx" ON "day_trips_rels" USING btree ("day_trips_id");
  CREATE INDEX "day_trips_rels_packages_id_idx" ON "day_trips_rels" USING btree ("packages_id");
  CREATE INDEX "day_trips_rels_holiday_styles_id_idx" ON "day_trips_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "day_trips_rels_b2b_services_id_idx" ON "day_trips_rels" USING btree ("b2b_services_id");
  CREATE INDEX "day_trips_rels_guides_id_idx" ON "day_trips_rels" USING btree ("guides_id");
  CREATE INDEX "day_trips_rels_blog_posts_id_idx" ON "day_trips_rels" USING btree ("blog_posts_id");
  CREATE INDEX "day_trips_rels_partners_id_idx" ON "day_trips_rels" USING btree ("partners_id");
  CREATE INDEX "day_trips_rels_testimonials_id_idx" ON "day_trips_rels" USING btree ("testimonials_id");
  CREATE INDEX "packages_rels_pages_id_idx" ON "packages_rels" USING btree ("pages_id");
  CREATE INDEX "packages_rels_day_trips_id_idx" ON "packages_rels" USING btree ("day_trips_id");
  CREATE INDEX "packages_rels_packages_id_idx" ON "packages_rels" USING btree ("packages_id");
  CREATE INDEX "packages_rels_holiday_styles_id_idx" ON "packages_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "packages_rels_b2b_services_id_idx" ON "packages_rels" USING btree ("b2b_services_id");
  CREATE INDEX "packages_rels_guides_id_idx" ON "packages_rels" USING btree ("guides_id");
  CREATE INDEX "packages_rels_blog_posts_id_idx" ON "packages_rels" USING btree ("blog_posts_id");
  CREATE INDEX "packages_rels_partners_id_idx" ON "packages_rels" USING btree ("partners_id");
  CREATE INDEX "packages_rels_testimonials_id_idx" ON "packages_rels" USING btree ("testimonials_id");
  CREATE INDEX "holiday_styles_rels_pages_id_idx" ON "holiday_styles_rels" USING btree ("pages_id");
  CREATE INDEX "holiday_styles_rels_emirates_id_idx" ON "holiday_styles_rels" USING btree ("emirates_id");
  CREATE INDEX "holiday_styles_rels_day_trips_id_idx" ON "holiday_styles_rels" USING btree ("day_trips_id");
  CREATE INDEX "holiday_styles_rels_packages_id_idx" ON "holiday_styles_rels" USING btree ("packages_id");
  CREATE INDEX "holiday_styles_rels_holiday_styles_id_idx" ON "holiday_styles_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "holiday_styles_rels_b2b_services_id_idx" ON "holiday_styles_rels" USING btree ("b2b_services_id");
  CREATE INDEX "holiday_styles_rels_guides_id_idx" ON "holiday_styles_rels" USING btree ("guides_id");
  CREATE INDEX "holiday_styles_rels_blog_posts_id_idx" ON "holiday_styles_rels" USING btree ("blog_posts_id");
  CREATE INDEX "holiday_styles_rels_partners_id_idx" ON "holiday_styles_rels" USING btree ("partners_id");
  CREATE INDEX "holiday_styles_rels_testimonials_id_idx" ON "holiday_styles_rels" USING btree ("testimonials_id");
  CREATE INDEX "holiday_styles_rels_faqs_id_idx" ON "holiday_styles_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero_slider_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_plan_bar_date_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_plan_bar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_things_to_do_moods" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_things_to_do" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_packages_stack" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_adventures_rail" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_holiday_styles_filter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_film_chapters_chapters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_film_chapters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_emirates_rail" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_spin_compass" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_season_campaign_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_season_campaign" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_b2b_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_partners_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_moments_wall_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_moments_wall" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_guides_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ed_txt_img_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ed_txt_img" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_breadcrumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "emirates_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "day_trips_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "packages_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "holiday_styles_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "b2b_services_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_slider_slides" CASCADE;
  DROP TABLE "pages_blocks_hero_slider" CASCADE;
  DROP TABLE "pages_blocks_plan_bar_date_options" CASCADE;
  DROP TABLE "pages_blocks_plan_bar" CASCADE;
  DROP TABLE "pages_blocks_things_to_do_moods_items" CASCADE;
  DROP TABLE "pages_blocks_things_to_do_moods" CASCADE;
  DROP TABLE "pages_blocks_things_to_do" CASCADE;
  DROP TABLE "pages_blocks_packages_stack" CASCADE;
  DROP TABLE "pages_blocks_adventures_rail" CASCADE;
  DROP TABLE "pages_blocks_holiday_styles_filter" CASCADE;
  DROP TABLE "pages_blocks_film_chapters_chapters" CASCADE;
  DROP TABLE "pages_blocks_film_chapters" CASCADE;
  DROP TABLE "pages_blocks_statement" CASCADE;
  DROP TABLE "pages_blocks_emirates_rail" CASCADE;
  DROP TABLE "pages_blocks_spin_compass" CASCADE;
  DROP TABLE "pages_blocks_season_campaign_quick_links" CASCADE;
  DROP TABLE "pages_blocks_season_campaign" CASCADE;
  DROP TABLE "pages_blocks_b2b_accordion" CASCADE;
  DROP TABLE "pages_blocks_partners_strip" CASCADE;
  DROP TABLE "pages_blocks_moments_wall_photos" CASCADE;
  DROP TABLE "pages_blocks_moments_wall" CASCADE;
  DROP TABLE "pages_blocks_guides_grid" CASCADE;
  DROP TABLE "pages_blocks_contact_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_contact_rows" CASCADE;
  DROP TABLE "pages_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "pages_blocks_page_hero" CASCADE;
  DROP TABLE "pages_blocks_plain_hero" CASCADE;
  DROP TABLE "pages_blocks_link_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_link_cards" CASCADE;
  DROP TABLE "pages_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "pages_blocks_card_grid" CASCADE;
  DROP TABLE "pages_blocks_package_rows" CASCADE;
  DROP TABLE "ed_txt_img_list" CASCADE;
  DROP TABLE "ed_txt_img" CASCADE;
  DROP TABLE "pages_blocks_steps_steps" CASCADE;
  DROP TABLE "pages_blocks_steps" CASCADE;
  DROP TABLE "pages_blocks_key_facts_facts" CASCADE;
  DROP TABLE "pages_blocks_key_facts" CASCADE;
  DROP TABLE "pages_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_numbered_cards" CASCADE;
  DROP TABLE "pages_blocks_logo_grid" CASCADE;
  DROP TABLE "pages_blocks_testimonials_grid" CASCADE;
  DROP TABLE "pages_blocks_blog_list" CASCADE;
  DROP TABLE "pages_blocks_faq_groups" CASCADE;
  DROP TABLE "pages_blocks_enquiry_band" CASCADE;
  DROP TABLE "pages_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_contact_cards" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_form" CASCADE;
  DROP TABLE "pages_blocks_adventures" CASCADE;
  DROP TABLE "pages_breadcrumbs" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "emirates_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "emirates_blocks_page_hero" CASCADE;
  DROP TABLE "emirates_blocks_plain_hero" CASCADE;
  DROP TABLE "emirates_blocks_link_cards_cards" CASCADE;
  DROP TABLE "emirates_blocks_link_cards" CASCADE;
  DROP TABLE "emirates_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "emirates_blocks_card_grid" CASCADE;
  DROP TABLE "emirates_blocks_package_rows" CASCADE;
  DROP TABLE "emirates_blocks_steps_steps" CASCADE;
  DROP TABLE "emirates_blocks_steps" CASCADE;
  DROP TABLE "emirates_blocks_key_facts_facts" CASCADE;
  DROP TABLE "emirates_blocks_key_facts" CASCADE;
  DROP TABLE "emirates_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "emirates_blocks_numbered_cards" CASCADE;
  DROP TABLE "emirates_blocks_logo_grid" CASCADE;
  DROP TABLE "emirates_blocks_testimonials_grid" CASCADE;
  DROP TABLE "emirates_blocks_blog_list" CASCADE;
  DROP TABLE "emirates_blocks_faq_groups" CASCADE;
  DROP TABLE "emirates_blocks_enquiry_band" CASCADE;
  DROP TABLE "emirates_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "emirates_blocks_contact_cards" CASCADE;
  DROP TABLE "emirates_blocks_rich_text" CASCADE;
  DROP TABLE "emirates_blocks_form" CASCADE;
  DROP TABLE "emirates_blocks_adventures" CASCADE;
  DROP TABLE "day_trips_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "day_trips_blocks_page_hero" CASCADE;
  DROP TABLE "day_trips_blocks_plain_hero" CASCADE;
  DROP TABLE "day_trips_blocks_link_cards_cards" CASCADE;
  DROP TABLE "day_trips_blocks_link_cards" CASCADE;
  DROP TABLE "day_trips_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "day_trips_blocks_card_grid" CASCADE;
  DROP TABLE "day_trips_blocks_package_rows" CASCADE;
  DROP TABLE "day_trips_blocks_steps_steps" CASCADE;
  DROP TABLE "day_trips_blocks_steps" CASCADE;
  DROP TABLE "day_trips_blocks_key_facts_facts" CASCADE;
  DROP TABLE "day_trips_blocks_key_facts" CASCADE;
  DROP TABLE "day_trips_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "day_trips_blocks_numbered_cards" CASCADE;
  DROP TABLE "day_trips_blocks_logo_grid" CASCADE;
  DROP TABLE "day_trips_blocks_testimonials_grid" CASCADE;
  DROP TABLE "day_trips_blocks_blog_list" CASCADE;
  DROP TABLE "day_trips_blocks_faq_groups" CASCADE;
  DROP TABLE "day_trips_blocks_enquiry_band" CASCADE;
  DROP TABLE "day_trips_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "day_trips_blocks_contact_cards" CASCADE;
  DROP TABLE "day_trips_blocks_rich_text" CASCADE;
  DROP TABLE "day_trips_blocks_form" CASCADE;
  DROP TABLE "day_trips_blocks_adventures" CASCADE;
  DROP TABLE "packages_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "packages_blocks_page_hero" CASCADE;
  DROP TABLE "packages_blocks_plain_hero" CASCADE;
  DROP TABLE "packages_blocks_link_cards_cards" CASCADE;
  DROP TABLE "packages_blocks_link_cards" CASCADE;
  DROP TABLE "packages_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "packages_blocks_card_grid" CASCADE;
  DROP TABLE "packages_blocks_package_rows" CASCADE;
  DROP TABLE "packages_blocks_steps_steps" CASCADE;
  DROP TABLE "packages_blocks_steps" CASCADE;
  DROP TABLE "packages_blocks_key_facts_facts" CASCADE;
  DROP TABLE "packages_blocks_key_facts" CASCADE;
  DROP TABLE "packages_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "packages_blocks_numbered_cards" CASCADE;
  DROP TABLE "packages_blocks_logo_grid" CASCADE;
  DROP TABLE "packages_blocks_testimonials_grid" CASCADE;
  DROP TABLE "packages_blocks_blog_list" CASCADE;
  DROP TABLE "packages_blocks_faq_groups" CASCADE;
  DROP TABLE "packages_blocks_enquiry_band" CASCADE;
  DROP TABLE "packages_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "packages_blocks_contact_cards" CASCADE;
  DROP TABLE "packages_blocks_rich_text" CASCADE;
  DROP TABLE "packages_blocks_form" CASCADE;
  DROP TABLE "packages_blocks_adventures" CASCADE;
  DROP TABLE "holiday_styles_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "holiday_styles_blocks_page_hero" CASCADE;
  DROP TABLE "holiday_styles_blocks_plain_hero" CASCADE;
  DROP TABLE "holiday_styles_blocks_link_cards_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_link_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_card_grid" CASCADE;
  DROP TABLE "holiday_styles_blocks_package_rows" CASCADE;
  DROP TABLE "holiday_styles_blocks_steps_steps" CASCADE;
  DROP TABLE "holiday_styles_blocks_steps" CASCADE;
  DROP TABLE "holiday_styles_blocks_key_facts_facts" CASCADE;
  DROP TABLE "holiday_styles_blocks_key_facts" CASCADE;
  DROP TABLE "holiday_styles_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_numbered_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_logo_grid" CASCADE;
  DROP TABLE "holiday_styles_blocks_testimonials_grid" CASCADE;
  DROP TABLE "holiday_styles_blocks_blog_list" CASCADE;
  DROP TABLE "holiday_styles_blocks_faq_groups" CASCADE;
  DROP TABLE "holiday_styles_blocks_enquiry_band" CASCADE;
  DROP TABLE "holiday_styles_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_contact_cards" CASCADE;
  DROP TABLE "holiday_styles_blocks_rich_text" CASCADE;
  DROP TABLE "holiday_styles_blocks_form" CASCADE;
  DROP TABLE "holiday_styles_blocks_adventures" CASCADE;
  DROP TABLE "b2b_services_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "b2b_services_blocks_page_hero" CASCADE;
  DROP TABLE "b2b_services_blocks_plain_hero" CASCADE;
  DROP TABLE "b2b_services_blocks_link_cards_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_link_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_card_grid" CASCADE;
  DROP TABLE "b2b_services_blocks_package_rows" CASCADE;
  DROP TABLE "b2b_services_blocks_steps_steps" CASCADE;
  DROP TABLE "b2b_services_blocks_steps" CASCADE;
  DROP TABLE "b2b_services_blocks_key_facts_facts" CASCADE;
  DROP TABLE "b2b_services_blocks_key_facts" CASCADE;
  DROP TABLE "b2b_services_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_numbered_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_logo_grid" CASCADE;
  DROP TABLE "b2b_services_blocks_testimonials_grid" CASCADE;
  DROP TABLE "b2b_services_blocks_blog_list" CASCADE;
  DROP TABLE "b2b_services_blocks_faq_groups" CASCADE;
  DROP TABLE "b2b_services_blocks_enquiry_band" CASCADE;
  DROP TABLE "b2b_services_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_contact_cards" CASCADE;
  DROP TABLE "b2b_services_blocks_rich_text" CASCADE;
  DROP TABLE "b2b_services_blocks_form" CASCADE;
  DROP TABLE "b2b_services_blocks_adventures" CASCADE;
  DROP TABLE "b2b_services_rels" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_pages_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_emirates_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_day_trips_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_packages_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_holiday_styles_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_b2b_services_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_guides_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_blog_posts_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_partners_fk";
  
  ALTER TABLE "emirates_rels" DROP CONSTRAINT "emirates_rels_testimonials_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_pages_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_emirates_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_day_trips_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_packages_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_holiday_styles_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_b2b_services_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_guides_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_blog_posts_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_partners_fk";
  
  ALTER TABLE "day_trips_rels" DROP CONSTRAINT "day_trips_rels_testimonials_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_pages_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_day_trips_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_packages_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_holiday_styles_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_b2b_services_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_guides_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_blog_posts_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_partners_fk";
  
  ALTER TABLE "packages_rels" DROP CONSTRAINT "packages_rels_testimonials_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_pages_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_emirates_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_day_trips_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_packages_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_holiday_styles_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_b2b_services_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_guides_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_blog_posts_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_partners_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_testimonials_fk";
  
  ALTER TABLE "holiday_styles_rels" DROP CONSTRAINT "holiday_styles_rels_faqs_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pages_fk";
  
  DROP INDEX "emirates_rels_pages_id_idx";
  DROP INDEX "emirates_rels_emirates_id_idx";
  DROP INDEX "emirates_rels_day_trips_id_idx";
  DROP INDEX "emirates_rels_packages_id_idx";
  DROP INDEX "emirates_rels_holiday_styles_id_idx";
  DROP INDEX "emirates_rels_b2b_services_id_idx";
  DROP INDEX "emirates_rels_guides_id_idx";
  DROP INDEX "emirates_rels_blog_posts_id_idx";
  DROP INDEX "emirates_rels_partners_id_idx";
  DROP INDEX "emirates_rels_testimonials_id_idx";
  DROP INDEX "day_trips_rels_pages_id_idx";
  DROP INDEX "day_trips_rels_emirates_id_idx";
  DROP INDEX "day_trips_rels_day_trips_id_idx";
  DROP INDEX "day_trips_rels_packages_id_idx";
  DROP INDEX "day_trips_rels_holiday_styles_id_idx";
  DROP INDEX "day_trips_rels_b2b_services_id_idx";
  DROP INDEX "day_trips_rels_guides_id_idx";
  DROP INDEX "day_trips_rels_blog_posts_id_idx";
  DROP INDEX "day_trips_rels_partners_id_idx";
  DROP INDEX "day_trips_rels_testimonials_id_idx";
  DROP INDEX "packages_rels_pages_id_idx";
  DROP INDEX "packages_rels_day_trips_id_idx";
  DROP INDEX "packages_rels_packages_id_idx";
  DROP INDEX "packages_rels_holiday_styles_id_idx";
  DROP INDEX "packages_rels_b2b_services_id_idx";
  DROP INDEX "packages_rels_guides_id_idx";
  DROP INDEX "packages_rels_blog_posts_id_idx";
  DROP INDEX "packages_rels_partners_id_idx";
  DROP INDEX "packages_rels_testimonials_id_idx";
  DROP INDEX "holiday_styles_rels_pages_id_idx";
  DROP INDEX "holiday_styles_rels_emirates_id_idx";
  DROP INDEX "holiday_styles_rels_day_trips_id_idx";
  DROP INDEX "holiday_styles_rels_packages_id_idx";
  DROP INDEX "holiday_styles_rels_holiday_styles_id_idx";
  DROP INDEX "holiday_styles_rels_b2b_services_id_idx";
  DROP INDEX "holiday_styles_rels_guides_id_idx";
  DROP INDEX "holiday_styles_rels_blog_posts_id_idx";
  DROP INDEX "holiday_styles_rels_partners_id_idx";
  DROP INDEX "holiday_styles_rels_testimonials_id_idx";
  DROP INDEX "holiday_styles_rels_faqs_id_idx";
  DROP INDEX "payload_locked_documents_rels_pages_id_idx";
  ALTER TABLE "emirates_rels" DROP COLUMN "pages_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "emirates_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "day_trips_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "packages_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "holiday_styles_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "b2b_services_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "guides_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "blog_posts_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "partners_id";
  ALTER TABLE "emirates_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "pages_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "emirates_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "day_trips_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "packages_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "holiday_styles_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "b2b_services_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "guides_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "blog_posts_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "partners_id";
  ALTER TABLE "day_trips_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "packages_rels" DROP COLUMN "pages_id";
  ALTER TABLE "packages_rels" DROP COLUMN "day_trips_id";
  ALTER TABLE "packages_rels" DROP COLUMN "packages_id";
  ALTER TABLE "packages_rels" DROP COLUMN "holiday_styles_id";
  ALTER TABLE "packages_rels" DROP COLUMN "b2b_services_id";
  ALTER TABLE "packages_rels" DROP COLUMN "guides_id";
  ALTER TABLE "packages_rels" DROP COLUMN "blog_posts_id";
  ALTER TABLE "packages_rels" DROP COLUMN "partners_id";
  ALTER TABLE "packages_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "pages_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "emirates_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "day_trips_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "packages_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "holiday_styles_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "b2b_services_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "guides_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "blog_posts_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "partners_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "holiday_styles_rels" DROP COLUMN "faqs_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pages_id";
  DROP TYPE "public"."enum_pages_blocks_things_to_do_moods_icon_key";
  DROP TYPE "public"."blk_thm";
  DROP TYPE "public"."enum_pages_blocks_adventures_rail_source";
  DROP TYPE "public"."enum_pages_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."btn_var";
  DROP TYPE "public"."enum_pages_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_pages_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."cg_src";
  DROP TYPE "public"."cg_sty";
  DROP TYPE "public"."enum_ed_txt_img_button_link_type";
  DROP TYPE "public"."enum_pages_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_pages_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."cc_col";
  DROP TYPE "public"."enum_pages_blocks_form_form_type";
  DROP TYPE "public"."enum_pages_market";
  DROP TYPE "public"."enum_emirates_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum_emirates_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_emirates_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum_emirates_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_emirates_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum_emirates_blocks_form_form_type";
  DROP TYPE "public"."enum_day_trips_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum_day_trips_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_day_trips_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum_day_trips_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_day_trips_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum_day_trips_blocks_form_form_type";
  DROP TYPE "public"."enum_packages_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum_packages_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_packages_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum_packages_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_packages_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum_packages_blocks_form_form_type";
  DROP TYPE "public"."enum_holiday_styles_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum_holiday_styles_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_holiday_styles_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum_holiday_styles_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_holiday_styles_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum_holiday_styles_blocks_form_form_type";
  DROP TYPE "public"."enum_b2b_services_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum_b2b_services_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum_b2b_services_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum_b2b_services_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum_b2b_services_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum_b2b_services_blocks_form_form_type";`)
}
