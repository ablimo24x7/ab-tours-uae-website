import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_things_to_do_moods_icon_key" AS ENUM('thrill', 'culture', 'relax', 'family', 'city');
  CREATE TYPE "public"."enum__pages_v_blocks_adventures_rail_source" AS ENUM('all', 'emirate', 'selected');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__ed_txt_img_v_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__pages_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_emirates_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__emirates_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__emirates_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__emirates_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__emirates_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__emirates_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__emirates_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__emirates_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__emirates_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_day_trips_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__day_trips_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__day_trips_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__day_trips_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__day_trips_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__day_trips_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__day_trips_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__day_trips_v_version_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum__day_trips_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__day_trips_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_packages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__packages_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__packages_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__packages_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__packages_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__packages_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__packages_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__packages_v_version_style" AS ENUM('Culture', 'Family', 'Desert', 'Adventure');
  CREATE TYPE "public"."enum__packages_v_version_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum__packages_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__packages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_tickets_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__tickets_v_version_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum__tickets_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__tickets_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_holiday_styles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__holiday_styles_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__holiday_styles_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__holiday_styles_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__holiday_styles_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__holiday_styles_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__holiday_styles_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__holiday_styles_v_version_variant" AS ENUM('standard', 'bespoke');
  CREATE TYPE "public"."enum__holiday_styles_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__holiday_styles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_destinations_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__destinations_v_version_price_price_type" AS ENUM('from', 'onRequest');
  CREATE TYPE "public"."enum__destinations_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__destinations_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_b2b_services_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__b2b_services_v_blocks_page_hero_buttons_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__b2b_services_v_blocks_link_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__b2b_services_v_blocks_card_grid_manual_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__b2b_services_v_blocks_logo_grid_button_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__b2b_services_v_blocks_contact_cards_cards_link_type" AS ENUM('internal', 'external');
  CREATE TYPE "public"."enum__b2b_services_v_blocks_form_form_type" AS ENUM('quote', 'consultation', 'partner');
  CREATE TYPE "public"."enum__b2b_services_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__b2b_services_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_adventures_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__adventures_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__adventures_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_partners_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__partners_v_version_group" AS ENUM('Hotels & resorts', 'Attractions', 'Airlines & cruise lines');
  CREATE TYPE "public"."enum__partners_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__partners_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_testimonials_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__testimonials_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_guides_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__guides_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__guides_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_blog_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__blog_posts_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__blog_posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_faqs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__faqs_v_version_group" AS ENUM('UAE experiences', 'International holidays', 'B2B & corporate');
  CREATE TYPE "public"."enum__faqs_v_version_market" AS ENUM('UAE');
  CREATE TYPE "public"."enum__faqs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TABLE "_pages_v_blocks_hero_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"location_label" varchar,
  	"headline" varchar,
  	"video_id" integer,
  	"fallback_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"film_button_label" varchar DEFAULT 'Watch the film',
  	"film_anchor_id" varchar DEFAULT 'cine',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_plan_bar_date_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_plan_bar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"explore_label" varchar DEFAULT 'Explore',
  	"dates_label" varchar DEFAULT 'Travel dates',
  	"submit_label" varchar DEFAULT 'Start planning',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_things_to_do_moods_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"emirate_id" integer,
  	"image_id" integer,
  	"link" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_things_to_do_moods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"icon_key" "enum__pages_v_blocks_things_to_do_moods_icon_key" DEFAULT 'thrill',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_things_to_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Day trips & tickets',
  	"heading" varchar DEFAULT 'Top things to do',
  	"intro" varchar DEFAULT 'What’s your travel mood? Pick one — every idea is arranged by our UAE team.',
  	"link_label" varchar DEFAULT 'View all day trips',
  	"link_href" varchar DEFAULT '/uae-experiences/day-trips',
  	"all_label" varchar DEFAULT 'All day trips',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_packages_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Multi-City Packages',
  	"heading" varchar DEFAULT 'Journeys across the Emirates',
  	"intro" varchar DEFAULT 'Ready-made routes our travel designers adjust to your dates, pace and budget.',
  	"link_label" varchar DEFAULT 'All packages',
  	"link_href" varchar DEFAULT '/uae-experiences/multi-city-packages',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adventures_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"settings_theme" "blk_thm" DEFAULT 'default',
  	"eyebrow" varchar DEFAULT 'Bucket-list adventures',
  	"heading" varchar DEFAULT 'Go big. The UAE does.',
  	"intro" varchar DEFAULT 'Skies, dunes, mountains and sea — the experiences guests talk about for years.',
  	"source" "enum__pages_v_blocks_adventures_rail_source" DEFAULT 'all',
  	"emirate_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_holiday_styles_filter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'International Outbound Holidays',
  	"heading" varchar DEFAULT 'Beyond the UAE',
  	"intro" varchar DEFAULT 'Holidays for UAE residents, from easy-visa escapes to premium journeys — planned by the same team.',
  	"link_label" varchar DEFAULT 'All holidays',
  	"link_href" varchar DEFAULT '/international-holidays',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_film_chapters_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"place" varchar,
  	"video_id" integer,
  	"poster_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_film_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Watch the UAE',
  	"heading" varchar DEFAULT 'See it before you go',
  	"intro" varchar DEFAULT 'Five short films from the places our guests love most.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'AB Tours UAE',
  	"prefix_text" varchar DEFAULT 'Desert, mountains, sea and city. ',
  	"highlighted_phrase" varchar DEFAULT 'Every journey planned by locals',
  	"suffix_text" varchar DEFAULT ' — and every request answered by a real person.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_emirates_rail" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'UAE Experiences',
  	"heading" varchar DEFAULT 'Discover the Emirates',
  	"intro" varchar DEFAULT 'Each emirate has its own character. Most guests combine two or three. Tap the heart to save one to your trip.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_spin_compass" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Can’t decide?',
  	"heading" varchar DEFAULT 'Spin for an adventure',
  	"line" varchar DEFAULT 'Let the compass choose your next UAE experience.',
  	"button_label" varchar DEFAULT 'Spin the compass',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_season_campaign_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_season_campaign" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_b2b_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'B2B & Corporate Solutions',
  	"heading" varchar DEFAULT 'A partner on the ground',
  	"intro" varchar DEFAULT 'For travel agencies, companies and event organisers working in the UAE.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partners_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"label" varchar DEFAULT 'Strategic Partners',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_moments_wall_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_moments_wall" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"hashtag" varchar DEFAULT '#ABToursUAE',
  	"heading" varchar DEFAULT 'Moments from our travellers',
  	"intro" varchar DEFAULT 'Share yours with #ABToursUAE — the best ones end up here.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_guides_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Resources',
  	"heading" varchar DEFAULT 'Travel guides',
  	"link_label" varchar DEFAULT 'All guides',
  	"link_href" varchar DEFAULT '/resources/travel-guides',
  	"count" numeric DEFAULT 4,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"line" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"eyebrow" varchar DEFAULT 'Contact & Enquiries',
  	"heading_prefix" varchar DEFAULT 'Three ways',
  	"heading_highlight" varchar DEFAULT 'to start.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__pages_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero" (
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
  
  CREATE TABLE "_pages_v_blocks_plain_hero" (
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
  
  CREATE TABLE "_pages_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__pages_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_cards" (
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
  
  CREATE TABLE "_pages_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__pages_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid" (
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
  
  CREATE TABLE "_pages_v_blocks_package_rows" (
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
  
  CREATE TABLE "_ed_txt_img_v_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ed_txt_img_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"heading" varchar,
  	"body" jsonb,
  	"image_id" integer,
  	"button_label" varchar,
  	"button_link_type" "enum__ed_txt_img_v_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"download_file_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_steps" (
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
  
  CREATE TABLE "_pages_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__pages_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_enquiry_band" (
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
  
  CREATE TABLE "_pages_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__pages_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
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
  
  CREATE TABLE "_pages_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__pages_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_adventures" (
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
  
  CREATE TABLE "_pages_v_version_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_is_homepage" boolean DEFAULT false,
  	"version_market" "enum__pages_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_parent_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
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
  
  CREATE TABLE "_emirates_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__emirates_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_page_hero" (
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
  
  CREATE TABLE "_emirates_v_blocks_plain_hero" (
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
  
  CREATE TABLE "_emirates_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__emirates_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_link_cards" (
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
  
  CREATE TABLE "_emirates_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__emirates_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_card_grid" (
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
  
  CREATE TABLE "_emirates_v_blocks_package_rows" (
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
  
  CREATE TABLE "_emirates_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_steps" (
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
  
  CREATE TABLE "_emirates_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__emirates_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_enquiry_band" (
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
  
  CREATE TABLE "_emirates_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__emirates_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_rich_text" (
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
  
  CREATE TABLE "_emirates_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__emirates_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_emirates_v_blocks_adventures" (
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
  
  CREATE TABLE "_emirates_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_slug" varchar,
  	"version_intro" varchar,
  	"version_cover_image_id" integer,
  	"version_cover_video_id" integer,
  	"version_card_image_id" integer,
  	"version_story_heading" varchar,
  	"version_story" jsonb,
  	"version_story_image_id" integer,
  	"version_best_time" varchar DEFAULT '[Months]',
  	"version_getting_there" varchar DEFAULT '[From Dubai: time]',
  	"version_visa_note" varchar DEFAULT 'Depends on passport',
  	"version_transfers" varchar DEFAULT 'AB Transport',
  	"version_enquiry_band_heading" varchar,
  	"version_section_controls_story_hidden" boolean DEFAULT false,
  	"version_section_controls_story_heading" varchar,
  	"version_section_controls_adventures_hidden" boolean DEFAULT false,
  	"version_section_controls_adventures_heading" varchar,
  	"version_section_controls_adventures_intro" varchar,
  	"version_section_controls_day_trips_hidden" boolean DEFAULT false,
  	"version_section_controls_day_trips_heading" varchar,
  	"version_section_controls_packages_hidden" boolean DEFAULT false,
  	"version_section_controls_packages_heading" varchar,
  	"version_section_controls_tickets_hidden" boolean DEFAULT false,
  	"version_section_controls_tickets_heading" varchar,
  	"version_section_controls_good_to_know_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_heading" varchar,
  	"version_section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"version_section_controls_enquiry_band_heading" varchar,
  	"version_section_controls_enquiry_band_intro" varchar,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_market" "enum__emirates_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__emirates_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_emirates_v_rels" (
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
  
  CREATE TABLE "_day_trips_v_version_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_version_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__day_trips_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_page_hero" (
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
  
  CREATE TABLE "_day_trips_v_blocks_plain_hero" (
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
  
  CREATE TABLE "_day_trips_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__day_trips_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_link_cards" (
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
  
  CREATE TABLE "_day_trips_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__day_trips_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_card_grid" (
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
  
  CREATE TABLE "_day_trips_v_blocks_package_rows" (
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
  
  CREATE TABLE "_day_trips_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_steps" (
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
  
  CREATE TABLE "_day_trips_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__day_trips_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_enquiry_band" (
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
  
  CREATE TABLE "_day_trips_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__day_trips_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_rich_text" (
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
  
  CREATE TABLE "_day_trips_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__day_trips_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_day_trips_v_blocks_adventures" (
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
  
  CREATE TABLE "_day_trips_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_emirate_id" integer,
  	"version_short_description" varchar,
  	"version_card_image_id" integer,
  	"version_duration_and_transport" varchar DEFAULT 'Full day · private transport',
  	"version_pickup" varchar,
  	"version_price_price_type" "enum__day_trips_v_version_price_price_type" DEFAULT 'onRequest',
  	"version_price_amount_a_e_d" numeric,
  	"version_price_price_note" varchar DEFAULT 'per person',
  	"version_section_controls_key_facts_hidden" boolean DEFAULT false,
  	"version_section_controls_highlights_and_included_hidden" boolean DEFAULT false,
  	"version_section_controls_gallery_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_heading" varchar,
  	"version_section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"version_section_controls_enquiry_band_heading" varchar,
  	"version_section_controls_enquiry_band_intro" varchar,
  	"version_market" "enum__day_trips_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__day_trips_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_day_trips_v_rels" (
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
  
  CREATE TABLE "_packages_v_version_itinerary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"place" varchar,
  	"title" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_version_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_version_shaped_around_you" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__packages_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_page_hero" (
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
  
  CREATE TABLE "_packages_v_blocks_plain_hero" (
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
  
  CREATE TABLE "_packages_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__packages_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_link_cards" (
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
  
  CREATE TABLE "_packages_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__packages_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_card_grid" (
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
  
  CREATE TABLE "_packages_v_blocks_package_rows" (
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
  
  CREATE TABLE "_packages_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_steps" (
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
  
  CREATE TABLE "_packages_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__packages_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_enquiry_band" (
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
  
  CREATE TABLE "_packages_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__packages_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_rich_text" (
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
  
  CREATE TABLE "_packages_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__packages_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_packages_v_blocks_adventures" (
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
  
  CREATE TABLE "_packages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_days" numeric,
  	"version_style" "enum__packages_v_version_style",
  	"version_intro" varchar,
  	"version_main_image_id" integer,
  	"version_summary" varchar,
  	"version_price_price_type" "enum__packages_v_version_price_price_type" DEFAULT 'onRequest',
  	"version_price_amount_a_e_d" numeric,
  	"version_price_price_note" varchar DEFAULT 'per person',
  	"version_itinerary_pdf_id" integer,
  	"version_section_controls_summary_hidden" boolean DEFAULT false,
  	"version_section_controls_itinerary_hidden" boolean DEFAULT false,
  	"version_section_controls_included_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_hidden" boolean DEFAULT false,
  	"version_section_controls_faqs_heading" varchar,
  	"version_market" "enum__packages_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__packages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_packages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"emirates_id" integer,
  	"faqs_id" integer,
  	"pages_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"holiday_styles_id" integer,
  	"b2b_services_id" integer,
  	"guides_id" integer,
  	"blog_posts_id" integer,
  	"partners_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "_tickets_v_version_whats_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tickets_v_version_ticket_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tickets_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_emirate_id" integer,
  	"version_image_id" integer,
  	"version_price_price_type" "enum__tickets_v_version_price_price_type" DEFAULT 'onRequest',
  	"version_price_amount_a_e_d" numeric,
  	"version_price_price_note" varchar DEFAULT 'per person',
  	"version_market" "enum__tickets_v_version_market" DEFAULT 'UAE',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__tickets_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_holiday_styles_v_version_bespoke_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__holiday_styles_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_page_hero" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_plain_hero" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__holiday_styles_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_link_cards" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__holiday_styles_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_card_grid" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_package_rows" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_steps" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__holiday_styles_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_enquiry_band" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__holiday_styles_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_rich_text" (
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
  
  CREATE TABLE "_holiday_styles_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__holiday_styles_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_holiday_styles_v_blocks_adventures" (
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
  
  CREATE TABLE "_holiday_styles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_variant" "enum__holiday_styles_v_version_variant" DEFAULT 'standard',
  	"version_cover_image_id" integer,
  	"version_intro" varchar,
  	"version_card_note" varchar,
  	"version_enquiry_band_heading" varchar,
  	"version_section_controls_destinations_hidden" boolean DEFAULT false,
  	"version_section_controls_destinations_heading" varchar,
  	"version_section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"version_section_controls_enquiry_band_heading" varchar,
  	"version_section_controls_enquiry_band_intro" varchar,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_market" "enum__holiday_styles_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__holiday_styles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_holiday_styles_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"destinations_id" integer,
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
  
  CREATE TABLE "_destinations_v_version_included" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_destinations_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_image_id" integer,
  	"version_short_description" varchar,
  	"version_best_season" varchar,
  	"version_price_price_type" "enum__destinations_v_version_price_price_type" DEFAULT 'onRequest',
  	"version_price_amount_a_e_d" numeric,
  	"version_price_price_note" varchar DEFAULT 'per person',
  	"version_visa_note" varchar,
  	"version_market" "enum__destinations_v_version_market" DEFAULT 'UAE',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__destinations_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_b2b_services_v_version_what_we_handle" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_page_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"link_type" "enum__b2b_services_v_blocks_page_hero_buttons_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"variant" "btn_var" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_page_hero" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_plain_hero" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__b2b_services_v_blocks_link_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_link_cards" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_card_grid_manual_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"tag" varchar,
  	"meta" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__b2b_services_v_blocks_card_grid_manual_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"quote_item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_card_grid" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_package_rows" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_steps" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_key_facts_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_key_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_numbered_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_numbered_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_logo_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"group_by_type" boolean DEFAULT true,
  	"button_label" varchar,
  	"button_link_type" "enum__b2b_services_v_blocks_logo_grid_button_link_type" DEFAULT 'internal',
  	"button_link_internal_path" varchar,
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_testimonials_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_faq_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_enquiry_band" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_contact_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"link_label" varchar DEFAULT 'Start',
  	"link_type" "enum__b2b_services_v_blocks_contact_cards_cards_link_type" DEFAULT 'internal',
  	"link_internal_path" varchar,
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"colour" "cc_col" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_contact_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_rich_text" (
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
  
  CREATE TABLE "_b2b_services_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"settings_hidden" boolean DEFAULT false,
  	"settings_anchor_id" varchar,
  	"form_type" "enum__b2b_services_v_blocks_form_form_type" DEFAULT 'quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_b2b_services_v_blocks_adventures" (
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
  
  CREATE TABLE "_b2b_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_cover_image_id" integer,
  	"version_intro" varchar,
  	"version_service_description" jsonb,
  	"version_section_image_id" integer,
  	"version_external_link_label" varchar,
  	"version_external_link_url" varchar,
  	"version_enquiry_band_heading" varchar,
  	"version_row_line" varchar,
  	"version_section_controls_what_we_handle_hidden" boolean DEFAULT false,
  	"version_section_controls_what_we_handle_heading" varchar,
  	"version_section_controls_how_we_work_hidden" boolean DEFAULT false,
  	"version_section_controls_how_we_work_heading" varchar,
  	"version_section_controls_enquiry_band_hidden" boolean DEFAULT false,
  	"version_section_controls_enquiry_band_heading" varchar,
  	"version_section_controls_enquiry_band_intro" varchar,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_market" "enum__b2b_services_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__b2b_services_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_b2b_services_v_rels" (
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
  
  CREATE TABLE "_adventures_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_emirate_id" integer,
  	"version_badge" varchar,
  	"version_description" varchar,
  	"version_portrait_image_id" integer,
  	"version_hover_video_id" integer,
  	"version_sort_order" numeric DEFAULT 0,
  	"version_market" "enum__adventures_v_version_market" DEFAULT 'UAE',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__adventures_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_partners_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_logo_id" integer,
  	"version_group" "enum__partners_v_version_group",
  	"version_website" varchar,
  	"version_show_on_homepage" boolean DEFAULT false,
  	"version_permission_confirmed" boolean DEFAULT false,
  	"version_market" "enum__partners_v_version_market" DEFAULT 'UAE',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__partners_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_testimonials_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_quote" varchar,
  	"version_name" varchar,
  	"version_country_or_company" varchar,
  	"version_consent_given" boolean DEFAULT false,
  	"version_market" "enum__testimonials_v_version_market" DEFAULT 'UAE',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__testimonials_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_testimonials_v_rels" (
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
  
  CREATE TABLE "_guides_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_tag" varchar,
  	"version_cover_image_id" integer,
  	"version_intro" varchar,
  	"version_body" jsonb,
  	"version_published_date" timestamp(3) with time zone,
  	"version_author_id" integer,
  	"version_market" "enum__guides_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__guides_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_guides_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"emirates_id" integer,
  	"day_trips_id" integer,
  	"packages_id" integer,
  	"destinations_id" integer
  );
  
  CREATE TABLE "_blog_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_category" varchar,
  	"version_cover_image_id" integer,
  	"version_summary" varchar,
  	"version_body" jsonb,
  	"version_published_date" timestamp(3) with time zone,
  	"version_author_id" integer,
  	"version_market" "enum__blog_posts_v_version_market" DEFAULT 'UAE',
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__blog_posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_faqs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_question" varchar,
  	"version_answer" jsonb,
  	"version_group" "enum__faqs_v_version_group",
  	"version_sort_order" numeric DEFAULT 0,
  	"version_market" "enum__faqs_v_version_market" DEFAULT 'UAE',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__faqs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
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
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages_blocks_hero_slider_slides" ALTER COLUMN "location_label" DROP NOT NULL;
  ALTER TABLE "pages_blocks_hero_slider_slides" ALTER COLUMN "headline" DROP NOT NULL;
  ALTER TABLE "pages_blocks_hero_slider_slides" ALTER COLUMN "fallback_image_id" DROP NOT NULL;
  ALTER TABLE "pages_blocks_plan_bar_date_options" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages_blocks_things_to_do_moods" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "pages_blocks_things_to_do_moods" ALTER COLUMN "icon_key" DROP NOT NULL;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ALTER COLUMN "place" DROP NOT NULL;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ALTER COLUMN "poster_id" DROP NOT NULL;
  ALTER TABLE "pages_blocks_season_campaign_quick_links" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "pages_blocks_season_campaign_quick_links" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "pages_blocks_moments_wall_photos" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "pages_blocks_moments_wall_photos" ALTER COLUMN "caption" DROP NOT NULL;
  ALTER TABLE "pages_blocks_contact_rows_rows" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages_blocks_contact_rows_rows" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "pages_blocks_contact_rows_rows" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "pages_blocks_page_hero_buttons" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "pages_blocks_page_hero" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "pages_blocks_page_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages_blocks_plain_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages_blocks_card_grid" ALTER COLUMN "source" DROP NOT NULL;
  ALTER TABLE "ed_txt_img_list" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "ed_txt_img" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "pages_blocks_steps_steps" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "pages_blocks_steps_steps" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "pages_blocks_steps" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "pages_blocks_key_facts_facts" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "pages_blocks_key_facts_facts" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "pages_blocks_numbered_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages_blocks_numbered_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "pages_blocks_enquiry_band" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "pages_blocks_contact_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages_blocks_contact_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "pages_blocks_form" ALTER COLUMN "form_type" DROP NOT NULL;
  ALTER TABLE "pages" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "pages" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_page_hero_buttons" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_page_hero" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_page_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_plain_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_card_grid" ALTER COLUMN "source" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_steps_steps" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_steps_steps" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_steps" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_key_facts_facts" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_key_facts_facts" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_numbered_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_numbered_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_enquiry_band" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_contact_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_contact_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_rich_text" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "emirates_blocks_form" ALTER COLUMN "form_type" DROP NOT NULL;
  ALTER TABLE "emirates" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "emirates" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "emirates" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "day_trips_highlights" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "day_trips_included" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "day_trips_gallery" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_page_hero_buttons" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_page_hero" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_page_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_plain_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_card_grid" ALTER COLUMN "source" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_steps_steps" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_steps_steps" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_steps" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_key_facts_facts" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_key_facts_facts" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_numbered_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_numbered_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_enquiry_band" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_contact_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_contact_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_rich_text" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "day_trips_blocks_form" ALTER COLUMN "form_type" DROP NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "emirate_id" DROP NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "short_description" DROP NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "price_price_type" DROP NOT NULL;
  ALTER TABLE "packages_itinerary" ALTER COLUMN "place" DROP NOT NULL;
  ALTER TABLE "packages_itinerary" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages_itinerary" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "packages_included" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "packages_shaped_around_you" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "packages_blocks_page_hero_buttons" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "packages_blocks_page_hero" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "packages_blocks_page_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages_blocks_plain_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages_blocks_card_grid" ALTER COLUMN "source" DROP NOT NULL;
  ALTER TABLE "packages_blocks_steps_steps" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "packages_blocks_steps_steps" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "packages_blocks_steps" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "packages_blocks_key_facts_facts" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "packages_blocks_key_facts_facts" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "packages_blocks_numbered_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages_blocks_numbered_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "packages_blocks_enquiry_band" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "packages_blocks_contact_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages_blocks_contact_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "packages_blocks_rich_text" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "packages_blocks_form" ALTER COLUMN "form_type" DROP NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "days" DROP NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "style" DROP NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "price_price_type" DROP NOT NULL;
  ALTER TABLE "tickets_whats_included" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "tickets_ticket_types" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "tickets" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "tickets" ALTER COLUMN "emirate_id" DROP NOT NULL;
  ALTER TABLE "tickets" ALTER COLUMN "price_price_type" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_page_hero_buttons" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_page_hero" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_page_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_plain_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_card_grid" ALTER COLUMN "source" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_steps_steps" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_steps_steps" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_steps" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_key_facts_facts" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_key_facts_facts" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_numbered_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_numbered_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_enquiry_band" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_contact_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_contact_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_rich_text" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "holiday_styles_blocks_form" ALTER COLUMN "form_type" DROP NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "variant" DROP NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "destinations_included" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "destinations" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "destinations" ALTER COLUMN "price_price_type" DROP NOT NULL;
  ALTER TABLE "b2b_services_what_we_handle" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_page_hero_buttons" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_page_hero" ALTER COLUMN "image_id" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_page_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_plain_hero" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_card_grid" ALTER COLUMN "source" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_steps_steps" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_steps_steps" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_steps" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_key_facts_facts" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_key_facts_facts" ALTER COLUMN "value" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_numbered_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_numbered_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_enquiry_band" ALTER COLUMN "heading" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_contact_cards_cards" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_contact_cards_cards" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_rich_text" ALTER COLUMN "body" DROP NOT NULL;
  ALTER TABLE "b2b_services_blocks_form" ALTER COLUMN "form_type" DROP NOT NULL;
  ALTER TABLE "b2b_services" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "b2b_services" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "b2b_services" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "emirate_id" DROP NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "badge" DROP NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "partners" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "partners" ALTER COLUMN "group" DROP NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "quote" DROP NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "country_or_company" DROP NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "consent_given" DROP NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "tag" DROP NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "intro" DROP NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "category" DROP NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "summary" DROP NOT NULL;
  ALTER TABLE "faqs" ALTER COLUMN "question" DROP NOT NULL;
  ALTER TABLE "faqs" ALTER COLUMN "answer" DROP NOT NULL;
  ALTER TABLE "faqs" ALTER COLUMN "group" DROP NOT NULL;
  ALTER TABLE "pages" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "pages" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "pages" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "pages" ADD COLUMN "_status" "enum_pages_status" DEFAULT 'draft';
  ALTER TABLE "emirates" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "emirates" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "emirates" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "emirates" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "emirates" ADD COLUMN "_status" "enum_emirates_status" DEFAULT 'draft';
  ALTER TABLE "day_trips" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "day_trips" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "day_trips" ADD COLUMN "_status" "enum_day_trips_status" DEFAULT 'draft';
  ALTER TABLE "packages" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "packages" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "packages" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "packages" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "packages" ADD COLUMN "_status" "enum_packages_status" DEFAULT 'draft';
  ALTER TABLE "tickets" ADD COLUMN "_status" "enum_tickets_status" DEFAULT 'draft';
  ALTER TABLE "holiday_styles" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "holiday_styles" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "holiday_styles" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "holiday_styles" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "holiday_styles" ADD COLUMN "_status" "enum_holiday_styles_status" DEFAULT 'draft';
  ALTER TABLE "destinations" ADD COLUMN "_status" "enum_destinations_status" DEFAULT 'draft';
  ALTER TABLE "b2b_services" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "b2b_services" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "b2b_services" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "b2b_services" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "b2b_services" ADD COLUMN "_status" "enum_b2b_services_status" DEFAULT 'draft';
  ALTER TABLE "adventures" ADD COLUMN "_status" "enum_adventures_status" DEFAULT 'draft';
  ALTER TABLE "partners" ADD COLUMN "_status" "enum_partners_status" DEFAULT 'draft';
  ALTER TABLE "testimonials" ADD COLUMN "_status" "enum_testimonials_status" DEFAULT 'draft';
  ALTER TABLE "guides" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "guides" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "guides" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "guides" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "guides" ADD COLUMN "_status" "enum_guides_status" DEFAULT 'draft';
  ALTER TABLE "blog_posts" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "blog_posts" ADD COLUMN "meta_image_id" integer;
  ALTER TABLE "blog_posts" ADD COLUMN "meta_noindex" boolean DEFAULT false;
  ALTER TABLE "blog_posts" ADD COLUMN "_status" "enum_blog_posts_status" DEFAULT 'draft';
  ALTER TABLE "faqs" ADD COLUMN "_status" "enum_faqs_status" DEFAULT 'draft';
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "redirects_id" integer;
  ALTER TABLE "_pages_v_blocks_hero_slider_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slider_slides_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slider_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slider_slides" ADD CONSTRAINT "_pages_v_blocks_hero_slider_slides_fallback_image_i_72883ace_fk" FOREIGN KEY ("fallback_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_slider" ADD CONSTRAINT "_pages_v_blocks_hero_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_plan_bar_date_options" ADD CONSTRAINT "_pages_v_blocks_plan_bar_date_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_plan_bar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_plan_bar" ADD CONSTRAINT "_pages_v_blocks_plan_bar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" ADD CONSTRAINT "_pages_v_blocks_things_to_do_moods_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" ADD CONSTRAINT "_pages_v_blocks_things_to_do_moods_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_things_to_do_moods"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" ADD CONSTRAINT "_pages_v_blocks_things_to_do_moods_items_emirate_id_8a96cfa1_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods" ADD CONSTRAINT "_pages_v_blocks_things_to_do_moods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_things_to_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_things_to_do" ADD CONSTRAINT "_pages_v_blocks_things_to_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_packages_stack" ADD CONSTRAINT "_pages_v_blocks_packages_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adventures_rail" ADD CONSTRAINT "_pages_v_blocks_adventures_rail_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adventures_rail" ADD CONSTRAINT "_pages_v_blocks_adventures_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_holiday_styles_filter" ADD CONSTRAINT "_pages_v_blocks_holiday_styles_filter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_film_chapters_chapters" ADD CONSTRAINT "_pages_v_blocks_film_chapters_chapters_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_film_chapters_chapters" ADD CONSTRAINT "_pages_v_blocks_film_chapters_chapters_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_film_chapters_chapters" ADD CONSTRAINT "_pages_v_blocks_film_chapters_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_film_chapters"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_film_chapters" ADD CONSTRAINT "_pages_v_blocks_film_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement" ADD CONSTRAINT "_pages_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_emirates_rail" ADD CONSTRAINT "_pages_v_blocks_emirates_rail_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spin_compass" ADD CONSTRAINT "_pages_v_blocks_spin_compass_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_season_campaign_quick_links" ADD CONSTRAINT "_pages_v_blocks_season_campaign_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_season_campaign"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_season_campaign" ADD CONSTRAINT "_pages_v_blocks_season_campaign_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_season_campaign" ADD CONSTRAINT "_pages_v_blocks_season_campaign_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_b2b_accordion" ADD CONSTRAINT "_pages_v_blocks_b2b_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partners_strip" ADD CONSTRAINT "_pages_v_blocks_partners_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_moments_wall_photos" ADD CONSTRAINT "_pages_v_blocks_moments_wall_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_moments_wall_photos" ADD CONSTRAINT "_pages_v_blocks_moments_wall_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_moments_wall"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_moments_wall" ADD CONSTRAINT "_pages_v_blocks_moments_wall_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_guides_grid" ADD CONSTRAINT "_pages_v_blocks_guides_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_rows_rows" ADD CONSTRAINT "_pages_v_blocks_contact_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_rows" ADD CONSTRAINT "_pages_v_blocks_contact_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero_buttons" ADD CONSTRAINT "_pages_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_plain_hero" ADD CONSTRAINT "_pages_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_cards_cards" ADD CONSTRAINT "_pages_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_cards" ADD CONSTRAINT "_pages_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_pages_v_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_pages_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD CONSTRAINT "_pages_v_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD CONSTRAINT "_pages_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_package_rows" ADD CONSTRAINT "_pages_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v_list" ADD CONSTRAINT "_ed_txt_img_v_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ed_txt_img_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v" ADD CONSTRAINT "_ed_txt_img_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v" ADD CONSTRAINT "_ed_txt_img_v_download_file_id_media_id_fk" FOREIGN KEY ("download_file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ed_txt_img_v" ADD CONSTRAINT "_ed_txt_img_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps_steps" ADD CONSTRAINT "_pages_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_steps" ADD CONSTRAINT "_pages_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_facts_facts" ADD CONSTRAINT "_pages_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_facts" ADD CONSTRAINT "_pages_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_pages_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_numbered_cards" ADD CONSTRAINT "_pages_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_grid" ADD CONSTRAINT "_pages_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_grid" ADD CONSTRAINT "_pages_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_blog_list" ADD CONSTRAINT "_pages_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_groups" ADD CONSTRAINT "_pages_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_enquiry_band" ADD CONSTRAINT "_pages_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_cards_cards" ADD CONSTRAINT "_pages_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_cards" ADD CONSTRAINT "_pages_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form" ADD CONSTRAINT "_pages_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adventures" ADD CONSTRAINT "_pages_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_adventures" ADD CONSTRAINT "_pages_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_adventures_fk" FOREIGN KEY ("adventures_id") REFERENCES "public"."adventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_page_hero_buttons" ADD CONSTRAINT "_emirates_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_page_hero" ADD CONSTRAINT "_emirates_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_page_hero" ADD CONSTRAINT "_emirates_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_page_hero" ADD CONSTRAINT "_emirates_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_plain_hero" ADD CONSTRAINT "_emirates_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_link_cards_cards" ADD CONSTRAINT "_emirates_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_link_cards" ADD CONSTRAINT "_emirates_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_emirates_v_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_emirates_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_card_grid" ADD CONSTRAINT "_emirates_v_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_card_grid" ADD CONSTRAINT "_emirates_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_package_rows" ADD CONSTRAINT "_emirates_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_steps_steps" ADD CONSTRAINT "_emirates_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_steps" ADD CONSTRAINT "_emirates_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_key_facts_facts" ADD CONSTRAINT "_emirates_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_key_facts" ADD CONSTRAINT "_emirates_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_emirates_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_numbered_cards" ADD CONSTRAINT "_emirates_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_logo_grid" ADD CONSTRAINT "_emirates_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_testimonials_grid" ADD CONSTRAINT "_emirates_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_blog_list" ADD CONSTRAINT "_emirates_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_faq_groups" ADD CONSTRAINT "_emirates_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_enquiry_band" ADD CONSTRAINT "_emirates_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_contact_cards_cards" ADD CONSTRAINT "_emirates_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_contact_cards" ADD CONSTRAINT "_emirates_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_rich_text" ADD CONSTRAINT "_emirates_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_form" ADD CONSTRAINT "_emirates_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_adventures" ADD CONSTRAINT "_emirates_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v_blocks_adventures" ADD CONSTRAINT "_emirates_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v" ADD CONSTRAINT "_emirates_v_parent_id_emirates_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v" ADD CONSTRAINT "_emirates_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v" ADD CONSTRAINT "_emirates_v_version_cover_video_id_media_id_fk" FOREIGN KEY ("version_cover_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v" ADD CONSTRAINT "_emirates_v_version_card_image_id_media_id_fk" FOREIGN KEY ("version_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v" ADD CONSTRAINT "_emirates_v_version_story_image_id_media_id_fk" FOREIGN KEY ("version_story_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v" ADD CONSTRAINT "_emirates_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_emirates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_emirates_v_rels" ADD CONSTRAINT "_emirates_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_version_highlights" ADD CONSTRAINT "_day_trips_v_version_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_version_included" ADD CONSTRAINT "_day_trips_v_version_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_version_gallery" ADD CONSTRAINT "_day_trips_v_version_gallery_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_version_gallery" ADD CONSTRAINT "_day_trips_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_page_hero_buttons" ADD CONSTRAINT "_day_trips_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_page_hero" ADD CONSTRAINT "_day_trips_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_page_hero" ADD CONSTRAINT "_day_trips_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_page_hero" ADD CONSTRAINT "_day_trips_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_plain_hero" ADD CONSTRAINT "_day_trips_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_link_cards_cards" ADD CONSTRAINT "_day_trips_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_link_cards" ADD CONSTRAINT "_day_trips_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_day_trips_v_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_day_trips_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_card_grid" ADD CONSTRAINT "_day_trips_v_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_card_grid" ADD CONSTRAINT "_day_trips_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_package_rows" ADD CONSTRAINT "_day_trips_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_steps_steps" ADD CONSTRAINT "_day_trips_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_steps" ADD CONSTRAINT "_day_trips_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_key_facts_facts" ADD CONSTRAINT "_day_trips_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_key_facts" ADD CONSTRAINT "_day_trips_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_day_trips_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_numbered_cards" ADD CONSTRAINT "_day_trips_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_logo_grid" ADD CONSTRAINT "_day_trips_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_testimonials_grid" ADD CONSTRAINT "_day_trips_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_blog_list" ADD CONSTRAINT "_day_trips_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_faq_groups" ADD CONSTRAINT "_day_trips_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_enquiry_band" ADD CONSTRAINT "_day_trips_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_contact_cards_cards" ADD CONSTRAINT "_day_trips_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_contact_cards" ADD CONSTRAINT "_day_trips_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_rich_text" ADD CONSTRAINT "_day_trips_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_form" ADD CONSTRAINT "_day_trips_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_adventures" ADD CONSTRAINT "_day_trips_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_blocks_adventures" ADD CONSTRAINT "_day_trips_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v" ADD CONSTRAINT "_day_trips_v_parent_id_day_trips_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."day_trips"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v" ADD CONSTRAINT "_day_trips_v_version_emirate_id_emirates_id_fk" FOREIGN KEY ("version_emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v" ADD CONSTRAINT "_day_trips_v_version_card_image_id_media_id_fk" FOREIGN KEY ("version_card_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v" ADD CONSTRAINT "_day_trips_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_day_trips_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_day_trips_v_rels" ADD CONSTRAINT "_day_trips_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_version_itinerary" ADD CONSTRAINT "_packages_v_version_itinerary_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_version_itinerary" ADD CONSTRAINT "_packages_v_version_itinerary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_version_included" ADD CONSTRAINT "_packages_v_version_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_version_shaped_around_you" ADD CONSTRAINT "_packages_v_version_shaped_around_you_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_page_hero_buttons" ADD CONSTRAINT "_packages_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_page_hero" ADD CONSTRAINT "_packages_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_page_hero" ADD CONSTRAINT "_packages_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_page_hero" ADD CONSTRAINT "_packages_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_plain_hero" ADD CONSTRAINT "_packages_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_link_cards_cards" ADD CONSTRAINT "_packages_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_link_cards" ADD CONSTRAINT "_packages_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_packages_v_blocks_card_grid_manual_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_packages_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_card_grid" ADD CONSTRAINT "_packages_v_blocks_card_grid_emirate_filter_id_emirates_id_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_card_grid" ADD CONSTRAINT "_packages_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_package_rows" ADD CONSTRAINT "_packages_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_steps_steps" ADD CONSTRAINT "_packages_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_steps" ADD CONSTRAINT "_packages_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_key_facts_facts" ADD CONSTRAINT "_packages_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_key_facts" ADD CONSTRAINT "_packages_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_packages_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_numbered_cards" ADD CONSTRAINT "_packages_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_logo_grid" ADD CONSTRAINT "_packages_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_testimonials_grid" ADD CONSTRAINT "_packages_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_blog_list" ADD CONSTRAINT "_packages_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_faq_groups" ADD CONSTRAINT "_packages_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_enquiry_band" ADD CONSTRAINT "_packages_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_contact_cards_cards" ADD CONSTRAINT "_packages_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_contact_cards" ADD CONSTRAINT "_packages_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_rich_text" ADD CONSTRAINT "_packages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_form" ADD CONSTRAINT "_packages_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_adventures" ADD CONSTRAINT "_packages_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_blocks_adventures" ADD CONSTRAINT "_packages_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v" ADD CONSTRAINT "_packages_v_parent_id_packages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."packages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v" ADD CONSTRAINT "_packages_v_version_main_image_id_media_id_fk" FOREIGN KEY ("version_main_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v" ADD CONSTRAINT "_packages_v_version_itinerary_pdf_id_media_id_fk" FOREIGN KEY ("version_itinerary_pdf_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v" ADD CONSTRAINT "_packages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_packages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_packages_v_rels" ADD CONSTRAINT "_packages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tickets_v_version_whats_included" ADD CONSTRAINT "_tickets_v_version_whats_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tickets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tickets_v_version_ticket_types" ADD CONSTRAINT "_tickets_v_version_ticket_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tickets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tickets_v" ADD CONSTRAINT "_tickets_v_parent_id_tickets_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tickets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tickets_v" ADD CONSTRAINT "_tickets_v_version_emirate_id_emirates_id_fk" FOREIGN KEY ("version_emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tickets_v" ADD CONSTRAINT "_tickets_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_version_bespoke_steps" ADD CONSTRAINT "_holiday_styles_v_version_bespoke_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_page_hero_buttons" ADD CONSTRAINT "_holiday_styles_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_page_hero" ADD CONSTRAINT "_holiday_styles_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_page_hero" ADD CONSTRAINT "_holiday_styles_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_page_hero" ADD CONSTRAINT "_holiday_styles_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_plain_hero" ADD CONSTRAINT "_holiday_styles_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_link_cards_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_link_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_card_grid_manual_cards_ima_c0700c21_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ADD CONSTRAINT "_holiday_styles_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" ADD CONSTRAINT "_holiday_styles_v_blocks_card_grid_emirate_filter_i_1ae1951d_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_package_rows" ADD CONSTRAINT "_holiday_styles_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_steps_steps" ADD CONSTRAINT "_holiday_styles_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_steps" ADD CONSTRAINT "_holiday_styles_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_key_facts_facts" ADD CONSTRAINT "_holiday_styles_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_key_facts" ADD CONSTRAINT "_holiday_styles_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_numbered_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_logo_grid" ADD CONSTRAINT "_holiday_styles_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_testimonials_grid" ADD CONSTRAINT "_holiday_styles_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_blog_list" ADD CONSTRAINT "_holiday_styles_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_faq_groups" ADD CONSTRAINT "_holiday_styles_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_enquiry_band" ADD CONSTRAINT "_holiday_styles_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_contact_cards_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_contact_cards" ADD CONSTRAINT "_holiday_styles_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_rich_text" ADD CONSTRAINT "_holiday_styles_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_form" ADD CONSTRAINT "_holiday_styles_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_adventures" ADD CONSTRAINT "_holiday_styles_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_blocks_adventures" ADD CONSTRAINT "_holiday_styles_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v" ADD CONSTRAINT "_holiday_styles_v_parent_id_holiday_styles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."holiday_styles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v" ADD CONSTRAINT "_holiday_styles_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v" ADD CONSTRAINT "_holiday_styles_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_holiday_styles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_holiday_styles_v_rels" ADD CONSTRAINT "_holiday_styles_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_destinations_v_version_included" ADD CONSTRAINT "_destinations_v_version_included_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_destinations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_destinations_v" ADD CONSTRAINT "_destinations_v_parent_id_destinations_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."destinations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_destinations_v" ADD CONSTRAINT "_destinations_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_version_what_we_handle" ADD CONSTRAINT "_b2b_services_v_version_what_we_handle_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_page_hero_buttons" ADD CONSTRAINT "_b2b_services_v_blocks_page_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_page_hero" ADD CONSTRAINT "_b2b_services_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_page_hero" ADD CONSTRAINT "_b2b_services_v_blocks_page_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_page_hero" ADD CONSTRAINT "_b2b_services_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_plain_hero" ADD CONSTRAINT "_b2b_services_v_blocks_plain_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_link_cards_cards" ADD CONSTRAINT "_b2b_services_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_link_cards" ADD CONSTRAINT "_b2b_services_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_b2b_services_v_blocks_card_grid_manual_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_card_grid_manual_cards" ADD CONSTRAINT "_b2b_services_v_blocks_card_grid_manual_cards_image_0ee6a20d_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ADD CONSTRAINT "_b2b_services_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_card_grid" ADD CONSTRAINT "_b2b_services_v_blocks_card_grid_emirate_filter_id__c2ccec41_fk" FOREIGN KEY ("emirate_filter_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_package_rows" ADD CONSTRAINT "_b2b_services_v_blocks_package_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_steps_steps" ADD CONSTRAINT "_b2b_services_v_blocks_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_steps" ADD CONSTRAINT "_b2b_services_v_blocks_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_key_facts_facts" ADD CONSTRAINT "_b2b_services_v_blocks_key_facts_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_key_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_key_facts" ADD CONSTRAINT "_b2b_services_v_blocks_key_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_numbered_cards_cards" ADD CONSTRAINT "_b2b_services_v_blocks_numbered_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_numbered_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_numbered_cards" ADD CONSTRAINT "_b2b_services_v_blocks_numbered_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_logo_grid" ADD CONSTRAINT "_b2b_services_v_blocks_logo_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_testimonials_grid" ADD CONSTRAINT "_b2b_services_v_blocks_testimonials_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_blog_list" ADD CONSTRAINT "_b2b_services_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_faq_groups" ADD CONSTRAINT "_b2b_services_v_blocks_faq_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_enquiry_band" ADD CONSTRAINT "_b2b_services_v_blocks_enquiry_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_contact_cards_cards" ADD CONSTRAINT "_b2b_services_v_blocks_contact_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v_blocks_contact_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_contact_cards" ADD CONSTRAINT "_b2b_services_v_blocks_contact_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_rich_text" ADD CONSTRAINT "_b2b_services_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_form" ADD CONSTRAINT "_b2b_services_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_adventures" ADD CONSTRAINT "_b2b_services_v_blocks_adventures_emirate_id_emirates_id_fk" FOREIGN KEY ("emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_blocks_adventures" ADD CONSTRAINT "_b2b_services_v_blocks_adventures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v" ADD CONSTRAINT "_b2b_services_v_parent_id_b2b_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."b2b_services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v" ADD CONSTRAINT "_b2b_services_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v" ADD CONSTRAINT "_b2b_services_v_version_section_image_id_media_id_fk" FOREIGN KEY ("version_section_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v" ADD CONSTRAINT "_b2b_services_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_b2b_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_partners_fk" FOREIGN KEY ("partners_id") REFERENCES "public"."partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_b2b_services_v_rels" ADD CONSTRAINT "_b2b_services_v_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_adventures_v" ADD CONSTRAINT "_adventures_v_parent_id_adventures_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."adventures"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_adventures_v" ADD CONSTRAINT "_adventures_v_version_emirate_id_emirates_id_fk" FOREIGN KEY ("version_emirate_id") REFERENCES "public"."emirates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_adventures_v" ADD CONSTRAINT "_adventures_v_version_portrait_image_id_media_id_fk" FOREIGN KEY ("version_portrait_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_adventures_v" ADD CONSTRAINT "_adventures_v_version_hover_video_id_media_id_fk" FOREIGN KEY ("version_hover_video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_parent_id_partners_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."partners"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_partners_v" ADD CONSTRAINT "_partners_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonials_v_rels" ADD CONSTRAINT "_testimonials_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_testimonials_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v_rels" ADD CONSTRAINT "_testimonials_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v_rels" ADD CONSTRAINT "_testimonials_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v_rels" ADD CONSTRAINT "_testimonials_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v_rels" ADD CONSTRAINT "_testimonials_v_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_testimonials_v_rels" ADD CONSTRAINT "_testimonials_v_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_parent_id_guides_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."guides"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v" ADD CONSTRAINT "_guides_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_guides_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_guides_v_rels" ADD CONSTRAINT "_guides_v_rels_destinations_fk" FOREIGN KEY ("destinations_id") REFERENCES "public"."destinations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_parent_id_blog_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_version_cover_image_id_media_id_fk" FOREIGN KEY ("version_cover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_version_author_id_users_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_blog_posts_v" ADD CONSTRAINT "_blog_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_faqs_v" ADD CONSTRAINT "_faqs_v_parent_id_faqs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."faqs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_emirates_fk" FOREIGN KEY ("emirates_id") REFERENCES "public"."emirates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_day_trips_fk" FOREIGN KEY ("day_trips_id") REFERENCES "public"."day_trips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_packages_fk" FOREIGN KEY ("packages_id") REFERENCES "public"."packages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_holiday_styles_fk" FOREIGN KEY ("holiday_styles_id") REFERENCES "public"."holiday_styles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_b2b_services_fk" FOREIGN KEY ("b2b_services_id") REFERENCES "public"."b2b_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_guides_fk" FOREIGN KEY ("guides_id") REFERENCES "public"."guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_pages_v_blocks_hero_slider_slides_order_idx" ON "_pages_v_blocks_hero_slider_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slider_slides_parent_id_idx" ON "_pages_v_blocks_hero_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slider_slides_video_idx" ON "_pages_v_blocks_hero_slider_slides" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_hero_slider_slides_fallback_image_idx" ON "_pages_v_blocks_hero_slider_slides" USING btree ("fallback_image_id");
  CREATE INDEX "_pages_v_blocks_hero_slider_order_idx" ON "_pages_v_blocks_hero_slider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_slider_parent_id_idx" ON "_pages_v_blocks_hero_slider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_slider_path_idx" ON "_pages_v_blocks_hero_slider" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_plan_bar_date_options_order_idx" ON "_pages_v_blocks_plan_bar_date_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_plan_bar_date_options_parent_id_idx" ON "_pages_v_blocks_plan_bar_date_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_plan_bar_order_idx" ON "_pages_v_blocks_plan_bar" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_plan_bar_parent_id_idx" ON "_pages_v_blocks_plan_bar" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_plan_bar_path_idx" ON "_pages_v_blocks_plan_bar" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_items_order_idx" ON "_pages_v_blocks_things_to_do_moods_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_items_parent_id_idx" ON "_pages_v_blocks_things_to_do_moods_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_items_emirate_idx" ON "_pages_v_blocks_things_to_do_moods_items" USING btree ("emirate_id");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_items_image_idx" ON "_pages_v_blocks_things_to_do_moods_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_order_idx" ON "_pages_v_blocks_things_to_do_moods" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_things_to_do_moods_parent_id_idx" ON "_pages_v_blocks_things_to_do_moods" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_things_to_do_order_idx" ON "_pages_v_blocks_things_to_do" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_things_to_do_parent_id_idx" ON "_pages_v_blocks_things_to_do" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_things_to_do_path_idx" ON "_pages_v_blocks_things_to_do" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_packages_stack_order_idx" ON "_pages_v_blocks_packages_stack" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_packages_stack_parent_id_idx" ON "_pages_v_blocks_packages_stack" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_packages_stack_path_idx" ON "_pages_v_blocks_packages_stack" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_adventures_rail_order_idx" ON "_pages_v_blocks_adventures_rail" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adventures_rail_parent_id_idx" ON "_pages_v_blocks_adventures_rail" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adventures_rail_path_idx" ON "_pages_v_blocks_adventures_rail" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_adventures_rail_emirate_idx" ON "_pages_v_blocks_adventures_rail" USING btree ("emirate_id");
  CREATE INDEX "_pages_v_blocks_holiday_styles_filter_order_idx" ON "_pages_v_blocks_holiday_styles_filter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_holiday_styles_filter_parent_id_idx" ON "_pages_v_blocks_holiday_styles_filter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_holiday_styles_filter_path_idx" ON "_pages_v_blocks_holiday_styles_filter" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_film_chapters_chapters_order_idx" ON "_pages_v_blocks_film_chapters_chapters" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_film_chapters_chapters_parent_id_idx" ON "_pages_v_blocks_film_chapters_chapters" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_film_chapters_chapters_video_idx" ON "_pages_v_blocks_film_chapters_chapters" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_film_chapters_chapters_poster_idx" ON "_pages_v_blocks_film_chapters_chapters" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_film_chapters_order_idx" ON "_pages_v_blocks_film_chapters" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_film_chapters_parent_id_idx" ON "_pages_v_blocks_film_chapters" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_film_chapters_path_idx" ON "_pages_v_blocks_film_chapters" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_statement_order_idx" ON "_pages_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_statement_parent_id_idx" ON "_pages_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_statement_path_idx" ON "_pages_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_emirates_rail_order_idx" ON "_pages_v_blocks_emirates_rail" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_emirates_rail_parent_id_idx" ON "_pages_v_blocks_emirates_rail" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_emirates_rail_path_idx" ON "_pages_v_blocks_emirates_rail" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_spin_compass_order_idx" ON "_pages_v_blocks_spin_compass" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spin_compass_parent_id_idx" ON "_pages_v_blocks_spin_compass" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spin_compass_path_idx" ON "_pages_v_blocks_spin_compass" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_season_campaign_quick_links_order_idx" ON "_pages_v_blocks_season_campaign_quick_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_season_campaign_quick_links_parent_id_idx" ON "_pages_v_blocks_season_campaign_quick_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_season_campaign_order_idx" ON "_pages_v_blocks_season_campaign" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_season_campaign_parent_id_idx" ON "_pages_v_blocks_season_campaign" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_season_campaign_path_idx" ON "_pages_v_blocks_season_campaign" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_season_campaign_background_image_idx" ON "_pages_v_blocks_season_campaign" USING btree ("background_image_id");
  CREATE INDEX "_pages_v_blocks_b2b_accordion_order_idx" ON "_pages_v_blocks_b2b_accordion" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_b2b_accordion_parent_id_idx" ON "_pages_v_blocks_b2b_accordion" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_b2b_accordion_path_idx" ON "_pages_v_blocks_b2b_accordion" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_partners_strip_order_idx" ON "_pages_v_blocks_partners_strip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partners_strip_parent_id_idx" ON "_pages_v_blocks_partners_strip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partners_strip_path_idx" ON "_pages_v_blocks_partners_strip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_moments_wall_photos_order_idx" ON "_pages_v_blocks_moments_wall_photos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_moments_wall_photos_parent_id_idx" ON "_pages_v_blocks_moments_wall_photos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_moments_wall_photos_image_idx" ON "_pages_v_blocks_moments_wall_photos" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_moments_wall_order_idx" ON "_pages_v_blocks_moments_wall" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_moments_wall_parent_id_idx" ON "_pages_v_blocks_moments_wall" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_moments_wall_path_idx" ON "_pages_v_blocks_moments_wall" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_guides_grid_order_idx" ON "_pages_v_blocks_guides_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_guides_grid_parent_id_idx" ON "_pages_v_blocks_guides_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_guides_grid_path_idx" ON "_pages_v_blocks_guides_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_rows_rows_order_idx" ON "_pages_v_blocks_contact_rows_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_rows_rows_parent_id_idx" ON "_pages_v_blocks_contact_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_rows_order_idx" ON "_pages_v_blocks_contact_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_rows_parent_id_idx" ON "_pages_v_blocks_contact_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_rows_path_idx" ON "_pages_v_blocks_contact_rows" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_hero_buttons_order_idx" ON "_pages_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_buttons_parent_id_idx" ON "_pages_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_order_idx" ON "_pages_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_parent_id_idx" ON "_pages_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_path_idx" ON "_pages_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_hero_image_idx" ON "_pages_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_page_hero_video_idx" ON "_pages_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_plain_hero_order_idx" ON "_pages_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_plain_hero_parent_id_idx" ON "_pages_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_plain_hero_path_idx" ON "_pages_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_link_cards_cards_order_idx" ON "_pages_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_cards_parent_id_idx" ON "_pages_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_order_idx" ON "_pages_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_parent_id_idx" ON "_pages_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_path_idx" ON "_pages_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_card_grid_manual_cards_order_idx" ON "_pages_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_pages_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_manual_cards_image_idx" ON "_pages_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_card_grid_order_idx" ON "_pages_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_parent_id_idx" ON "_pages_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_path_idx" ON "_pages_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_card_grid_emirate_filter_idx" ON "_pages_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_pages_v_blocks_package_rows_order_idx" ON "_pages_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_package_rows_parent_id_idx" ON "_pages_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_package_rows_path_idx" ON "_pages_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_ed_txt_img_v_list_order_idx" ON "_ed_txt_img_v_list" USING btree ("_order");
  CREATE INDEX "_ed_txt_img_v_list_parent_id_idx" ON "_ed_txt_img_v_list" USING btree ("_parent_id");
  CREATE INDEX "_ed_txt_img_v_order_idx" ON "_ed_txt_img_v" USING btree ("_order");
  CREATE INDEX "_ed_txt_img_v_parent_id_idx" ON "_ed_txt_img_v" USING btree ("_parent_id");
  CREATE INDEX "_ed_txt_img_v_path_idx" ON "_ed_txt_img_v" USING btree ("_path");
  CREATE INDEX "_ed_txt_img_v_image_idx" ON "_ed_txt_img_v" USING btree ("image_id");
  CREATE INDEX "_ed_txt_img_v_download_file_idx" ON "_ed_txt_img_v" USING btree ("download_file_id");
  CREATE INDEX "_pages_v_blocks_steps_steps_order_idx" ON "_pages_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_steps_parent_id_idx" ON "_pages_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_order_idx" ON "_pages_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_steps_parent_id_idx" ON "_pages_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_steps_path_idx" ON "_pages_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_key_facts_facts_order_idx" ON "_pages_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_key_facts_facts_parent_id_idx" ON "_pages_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_key_facts_order_idx" ON "_pages_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_key_facts_parent_id_idx" ON "_pages_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_key_facts_path_idx" ON "_pages_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_numbered_cards_cards_order_idx" ON "_pages_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbered_cards_cards_parent_id_idx" ON "_pages_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_cards_order_idx" ON "_pages_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_numbered_cards_parent_id_idx" ON "_pages_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_numbered_cards_path_idx" ON "_pages_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_logo_grid_order_idx" ON "_pages_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_grid_parent_id_idx" ON "_pages_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_grid_path_idx" ON "_pages_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonials_grid_order_idx" ON "_pages_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonials_grid_parent_id_idx" ON "_pages_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_grid_path_idx" ON "_pages_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_blog_list_order_idx" ON "_pages_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_blog_list_parent_id_idx" ON "_pages_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_blog_list_path_idx" ON "_pages_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_groups_order_idx" ON "_pages_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_groups_parent_id_idx" ON "_pages_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_groups_path_idx" ON "_pages_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_enquiry_band_order_idx" ON "_pages_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_enquiry_band_parent_id_idx" ON "_pages_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_enquiry_band_path_idx" ON "_pages_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_cards_cards_order_idx" ON "_pages_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_cards_cards_parent_id_idx" ON "_pages_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_cards_order_idx" ON "_pages_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_cards_parent_id_idx" ON "_pages_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_cards_path_idx" ON "_pages_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_order_idx" ON "_pages_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_parent_id_idx" ON "_pages_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_path_idx" ON "_pages_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_adventures_order_idx" ON "_pages_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_adventures_parent_id_idx" ON "_pages_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_adventures_path_idx" ON "_pages_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_adventures_emirate_idx" ON "_pages_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_order_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_breadcrumbs_parent_id_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_doc_idx" ON "_pages_v_version_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_packages_id_idx" ON "_pages_v_rels" USING btree ("packages_id");
  CREATE INDEX "_pages_v_rels_adventures_id_idx" ON "_pages_v_rels" USING btree ("adventures_id");
  CREATE INDEX "_pages_v_rels_holiday_styles_id_idx" ON "_pages_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_pages_v_rels_emirates_id_idx" ON "_pages_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_pages_v_rels_b2b_services_id_idx" ON "_pages_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_pages_v_rels_partners_id_idx" ON "_pages_v_rels" USING btree ("partners_id");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_day_trips_id_idx" ON "_pages_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_pages_v_rels_guides_id_idx" ON "_pages_v_rels" USING btree ("guides_id");
  CREATE INDEX "_pages_v_rels_blog_posts_id_idx" ON "_pages_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_pages_v_rels_testimonials_id_idx" ON "_pages_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_pages_v_rels_faqs_id_idx" ON "_pages_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_emirates_v_blocks_page_hero_buttons_order_idx" ON "_emirates_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_page_hero_buttons_parent_id_idx" ON "_emirates_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_page_hero_order_idx" ON "_emirates_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_page_hero_parent_id_idx" ON "_emirates_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_page_hero_path_idx" ON "_emirates_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_page_hero_image_idx" ON "_emirates_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_emirates_v_blocks_page_hero_video_idx" ON "_emirates_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_emirates_v_blocks_plain_hero_order_idx" ON "_emirates_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_plain_hero_parent_id_idx" ON "_emirates_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_plain_hero_path_idx" ON "_emirates_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_link_cards_cards_order_idx" ON "_emirates_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_link_cards_cards_parent_id_idx" ON "_emirates_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_link_cards_order_idx" ON "_emirates_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_link_cards_parent_id_idx" ON "_emirates_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_link_cards_path_idx" ON "_emirates_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_card_grid_manual_cards_order_idx" ON "_emirates_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_emirates_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_card_grid_manual_cards_image_idx" ON "_emirates_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_emirates_v_blocks_card_grid_order_idx" ON "_emirates_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_card_grid_parent_id_idx" ON "_emirates_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_card_grid_path_idx" ON "_emirates_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_card_grid_emirate_filter_idx" ON "_emirates_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_emirates_v_blocks_package_rows_order_idx" ON "_emirates_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_package_rows_parent_id_idx" ON "_emirates_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_package_rows_path_idx" ON "_emirates_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_steps_steps_order_idx" ON "_emirates_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_steps_steps_parent_id_idx" ON "_emirates_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_steps_order_idx" ON "_emirates_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_steps_parent_id_idx" ON "_emirates_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_steps_path_idx" ON "_emirates_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_key_facts_facts_order_idx" ON "_emirates_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_key_facts_facts_parent_id_idx" ON "_emirates_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_key_facts_order_idx" ON "_emirates_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_key_facts_parent_id_idx" ON "_emirates_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_key_facts_path_idx" ON "_emirates_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_numbered_cards_cards_order_idx" ON "_emirates_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_numbered_cards_cards_parent_id_idx" ON "_emirates_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_numbered_cards_order_idx" ON "_emirates_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_numbered_cards_parent_id_idx" ON "_emirates_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_numbered_cards_path_idx" ON "_emirates_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_logo_grid_order_idx" ON "_emirates_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_logo_grid_parent_id_idx" ON "_emirates_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_logo_grid_path_idx" ON "_emirates_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_testimonials_grid_order_idx" ON "_emirates_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_testimonials_grid_parent_id_idx" ON "_emirates_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_testimonials_grid_path_idx" ON "_emirates_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_blog_list_order_idx" ON "_emirates_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_blog_list_parent_id_idx" ON "_emirates_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_blog_list_path_idx" ON "_emirates_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_faq_groups_order_idx" ON "_emirates_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_faq_groups_parent_id_idx" ON "_emirates_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_faq_groups_path_idx" ON "_emirates_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_enquiry_band_order_idx" ON "_emirates_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_enquiry_band_parent_id_idx" ON "_emirates_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_enquiry_band_path_idx" ON "_emirates_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_contact_cards_cards_order_idx" ON "_emirates_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_contact_cards_cards_parent_id_idx" ON "_emirates_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_contact_cards_order_idx" ON "_emirates_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_contact_cards_parent_id_idx" ON "_emirates_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_contact_cards_path_idx" ON "_emirates_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_rich_text_order_idx" ON "_emirates_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_rich_text_parent_id_idx" ON "_emirates_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_rich_text_path_idx" ON "_emirates_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_form_order_idx" ON "_emirates_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_form_parent_id_idx" ON "_emirates_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_form_path_idx" ON "_emirates_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_adventures_order_idx" ON "_emirates_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_emirates_v_blocks_adventures_parent_id_idx" ON "_emirates_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_emirates_v_blocks_adventures_path_idx" ON "_emirates_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_emirates_v_blocks_adventures_emirate_idx" ON "_emirates_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_emirates_v_parent_idx" ON "_emirates_v" USING btree ("parent_id");
  CREATE INDEX "_emirates_v_version_version_slug_idx" ON "_emirates_v" USING btree ("version_slug");
  CREATE INDEX "_emirates_v_version_version_cover_image_idx" ON "_emirates_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_emirates_v_version_version_cover_video_idx" ON "_emirates_v" USING btree ("version_cover_video_id");
  CREATE INDEX "_emirates_v_version_version_card_image_idx" ON "_emirates_v" USING btree ("version_card_image_id");
  CREATE INDEX "_emirates_v_version_version_story_image_idx" ON "_emirates_v" USING btree ("version_story_image_id");
  CREATE INDEX "_emirates_v_version_meta_version_meta_image_idx" ON "_emirates_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_emirates_v_version_version_updated_at_idx" ON "_emirates_v" USING btree ("version_updated_at");
  CREATE INDEX "_emirates_v_version_version_created_at_idx" ON "_emirates_v" USING btree ("version_created_at");
  CREATE INDEX "_emirates_v_version_version__status_idx" ON "_emirates_v" USING btree ("version__status");
  CREATE INDEX "_emirates_v_created_at_idx" ON "_emirates_v" USING btree ("created_at");
  CREATE INDEX "_emirates_v_updated_at_idx" ON "_emirates_v" USING btree ("updated_at");
  CREATE INDEX "_emirates_v_latest_idx" ON "_emirates_v" USING btree ("latest");
  CREATE INDEX "_emirates_v_rels_order_idx" ON "_emirates_v_rels" USING btree ("order");
  CREATE INDEX "_emirates_v_rels_parent_idx" ON "_emirates_v_rels" USING btree ("parent_id");
  CREATE INDEX "_emirates_v_rels_path_idx" ON "_emirates_v_rels" USING btree ("path");
  CREATE INDEX "_emirates_v_rels_faqs_id_idx" ON "_emirates_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_emirates_v_rels_pages_id_idx" ON "_emirates_v_rels" USING btree ("pages_id");
  CREATE INDEX "_emirates_v_rels_emirates_id_idx" ON "_emirates_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_emirates_v_rels_day_trips_id_idx" ON "_emirates_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_emirates_v_rels_packages_id_idx" ON "_emirates_v_rels" USING btree ("packages_id");
  CREATE INDEX "_emirates_v_rels_holiday_styles_id_idx" ON "_emirates_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_emirates_v_rels_b2b_services_id_idx" ON "_emirates_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_emirates_v_rels_guides_id_idx" ON "_emirates_v_rels" USING btree ("guides_id");
  CREATE INDEX "_emirates_v_rels_blog_posts_id_idx" ON "_emirates_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_emirates_v_rels_partners_id_idx" ON "_emirates_v_rels" USING btree ("partners_id");
  CREATE INDEX "_emirates_v_rels_testimonials_id_idx" ON "_emirates_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_day_trips_v_version_highlights_order_idx" ON "_day_trips_v_version_highlights" USING btree ("_order");
  CREATE INDEX "_day_trips_v_version_highlights_parent_id_idx" ON "_day_trips_v_version_highlights" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_version_included_order_idx" ON "_day_trips_v_version_included" USING btree ("_order");
  CREATE INDEX "_day_trips_v_version_included_parent_id_idx" ON "_day_trips_v_version_included" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_version_gallery_order_idx" ON "_day_trips_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_day_trips_v_version_gallery_parent_id_idx" ON "_day_trips_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_version_gallery_image_idx" ON "_day_trips_v_version_gallery" USING btree ("image_id");
  CREATE INDEX "_day_trips_v_blocks_page_hero_buttons_order_idx" ON "_day_trips_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_page_hero_buttons_parent_id_idx" ON "_day_trips_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_page_hero_order_idx" ON "_day_trips_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_page_hero_parent_id_idx" ON "_day_trips_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_page_hero_path_idx" ON "_day_trips_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_page_hero_image_idx" ON "_day_trips_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_day_trips_v_blocks_page_hero_video_idx" ON "_day_trips_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_day_trips_v_blocks_plain_hero_order_idx" ON "_day_trips_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_plain_hero_parent_id_idx" ON "_day_trips_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_plain_hero_path_idx" ON "_day_trips_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_link_cards_cards_order_idx" ON "_day_trips_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_link_cards_cards_parent_id_idx" ON "_day_trips_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_link_cards_order_idx" ON "_day_trips_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_link_cards_parent_id_idx" ON "_day_trips_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_link_cards_path_idx" ON "_day_trips_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_card_grid_manual_cards_order_idx" ON "_day_trips_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_day_trips_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_card_grid_manual_cards_image_idx" ON "_day_trips_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_day_trips_v_blocks_card_grid_order_idx" ON "_day_trips_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_card_grid_parent_id_idx" ON "_day_trips_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_card_grid_path_idx" ON "_day_trips_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_card_grid_emirate_filter_idx" ON "_day_trips_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_day_trips_v_blocks_package_rows_order_idx" ON "_day_trips_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_package_rows_parent_id_idx" ON "_day_trips_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_package_rows_path_idx" ON "_day_trips_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_steps_steps_order_idx" ON "_day_trips_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_steps_steps_parent_id_idx" ON "_day_trips_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_steps_order_idx" ON "_day_trips_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_steps_parent_id_idx" ON "_day_trips_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_steps_path_idx" ON "_day_trips_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_key_facts_facts_order_idx" ON "_day_trips_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_key_facts_facts_parent_id_idx" ON "_day_trips_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_key_facts_order_idx" ON "_day_trips_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_key_facts_parent_id_idx" ON "_day_trips_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_key_facts_path_idx" ON "_day_trips_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_numbered_cards_cards_order_idx" ON "_day_trips_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_numbered_cards_cards_parent_id_idx" ON "_day_trips_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_numbered_cards_order_idx" ON "_day_trips_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_numbered_cards_parent_id_idx" ON "_day_trips_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_numbered_cards_path_idx" ON "_day_trips_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_logo_grid_order_idx" ON "_day_trips_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_logo_grid_parent_id_idx" ON "_day_trips_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_logo_grid_path_idx" ON "_day_trips_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_testimonials_grid_order_idx" ON "_day_trips_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_testimonials_grid_parent_id_idx" ON "_day_trips_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_testimonials_grid_path_idx" ON "_day_trips_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_blog_list_order_idx" ON "_day_trips_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_blog_list_parent_id_idx" ON "_day_trips_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_blog_list_path_idx" ON "_day_trips_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_faq_groups_order_idx" ON "_day_trips_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_faq_groups_parent_id_idx" ON "_day_trips_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_faq_groups_path_idx" ON "_day_trips_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_enquiry_band_order_idx" ON "_day_trips_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_enquiry_band_parent_id_idx" ON "_day_trips_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_enquiry_band_path_idx" ON "_day_trips_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_contact_cards_cards_order_idx" ON "_day_trips_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_contact_cards_cards_parent_id_idx" ON "_day_trips_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_contact_cards_order_idx" ON "_day_trips_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_contact_cards_parent_id_idx" ON "_day_trips_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_contact_cards_path_idx" ON "_day_trips_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_rich_text_order_idx" ON "_day_trips_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_rich_text_parent_id_idx" ON "_day_trips_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_rich_text_path_idx" ON "_day_trips_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_form_order_idx" ON "_day_trips_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_form_parent_id_idx" ON "_day_trips_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_form_path_idx" ON "_day_trips_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_adventures_order_idx" ON "_day_trips_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_day_trips_v_blocks_adventures_parent_id_idx" ON "_day_trips_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_day_trips_v_blocks_adventures_path_idx" ON "_day_trips_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_day_trips_v_blocks_adventures_emirate_idx" ON "_day_trips_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_day_trips_v_parent_idx" ON "_day_trips_v" USING btree ("parent_id");
  CREATE INDEX "_day_trips_v_version_version_slug_idx" ON "_day_trips_v" USING btree ("version_slug");
  CREATE INDEX "_day_trips_v_version_version_emirate_idx" ON "_day_trips_v" USING btree ("version_emirate_id");
  CREATE INDEX "_day_trips_v_version_version_card_image_idx" ON "_day_trips_v" USING btree ("version_card_image_id");
  CREATE INDEX "_day_trips_v_version_meta_version_meta_image_idx" ON "_day_trips_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_day_trips_v_version_version_updated_at_idx" ON "_day_trips_v" USING btree ("version_updated_at");
  CREATE INDEX "_day_trips_v_version_version_created_at_idx" ON "_day_trips_v" USING btree ("version_created_at");
  CREATE INDEX "_day_trips_v_version_version__status_idx" ON "_day_trips_v" USING btree ("version__status");
  CREATE INDEX "_day_trips_v_created_at_idx" ON "_day_trips_v" USING btree ("created_at");
  CREATE INDEX "_day_trips_v_updated_at_idx" ON "_day_trips_v" USING btree ("updated_at");
  CREATE INDEX "_day_trips_v_latest_idx" ON "_day_trips_v" USING btree ("latest");
  CREATE INDEX "_day_trips_v_rels_order_idx" ON "_day_trips_v_rels" USING btree ("order");
  CREATE INDEX "_day_trips_v_rels_parent_idx" ON "_day_trips_v_rels" USING btree ("parent_id");
  CREATE INDEX "_day_trips_v_rels_path_idx" ON "_day_trips_v_rels" USING btree ("path");
  CREATE INDEX "_day_trips_v_rels_faqs_id_idx" ON "_day_trips_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_day_trips_v_rels_pages_id_idx" ON "_day_trips_v_rels" USING btree ("pages_id");
  CREATE INDEX "_day_trips_v_rels_emirates_id_idx" ON "_day_trips_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_day_trips_v_rels_day_trips_id_idx" ON "_day_trips_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_day_trips_v_rels_packages_id_idx" ON "_day_trips_v_rels" USING btree ("packages_id");
  CREATE INDEX "_day_trips_v_rels_holiday_styles_id_idx" ON "_day_trips_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_day_trips_v_rels_b2b_services_id_idx" ON "_day_trips_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_day_trips_v_rels_guides_id_idx" ON "_day_trips_v_rels" USING btree ("guides_id");
  CREATE INDEX "_day_trips_v_rels_blog_posts_id_idx" ON "_day_trips_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_day_trips_v_rels_partners_id_idx" ON "_day_trips_v_rels" USING btree ("partners_id");
  CREATE INDEX "_day_trips_v_rels_testimonials_id_idx" ON "_day_trips_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_packages_v_version_itinerary_order_idx" ON "_packages_v_version_itinerary" USING btree ("_order");
  CREATE INDEX "_packages_v_version_itinerary_parent_id_idx" ON "_packages_v_version_itinerary" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_version_itinerary_image_idx" ON "_packages_v_version_itinerary" USING btree ("image_id");
  CREATE INDEX "_packages_v_version_included_order_idx" ON "_packages_v_version_included" USING btree ("_order");
  CREATE INDEX "_packages_v_version_included_parent_id_idx" ON "_packages_v_version_included" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_version_shaped_around_you_order_idx" ON "_packages_v_version_shaped_around_you" USING btree ("_order");
  CREATE INDEX "_packages_v_version_shaped_around_you_parent_id_idx" ON "_packages_v_version_shaped_around_you" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_page_hero_buttons_order_idx" ON "_packages_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_page_hero_buttons_parent_id_idx" ON "_packages_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_page_hero_order_idx" ON "_packages_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_page_hero_parent_id_idx" ON "_packages_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_page_hero_path_idx" ON "_packages_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_page_hero_image_idx" ON "_packages_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_packages_v_blocks_page_hero_video_idx" ON "_packages_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_packages_v_blocks_plain_hero_order_idx" ON "_packages_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_plain_hero_parent_id_idx" ON "_packages_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_plain_hero_path_idx" ON "_packages_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_link_cards_cards_order_idx" ON "_packages_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_link_cards_cards_parent_id_idx" ON "_packages_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_link_cards_order_idx" ON "_packages_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_link_cards_parent_id_idx" ON "_packages_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_link_cards_path_idx" ON "_packages_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_card_grid_manual_cards_order_idx" ON "_packages_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_packages_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_card_grid_manual_cards_image_idx" ON "_packages_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_packages_v_blocks_card_grid_order_idx" ON "_packages_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_card_grid_parent_id_idx" ON "_packages_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_card_grid_path_idx" ON "_packages_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_card_grid_emirate_filter_idx" ON "_packages_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_packages_v_blocks_package_rows_order_idx" ON "_packages_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_package_rows_parent_id_idx" ON "_packages_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_package_rows_path_idx" ON "_packages_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_steps_steps_order_idx" ON "_packages_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_steps_steps_parent_id_idx" ON "_packages_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_steps_order_idx" ON "_packages_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_steps_parent_id_idx" ON "_packages_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_steps_path_idx" ON "_packages_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_key_facts_facts_order_idx" ON "_packages_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_key_facts_facts_parent_id_idx" ON "_packages_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_key_facts_order_idx" ON "_packages_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_key_facts_parent_id_idx" ON "_packages_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_key_facts_path_idx" ON "_packages_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_numbered_cards_cards_order_idx" ON "_packages_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_numbered_cards_cards_parent_id_idx" ON "_packages_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_numbered_cards_order_idx" ON "_packages_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_numbered_cards_parent_id_idx" ON "_packages_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_numbered_cards_path_idx" ON "_packages_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_logo_grid_order_idx" ON "_packages_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_logo_grid_parent_id_idx" ON "_packages_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_logo_grid_path_idx" ON "_packages_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_testimonials_grid_order_idx" ON "_packages_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_testimonials_grid_parent_id_idx" ON "_packages_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_testimonials_grid_path_idx" ON "_packages_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_blog_list_order_idx" ON "_packages_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_blog_list_parent_id_idx" ON "_packages_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_blog_list_path_idx" ON "_packages_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_faq_groups_order_idx" ON "_packages_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_faq_groups_parent_id_idx" ON "_packages_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_faq_groups_path_idx" ON "_packages_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_enquiry_band_order_idx" ON "_packages_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_enquiry_band_parent_id_idx" ON "_packages_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_enquiry_band_path_idx" ON "_packages_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_contact_cards_cards_order_idx" ON "_packages_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_contact_cards_cards_parent_id_idx" ON "_packages_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_contact_cards_order_idx" ON "_packages_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_contact_cards_parent_id_idx" ON "_packages_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_contact_cards_path_idx" ON "_packages_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_rich_text_order_idx" ON "_packages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_rich_text_parent_id_idx" ON "_packages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_rich_text_path_idx" ON "_packages_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_form_order_idx" ON "_packages_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_form_parent_id_idx" ON "_packages_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_form_path_idx" ON "_packages_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_adventures_order_idx" ON "_packages_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_packages_v_blocks_adventures_parent_id_idx" ON "_packages_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_packages_v_blocks_adventures_path_idx" ON "_packages_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_packages_v_blocks_adventures_emirate_idx" ON "_packages_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_packages_v_parent_idx" ON "_packages_v" USING btree ("parent_id");
  CREATE INDEX "_packages_v_version_version_slug_idx" ON "_packages_v" USING btree ("version_slug");
  CREATE INDEX "_packages_v_version_version_main_image_idx" ON "_packages_v" USING btree ("version_main_image_id");
  CREATE INDEX "_packages_v_version_version_itinerary_pdf_idx" ON "_packages_v" USING btree ("version_itinerary_pdf_id");
  CREATE INDEX "_packages_v_version_meta_version_meta_image_idx" ON "_packages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_packages_v_version_version_updated_at_idx" ON "_packages_v" USING btree ("version_updated_at");
  CREATE INDEX "_packages_v_version_version_created_at_idx" ON "_packages_v" USING btree ("version_created_at");
  CREATE INDEX "_packages_v_version_version__status_idx" ON "_packages_v" USING btree ("version__status");
  CREATE INDEX "_packages_v_created_at_idx" ON "_packages_v" USING btree ("created_at");
  CREATE INDEX "_packages_v_updated_at_idx" ON "_packages_v" USING btree ("updated_at");
  CREATE INDEX "_packages_v_latest_idx" ON "_packages_v" USING btree ("latest");
  CREATE INDEX "_packages_v_rels_order_idx" ON "_packages_v_rels" USING btree ("order");
  CREATE INDEX "_packages_v_rels_parent_idx" ON "_packages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_packages_v_rels_path_idx" ON "_packages_v_rels" USING btree ("path");
  CREATE INDEX "_packages_v_rels_emirates_id_idx" ON "_packages_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_packages_v_rels_faqs_id_idx" ON "_packages_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_packages_v_rels_pages_id_idx" ON "_packages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_packages_v_rels_day_trips_id_idx" ON "_packages_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_packages_v_rels_packages_id_idx" ON "_packages_v_rels" USING btree ("packages_id");
  CREATE INDEX "_packages_v_rels_holiday_styles_id_idx" ON "_packages_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_packages_v_rels_b2b_services_id_idx" ON "_packages_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_packages_v_rels_guides_id_idx" ON "_packages_v_rels" USING btree ("guides_id");
  CREATE INDEX "_packages_v_rels_blog_posts_id_idx" ON "_packages_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_packages_v_rels_partners_id_idx" ON "_packages_v_rels" USING btree ("partners_id");
  CREATE INDEX "_packages_v_rels_testimonials_id_idx" ON "_packages_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_tickets_v_version_whats_included_order_idx" ON "_tickets_v_version_whats_included" USING btree ("_order");
  CREATE INDEX "_tickets_v_version_whats_included_parent_id_idx" ON "_tickets_v_version_whats_included" USING btree ("_parent_id");
  CREATE INDEX "_tickets_v_version_ticket_types_order_idx" ON "_tickets_v_version_ticket_types" USING btree ("_order");
  CREATE INDEX "_tickets_v_version_ticket_types_parent_id_idx" ON "_tickets_v_version_ticket_types" USING btree ("_parent_id");
  CREATE INDEX "_tickets_v_parent_idx" ON "_tickets_v" USING btree ("parent_id");
  CREATE INDEX "_tickets_v_version_version_emirate_idx" ON "_tickets_v" USING btree ("version_emirate_id");
  CREATE INDEX "_tickets_v_version_version_image_idx" ON "_tickets_v" USING btree ("version_image_id");
  CREATE INDEX "_tickets_v_version_version_updated_at_idx" ON "_tickets_v" USING btree ("version_updated_at");
  CREATE INDEX "_tickets_v_version_version_created_at_idx" ON "_tickets_v" USING btree ("version_created_at");
  CREATE INDEX "_tickets_v_version_version__status_idx" ON "_tickets_v" USING btree ("version__status");
  CREATE INDEX "_tickets_v_created_at_idx" ON "_tickets_v" USING btree ("created_at");
  CREATE INDEX "_tickets_v_updated_at_idx" ON "_tickets_v" USING btree ("updated_at");
  CREATE INDEX "_tickets_v_latest_idx" ON "_tickets_v" USING btree ("latest");
  CREATE INDEX "_holiday_styles_v_version_bespoke_steps_order_idx" ON "_holiday_styles_v_version_bespoke_steps" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_version_bespoke_steps_parent_id_idx" ON "_holiday_styles_v_version_bespoke_steps" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_buttons_order_idx" ON "_holiday_styles_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_buttons_parent_id_idx" ON "_holiday_styles_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_order_idx" ON "_holiday_styles_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_parent_id_idx" ON "_holiday_styles_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_path_idx" ON "_holiday_styles_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_image_idx" ON "_holiday_styles_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_holiday_styles_v_blocks_page_hero_video_idx" ON "_holiday_styles_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_holiday_styles_v_blocks_plain_hero_order_idx" ON "_holiday_styles_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_plain_hero_parent_id_idx" ON "_holiday_styles_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_plain_hero_path_idx" ON "_holiday_styles_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_link_cards_cards_order_idx" ON "_holiday_styles_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_link_cards_cards_parent_id_idx" ON "_holiday_styles_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_link_cards_order_idx" ON "_holiday_styles_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_link_cards_parent_id_idx" ON "_holiday_styles_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_link_cards_path_idx" ON "_holiday_styles_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_manual_cards_order_idx" ON "_holiday_styles_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_holiday_styles_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_manual_cards_image_idx" ON "_holiday_styles_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_order_idx" ON "_holiday_styles_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_parent_id_idx" ON "_holiday_styles_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_path_idx" ON "_holiday_styles_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_card_grid_emirate_filter_idx" ON "_holiday_styles_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_holiday_styles_v_blocks_package_rows_order_idx" ON "_holiday_styles_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_package_rows_parent_id_idx" ON "_holiday_styles_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_package_rows_path_idx" ON "_holiday_styles_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_steps_steps_order_idx" ON "_holiday_styles_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_steps_steps_parent_id_idx" ON "_holiday_styles_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_steps_order_idx" ON "_holiday_styles_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_steps_parent_id_idx" ON "_holiday_styles_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_steps_path_idx" ON "_holiday_styles_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_key_facts_facts_order_idx" ON "_holiday_styles_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_key_facts_facts_parent_id_idx" ON "_holiday_styles_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_key_facts_order_idx" ON "_holiday_styles_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_key_facts_parent_id_idx" ON "_holiday_styles_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_key_facts_path_idx" ON "_holiday_styles_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_numbered_cards_cards_order_idx" ON "_holiday_styles_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_numbered_cards_cards_parent_id_idx" ON "_holiday_styles_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_numbered_cards_order_idx" ON "_holiday_styles_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_numbered_cards_parent_id_idx" ON "_holiday_styles_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_numbered_cards_path_idx" ON "_holiday_styles_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_logo_grid_order_idx" ON "_holiday_styles_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_logo_grid_parent_id_idx" ON "_holiday_styles_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_logo_grid_path_idx" ON "_holiday_styles_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_testimonials_grid_order_idx" ON "_holiday_styles_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_testimonials_grid_parent_id_idx" ON "_holiday_styles_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_testimonials_grid_path_idx" ON "_holiday_styles_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_blog_list_order_idx" ON "_holiday_styles_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_blog_list_parent_id_idx" ON "_holiday_styles_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_blog_list_path_idx" ON "_holiday_styles_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_faq_groups_order_idx" ON "_holiday_styles_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_faq_groups_parent_id_idx" ON "_holiday_styles_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_faq_groups_path_idx" ON "_holiday_styles_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_enquiry_band_order_idx" ON "_holiday_styles_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_enquiry_band_parent_id_idx" ON "_holiday_styles_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_enquiry_band_path_idx" ON "_holiday_styles_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_contact_cards_cards_order_idx" ON "_holiday_styles_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_contact_cards_cards_parent_id_idx" ON "_holiday_styles_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_contact_cards_order_idx" ON "_holiday_styles_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_contact_cards_parent_id_idx" ON "_holiday_styles_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_contact_cards_path_idx" ON "_holiday_styles_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_rich_text_order_idx" ON "_holiday_styles_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_rich_text_parent_id_idx" ON "_holiday_styles_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_rich_text_path_idx" ON "_holiday_styles_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_form_order_idx" ON "_holiday_styles_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_form_parent_id_idx" ON "_holiday_styles_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_form_path_idx" ON "_holiday_styles_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_adventures_order_idx" ON "_holiday_styles_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_holiday_styles_v_blocks_adventures_parent_id_idx" ON "_holiday_styles_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_holiday_styles_v_blocks_adventures_path_idx" ON "_holiday_styles_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_holiday_styles_v_blocks_adventures_emirate_idx" ON "_holiday_styles_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_holiday_styles_v_parent_idx" ON "_holiday_styles_v" USING btree ("parent_id");
  CREATE INDEX "_holiday_styles_v_version_version_slug_idx" ON "_holiday_styles_v" USING btree ("version_slug");
  CREATE INDEX "_holiday_styles_v_version_version_cover_image_idx" ON "_holiday_styles_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_holiday_styles_v_version_meta_version_meta_image_idx" ON "_holiday_styles_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_holiday_styles_v_version_version_updated_at_idx" ON "_holiday_styles_v" USING btree ("version_updated_at");
  CREATE INDEX "_holiday_styles_v_version_version_created_at_idx" ON "_holiday_styles_v" USING btree ("version_created_at");
  CREATE INDEX "_holiday_styles_v_version_version__status_idx" ON "_holiday_styles_v" USING btree ("version__status");
  CREATE INDEX "_holiday_styles_v_created_at_idx" ON "_holiday_styles_v" USING btree ("created_at");
  CREATE INDEX "_holiday_styles_v_updated_at_idx" ON "_holiday_styles_v" USING btree ("updated_at");
  CREATE INDEX "_holiday_styles_v_latest_idx" ON "_holiday_styles_v" USING btree ("latest");
  CREATE INDEX "_holiday_styles_v_rels_order_idx" ON "_holiday_styles_v_rels" USING btree ("order");
  CREATE INDEX "_holiday_styles_v_rels_parent_idx" ON "_holiday_styles_v_rels" USING btree ("parent_id");
  CREATE INDEX "_holiday_styles_v_rels_path_idx" ON "_holiday_styles_v_rels" USING btree ("path");
  CREATE INDEX "_holiday_styles_v_rels_destinations_id_idx" ON "_holiday_styles_v_rels" USING btree ("destinations_id");
  CREATE INDEX "_holiday_styles_v_rels_pages_id_idx" ON "_holiday_styles_v_rels" USING btree ("pages_id");
  CREATE INDEX "_holiday_styles_v_rels_emirates_id_idx" ON "_holiday_styles_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_holiday_styles_v_rels_day_trips_id_idx" ON "_holiday_styles_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_holiday_styles_v_rels_packages_id_idx" ON "_holiday_styles_v_rels" USING btree ("packages_id");
  CREATE INDEX "_holiday_styles_v_rels_holiday_styles_id_idx" ON "_holiday_styles_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_holiday_styles_v_rels_b2b_services_id_idx" ON "_holiday_styles_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_holiday_styles_v_rels_guides_id_idx" ON "_holiday_styles_v_rels" USING btree ("guides_id");
  CREATE INDEX "_holiday_styles_v_rels_blog_posts_id_idx" ON "_holiday_styles_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_holiday_styles_v_rels_partners_id_idx" ON "_holiday_styles_v_rels" USING btree ("partners_id");
  CREATE INDEX "_holiday_styles_v_rels_testimonials_id_idx" ON "_holiday_styles_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_holiday_styles_v_rels_faqs_id_idx" ON "_holiday_styles_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_destinations_v_version_included_order_idx" ON "_destinations_v_version_included" USING btree ("_order");
  CREATE INDEX "_destinations_v_version_included_parent_id_idx" ON "_destinations_v_version_included" USING btree ("_parent_id");
  CREATE INDEX "_destinations_v_parent_idx" ON "_destinations_v" USING btree ("parent_id");
  CREATE INDEX "_destinations_v_version_version_image_idx" ON "_destinations_v" USING btree ("version_image_id");
  CREATE INDEX "_destinations_v_version_version_updated_at_idx" ON "_destinations_v" USING btree ("version_updated_at");
  CREATE INDEX "_destinations_v_version_version_created_at_idx" ON "_destinations_v" USING btree ("version_created_at");
  CREATE INDEX "_destinations_v_version_version__status_idx" ON "_destinations_v" USING btree ("version__status");
  CREATE INDEX "_destinations_v_created_at_idx" ON "_destinations_v" USING btree ("created_at");
  CREATE INDEX "_destinations_v_updated_at_idx" ON "_destinations_v" USING btree ("updated_at");
  CREATE INDEX "_destinations_v_latest_idx" ON "_destinations_v" USING btree ("latest");
  CREATE INDEX "_b2b_services_v_version_what_we_handle_order_idx" ON "_b2b_services_v_version_what_we_handle" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_version_what_we_handle_parent_id_idx" ON "_b2b_services_v_version_what_we_handle" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_buttons_order_idx" ON "_b2b_services_v_blocks_page_hero_buttons" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_buttons_parent_id_idx" ON "_b2b_services_v_blocks_page_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_order_idx" ON "_b2b_services_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_parent_id_idx" ON "_b2b_services_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_path_idx" ON "_b2b_services_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_image_idx" ON "_b2b_services_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_b2b_services_v_blocks_page_hero_video_idx" ON "_b2b_services_v_blocks_page_hero" USING btree ("video_id");
  CREATE INDEX "_b2b_services_v_blocks_plain_hero_order_idx" ON "_b2b_services_v_blocks_plain_hero" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_plain_hero_parent_id_idx" ON "_b2b_services_v_blocks_plain_hero" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_plain_hero_path_idx" ON "_b2b_services_v_blocks_plain_hero" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_link_cards_cards_order_idx" ON "_b2b_services_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_link_cards_cards_parent_id_idx" ON "_b2b_services_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_link_cards_order_idx" ON "_b2b_services_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_link_cards_parent_id_idx" ON "_b2b_services_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_link_cards_path_idx" ON "_b2b_services_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_manual_cards_order_idx" ON "_b2b_services_v_blocks_card_grid_manual_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_manual_cards_parent_id_idx" ON "_b2b_services_v_blocks_card_grid_manual_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_manual_cards_image_idx" ON "_b2b_services_v_blocks_card_grid_manual_cards" USING btree ("image_id");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_order_idx" ON "_b2b_services_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_parent_id_idx" ON "_b2b_services_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_path_idx" ON "_b2b_services_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_card_grid_emirate_filter_idx" ON "_b2b_services_v_blocks_card_grid" USING btree ("emirate_filter_id");
  CREATE INDEX "_b2b_services_v_blocks_package_rows_order_idx" ON "_b2b_services_v_blocks_package_rows" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_package_rows_parent_id_idx" ON "_b2b_services_v_blocks_package_rows" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_package_rows_path_idx" ON "_b2b_services_v_blocks_package_rows" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_steps_steps_order_idx" ON "_b2b_services_v_blocks_steps_steps" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_steps_steps_parent_id_idx" ON "_b2b_services_v_blocks_steps_steps" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_steps_order_idx" ON "_b2b_services_v_blocks_steps" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_steps_parent_id_idx" ON "_b2b_services_v_blocks_steps" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_steps_path_idx" ON "_b2b_services_v_blocks_steps" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_key_facts_facts_order_idx" ON "_b2b_services_v_blocks_key_facts_facts" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_key_facts_facts_parent_id_idx" ON "_b2b_services_v_blocks_key_facts_facts" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_key_facts_order_idx" ON "_b2b_services_v_blocks_key_facts" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_key_facts_parent_id_idx" ON "_b2b_services_v_blocks_key_facts" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_key_facts_path_idx" ON "_b2b_services_v_blocks_key_facts" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_numbered_cards_cards_order_idx" ON "_b2b_services_v_blocks_numbered_cards_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_numbered_cards_cards_parent_id_idx" ON "_b2b_services_v_blocks_numbered_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_numbered_cards_order_idx" ON "_b2b_services_v_blocks_numbered_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_numbered_cards_parent_id_idx" ON "_b2b_services_v_blocks_numbered_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_numbered_cards_path_idx" ON "_b2b_services_v_blocks_numbered_cards" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_logo_grid_order_idx" ON "_b2b_services_v_blocks_logo_grid" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_logo_grid_parent_id_idx" ON "_b2b_services_v_blocks_logo_grid" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_logo_grid_path_idx" ON "_b2b_services_v_blocks_logo_grid" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_testimonials_grid_order_idx" ON "_b2b_services_v_blocks_testimonials_grid" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_testimonials_grid_parent_id_idx" ON "_b2b_services_v_blocks_testimonials_grid" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_testimonials_grid_path_idx" ON "_b2b_services_v_blocks_testimonials_grid" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_blog_list_order_idx" ON "_b2b_services_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_blog_list_parent_id_idx" ON "_b2b_services_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_blog_list_path_idx" ON "_b2b_services_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_faq_groups_order_idx" ON "_b2b_services_v_blocks_faq_groups" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_faq_groups_parent_id_idx" ON "_b2b_services_v_blocks_faq_groups" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_faq_groups_path_idx" ON "_b2b_services_v_blocks_faq_groups" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_enquiry_band_order_idx" ON "_b2b_services_v_blocks_enquiry_band" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_enquiry_band_parent_id_idx" ON "_b2b_services_v_blocks_enquiry_band" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_enquiry_band_path_idx" ON "_b2b_services_v_blocks_enquiry_band" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_contact_cards_cards_order_idx" ON "_b2b_services_v_blocks_contact_cards_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_contact_cards_cards_parent_id_idx" ON "_b2b_services_v_blocks_contact_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_contact_cards_order_idx" ON "_b2b_services_v_blocks_contact_cards" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_contact_cards_parent_id_idx" ON "_b2b_services_v_blocks_contact_cards" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_contact_cards_path_idx" ON "_b2b_services_v_blocks_contact_cards" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_rich_text_order_idx" ON "_b2b_services_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_rich_text_parent_id_idx" ON "_b2b_services_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_rich_text_path_idx" ON "_b2b_services_v_blocks_rich_text" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_form_order_idx" ON "_b2b_services_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_form_parent_id_idx" ON "_b2b_services_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_form_path_idx" ON "_b2b_services_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_adventures_order_idx" ON "_b2b_services_v_blocks_adventures" USING btree ("_order");
  CREATE INDEX "_b2b_services_v_blocks_adventures_parent_id_idx" ON "_b2b_services_v_blocks_adventures" USING btree ("_parent_id");
  CREATE INDEX "_b2b_services_v_blocks_adventures_path_idx" ON "_b2b_services_v_blocks_adventures" USING btree ("_path");
  CREATE INDEX "_b2b_services_v_blocks_adventures_emirate_idx" ON "_b2b_services_v_blocks_adventures" USING btree ("emirate_id");
  CREATE INDEX "_b2b_services_v_parent_idx" ON "_b2b_services_v" USING btree ("parent_id");
  CREATE INDEX "_b2b_services_v_version_version_slug_idx" ON "_b2b_services_v" USING btree ("version_slug");
  CREATE INDEX "_b2b_services_v_version_version_cover_image_idx" ON "_b2b_services_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_b2b_services_v_version_version_section_image_idx" ON "_b2b_services_v" USING btree ("version_section_image_id");
  CREATE INDEX "_b2b_services_v_version_meta_version_meta_image_idx" ON "_b2b_services_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_b2b_services_v_version_version_updated_at_idx" ON "_b2b_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_b2b_services_v_version_version_created_at_idx" ON "_b2b_services_v" USING btree ("version_created_at");
  CREATE INDEX "_b2b_services_v_version_version__status_idx" ON "_b2b_services_v" USING btree ("version__status");
  CREATE INDEX "_b2b_services_v_created_at_idx" ON "_b2b_services_v" USING btree ("created_at");
  CREATE INDEX "_b2b_services_v_updated_at_idx" ON "_b2b_services_v" USING btree ("updated_at");
  CREATE INDEX "_b2b_services_v_latest_idx" ON "_b2b_services_v" USING btree ("latest");
  CREATE INDEX "_b2b_services_v_rels_order_idx" ON "_b2b_services_v_rels" USING btree ("order");
  CREATE INDEX "_b2b_services_v_rels_parent_idx" ON "_b2b_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_b2b_services_v_rels_path_idx" ON "_b2b_services_v_rels" USING btree ("path");
  CREATE INDEX "_b2b_services_v_rels_pages_id_idx" ON "_b2b_services_v_rels" USING btree ("pages_id");
  CREATE INDEX "_b2b_services_v_rels_emirates_id_idx" ON "_b2b_services_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_b2b_services_v_rels_day_trips_id_idx" ON "_b2b_services_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_b2b_services_v_rels_packages_id_idx" ON "_b2b_services_v_rels" USING btree ("packages_id");
  CREATE INDEX "_b2b_services_v_rels_holiday_styles_id_idx" ON "_b2b_services_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_b2b_services_v_rels_b2b_services_id_idx" ON "_b2b_services_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_b2b_services_v_rels_guides_id_idx" ON "_b2b_services_v_rels" USING btree ("guides_id");
  CREATE INDEX "_b2b_services_v_rels_blog_posts_id_idx" ON "_b2b_services_v_rels" USING btree ("blog_posts_id");
  CREATE INDEX "_b2b_services_v_rels_partners_id_idx" ON "_b2b_services_v_rels" USING btree ("partners_id");
  CREATE INDEX "_b2b_services_v_rels_testimonials_id_idx" ON "_b2b_services_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_b2b_services_v_rels_faqs_id_idx" ON "_b2b_services_v_rels" USING btree ("faqs_id");
  CREATE INDEX "_adventures_v_parent_idx" ON "_adventures_v" USING btree ("parent_id");
  CREATE INDEX "_adventures_v_version_version_emirate_idx" ON "_adventures_v" USING btree ("version_emirate_id");
  CREATE INDEX "_adventures_v_version_version_portrait_image_idx" ON "_adventures_v" USING btree ("version_portrait_image_id");
  CREATE INDEX "_adventures_v_version_version_hover_video_idx" ON "_adventures_v" USING btree ("version_hover_video_id");
  CREATE INDEX "_adventures_v_version_version_updated_at_idx" ON "_adventures_v" USING btree ("version_updated_at");
  CREATE INDEX "_adventures_v_version_version_created_at_idx" ON "_adventures_v" USING btree ("version_created_at");
  CREATE INDEX "_adventures_v_version_version__status_idx" ON "_adventures_v" USING btree ("version__status");
  CREATE INDEX "_adventures_v_created_at_idx" ON "_adventures_v" USING btree ("created_at");
  CREATE INDEX "_adventures_v_updated_at_idx" ON "_adventures_v" USING btree ("updated_at");
  CREATE INDEX "_adventures_v_latest_idx" ON "_adventures_v" USING btree ("latest");
  CREATE INDEX "_partners_v_parent_idx" ON "_partners_v" USING btree ("parent_id");
  CREATE INDEX "_partners_v_version_version_logo_idx" ON "_partners_v" USING btree ("version_logo_id");
  CREATE INDEX "_partners_v_version_version_updated_at_idx" ON "_partners_v" USING btree ("version_updated_at");
  CREATE INDEX "_partners_v_version_version_created_at_idx" ON "_partners_v" USING btree ("version_created_at");
  CREATE INDEX "_partners_v_version_version__status_idx" ON "_partners_v" USING btree ("version__status");
  CREATE INDEX "_partners_v_created_at_idx" ON "_partners_v" USING btree ("created_at");
  CREATE INDEX "_partners_v_updated_at_idx" ON "_partners_v" USING btree ("updated_at");
  CREATE INDEX "_partners_v_latest_idx" ON "_partners_v" USING btree ("latest");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_version_version__status_idx" ON "_testimonials_v" USING btree ("version__status");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "_testimonials_v_latest_idx" ON "_testimonials_v" USING btree ("latest");
  CREATE INDEX "_testimonials_v_rels_order_idx" ON "_testimonials_v_rels" USING btree ("order");
  CREATE INDEX "_testimonials_v_rels_parent_idx" ON "_testimonials_v_rels" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_rels_path_idx" ON "_testimonials_v_rels" USING btree ("path");
  CREATE INDEX "_testimonials_v_rels_emirates_id_idx" ON "_testimonials_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_testimonials_v_rels_day_trips_id_idx" ON "_testimonials_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_testimonials_v_rels_packages_id_idx" ON "_testimonials_v_rels" USING btree ("packages_id");
  CREATE INDEX "_testimonials_v_rels_holiday_styles_id_idx" ON "_testimonials_v_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "_testimonials_v_rels_b2b_services_id_idx" ON "_testimonials_v_rels" USING btree ("b2b_services_id");
  CREATE INDEX "_guides_v_parent_idx" ON "_guides_v" USING btree ("parent_id");
  CREATE INDEX "_guides_v_version_version_slug_idx" ON "_guides_v" USING btree ("version_slug");
  CREATE INDEX "_guides_v_version_version_cover_image_idx" ON "_guides_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_guides_v_version_version_author_idx" ON "_guides_v" USING btree ("version_author_id");
  CREATE INDEX "_guides_v_version_meta_version_meta_image_idx" ON "_guides_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_guides_v_version_version_updated_at_idx" ON "_guides_v" USING btree ("version_updated_at");
  CREATE INDEX "_guides_v_version_version_created_at_idx" ON "_guides_v" USING btree ("version_created_at");
  CREATE INDEX "_guides_v_version_version__status_idx" ON "_guides_v" USING btree ("version__status");
  CREATE INDEX "_guides_v_created_at_idx" ON "_guides_v" USING btree ("created_at");
  CREATE INDEX "_guides_v_updated_at_idx" ON "_guides_v" USING btree ("updated_at");
  CREATE INDEX "_guides_v_latest_idx" ON "_guides_v" USING btree ("latest");
  CREATE INDEX "_guides_v_rels_order_idx" ON "_guides_v_rels" USING btree ("order");
  CREATE INDEX "_guides_v_rels_parent_idx" ON "_guides_v_rels" USING btree ("parent_id");
  CREATE INDEX "_guides_v_rels_path_idx" ON "_guides_v_rels" USING btree ("path");
  CREATE INDEX "_guides_v_rels_emirates_id_idx" ON "_guides_v_rels" USING btree ("emirates_id");
  CREATE INDEX "_guides_v_rels_day_trips_id_idx" ON "_guides_v_rels" USING btree ("day_trips_id");
  CREATE INDEX "_guides_v_rels_packages_id_idx" ON "_guides_v_rels" USING btree ("packages_id");
  CREATE INDEX "_guides_v_rels_destinations_id_idx" ON "_guides_v_rels" USING btree ("destinations_id");
  CREATE INDEX "_blog_posts_v_parent_idx" ON "_blog_posts_v" USING btree ("parent_id");
  CREATE INDEX "_blog_posts_v_version_version_slug_idx" ON "_blog_posts_v" USING btree ("version_slug");
  CREATE INDEX "_blog_posts_v_version_version_cover_image_idx" ON "_blog_posts_v" USING btree ("version_cover_image_id");
  CREATE INDEX "_blog_posts_v_version_version_author_idx" ON "_blog_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_blog_posts_v_version_meta_version_meta_image_idx" ON "_blog_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_blog_posts_v_version_version_updated_at_idx" ON "_blog_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_blog_posts_v_version_version_created_at_idx" ON "_blog_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_blog_posts_v_version_version__status_idx" ON "_blog_posts_v" USING btree ("version__status");
  CREATE INDEX "_blog_posts_v_created_at_idx" ON "_blog_posts_v" USING btree ("created_at");
  CREATE INDEX "_blog_posts_v_updated_at_idx" ON "_blog_posts_v" USING btree ("updated_at");
  CREATE INDEX "_blog_posts_v_latest_idx" ON "_blog_posts_v" USING btree ("latest");
  CREATE INDEX "_faqs_v_parent_idx" ON "_faqs_v" USING btree ("parent_id");
  CREATE INDEX "_faqs_v_version_version_updated_at_idx" ON "_faqs_v" USING btree ("version_updated_at");
  CREATE INDEX "_faqs_v_version_version_created_at_idx" ON "_faqs_v" USING btree ("version_created_at");
  CREATE INDEX "_faqs_v_version_version__status_idx" ON "_faqs_v" USING btree ("version__status");
  CREATE INDEX "_faqs_v_created_at_idx" ON "_faqs_v" USING btree ("created_at");
  CREATE INDEX "_faqs_v_updated_at_idx" ON "_faqs_v" USING btree ("updated_at");
  CREATE INDEX "_faqs_v_latest_idx" ON "_faqs_v" USING btree ("latest");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_emirates_id_idx" ON "redirects_rels" USING btree ("emirates_id");
  CREATE INDEX "redirects_rels_day_trips_id_idx" ON "redirects_rels" USING btree ("day_trips_id");
  CREATE INDEX "redirects_rels_packages_id_idx" ON "redirects_rels" USING btree ("packages_id");
  CREATE INDEX "redirects_rels_holiday_styles_id_idx" ON "redirects_rels" USING btree ("holiday_styles_id");
  CREATE INDEX "redirects_rels_b2b_services_id_idx" ON "redirects_rels" USING btree ("b2b_services_id");
  CREATE INDEX "redirects_rels_guides_id_idx" ON "redirects_rels" USING btree ("guides_id");
  CREATE INDEX "redirects_rels_blog_posts_id_idx" ON "redirects_rels" USING btree ("blog_posts_id");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "emirates" ADD CONSTRAINT "emirates_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "day_trips" ADD CONSTRAINT "day_trips_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "packages" ADD CONSTRAINT "packages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "holiday_styles" ADD CONSTRAINT "holiday_styles_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "b2b_services" ADD CONSTRAINT "b2b_services_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "guides" ADD CONSTRAINT "guides_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "emirates_meta_meta_image_idx" ON "emirates" USING btree ("meta_image_id");
  CREATE INDEX "emirates__status_idx" ON "emirates" USING btree ("_status");
  CREATE INDEX "day_trips_meta_meta_image_idx" ON "day_trips" USING btree ("meta_image_id");
  CREATE INDEX "day_trips__status_idx" ON "day_trips" USING btree ("_status");
  CREATE INDEX "packages_meta_meta_image_idx" ON "packages" USING btree ("meta_image_id");
  CREATE INDEX "packages__status_idx" ON "packages" USING btree ("_status");
  CREATE INDEX "tickets__status_idx" ON "tickets" USING btree ("_status");
  CREATE INDEX "holiday_styles_meta_meta_image_idx" ON "holiday_styles" USING btree ("meta_image_id");
  CREATE INDEX "holiday_styles__status_idx" ON "holiday_styles" USING btree ("_status");
  CREATE INDEX "destinations__status_idx" ON "destinations" USING btree ("_status");
  CREATE INDEX "b2b_services_meta_meta_image_idx" ON "b2b_services" USING btree ("meta_image_id");
  CREATE INDEX "b2b_services__status_idx" ON "b2b_services" USING btree ("_status");
  CREATE INDEX "adventures__status_idx" ON "adventures" USING btree ("_status");
  CREATE INDEX "partners__status_idx" ON "partners" USING btree ("_status");
  CREATE INDEX "testimonials__status_idx" ON "testimonials" USING btree ("_status");
  CREATE INDEX "guides_meta_meta_image_idx" ON "guides" USING btree ("meta_image_id");
  CREATE INDEX "guides__status_idx" ON "guides" USING btree ("_status");
  CREATE INDEX "blog_posts_meta_meta_image_idx" ON "blog_posts" USING btree ("meta_image_id");
  CREATE INDEX "blog_posts__status_idx" ON "blog_posts" USING btree ("_status");
  CREATE INDEX "faqs__status_idx" ON "faqs" USING btree ("_status");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_pages_v_blocks_hero_slider_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_plan_bar_date_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_plan_bar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_things_to_do_moods" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_things_to_do" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_packages_stack" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_adventures_rail" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_holiday_styles_filter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_film_chapters_chapters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_film_chapters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_emirates_rail" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_spin_compass" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_season_campaign_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_season_campaign" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_b2b_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_partners_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_moments_wall_photos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_moments_wall" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_guides_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ed_txt_img_v_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ed_txt_img_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_version_breadcrumbs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_emirates_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_version_highlights" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_version_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_version_gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_day_trips_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_version_itinerary" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_version_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_version_shaped_around_you" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_packages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tickets_v_version_whats_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tickets_v_version_ticket_types" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_tickets_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_version_bespoke_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_holiday_styles_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_destinations_v_version_included" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_destinations_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_version_what_we_handle" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_page_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_page_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_plain_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_link_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_card_grid_manual_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_package_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_steps_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_key_facts_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_key_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_numbered_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_numbered_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_logo_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_testimonials_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_blog_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_faq_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_enquiry_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_contact_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_contact_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_rich_text" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_blocks_adventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_b2b_services_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_adventures_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_partners_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testimonials_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testimonials_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_guides_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_blog_posts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_faqs_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "redirects" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "redirects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs_log" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_jobs" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_pages_v_blocks_hero_slider_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_slider" CASCADE;
  DROP TABLE "_pages_v_blocks_plan_bar_date_options" CASCADE;
  DROP TABLE "_pages_v_blocks_plan_bar" CASCADE;
  DROP TABLE "_pages_v_blocks_things_to_do_moods_items" CASCADE;
  DROP TABLE "_pages_v_blocks_things_to_do_moods" CASCADE;
  DROP TABLE "_pages_v_blocks_things_to_do" CASCADE;
  DROP TABLE "_pages_v_blocks_packages_stack" CASCADE;
  DROP TABLE "_pages_v_blocks_adventures_rail" CASCADE;
  DROP TABLE "_pages_v_blocks_holiday_styles_filter" CASCADE;
  DROP TABLE "_pages_v_blocks_film_chapters_chapters" CASCADE;
  DROP TABLE "_pages_v_blocks_film_chapters" CASCADE;
  DROP TABLE "_pages_v_blocks_statement" CASCADE;
  DROP TABLE "_pages_v_blocks_emirates_rail" CASCADE;
  DROP TABLE "_pages_v_blocks_spin_compass" CASCADE;
  DROP TABLE "_pages_v_blocks_season_campaign_quick_links" CASCADE;
  DROP TABLE "_pages_v_blocks_season_campaign" CASCADE;
  DROP TABLE "_pages_v_blocks_b2b_accordion" CASCADE;
  DROP TABLE "_pages_v_blocks_partners_strip" CASCADE;
  DROP TABLE "_pages_v_blocks_moments_wall_photos" CASCADE;
  DROP TABLE "_pages_v_blocks_moments_wall" CASCADE;
  DROP TABLE "_pages_v_blocks_guides_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_rows_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_link_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_package_rows" CASCADE;
  DROP TABLE "_ed_txt_img_v_list" CASCADE;
  DROP TABLE "_ed_txt_img_v" CASCADE;
  DROP TABLE "_pages_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_key_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_blog_list" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_form" CASCADE;
  DROP TABLE "_pages_v_blocks_adventures" CASCADE;
  DROP TABLE "_pages_v_version_breadcrumbs" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "_emirates_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_emirates_v_blocks_page_hero" CASCADE;
  DROP TABLE "_emirates_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_emirates_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_link_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_card_grid" CASCADE;
  DROP TABLE "_emirates_v_blocks_package_rows" CASCADE;
  DROP TABLE "_emirates_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_emirates_v_blocks_steps" CASCADE;
  DROP TABLE "_emirates_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_emirates_v_blocks_key_facts" CASCADE;
  DROP TABLE "_emirates_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_emirates_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_emirates_v_blocks_blog_list" CASCADE;
  DROP TABLE "_emirates_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_emirates_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_emirates_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_emirates_v_blocks_rich_text" CASCADE;
  DROP TABLE "_emirates_v_blocks_form" CASCADE;
  DROP TABLE "_emirates_v_blocks_adventures" CASCADE;
  DROP TABLE "_emirates_v" CASCADE;
  DROP TABLE "_emirates_v_rels" CASCADE;
  DROP TABLE "_day_trips_v_version_highlights" CASCADE;
  DROP TABLE "_day_trips_v_version_included" CASCADE;
  DROP TABLE "_day_trips_v_version_gallery" CASCADE;
  DROP TABLE "_day_trips_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_day_trips_v_blocks_page_hero" CASCADE;
  DROP TABLE "_day_trips_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_day_trips_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_link_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_card_grid" CASCADE;
  DROP TABLE "_day_trips_v_blocks_package_rows" CASCADE;
  DROP TABLE "_day_trips_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_day_trips_v_blocks_steps" CASCADE;
  DROP TABLE "_day_trips_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_day_trips_v_blocks_key_facts" CASCADE;
  DROP TABLE "_day_trips_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_day_trips_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_day_trips_v_blocks_blog_list" CASCADE;
  DROP TABLE "_day_trips_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_day_trips_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_day_trips_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_day_trips_v_blocks_rich_text" CASCADE;
  DROP TABLE "_day_trips_v_blocks_form" CASCADE;
  DROP TABLE "_day_trips_v_blocks_adventures" CASCADE;
  DROP TABLE "_day_trips_v" CASCADE;
  DROP TABLE "_day_trips_v_rels" CASCADE;
  DROP TABLE "_packages_v_version_itinerary" CASCADE;
  DROP TABLE "_packages_v_version_included" CASCADE;
  DROP TABLE "_packages_v_version_shaped_around_you" CASCADE;
  DROP TABLE "_packages_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_packages_v_blocks_page_hero" CASCADE;
  DROP TABLE "_packages_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_packages_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_link_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_card_grid" CASCADE;
  DROP TABLE "_packages_v_blocks_package_rows" CASCADE;
  DROP TABLE "_packages_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_packages_v_blocks_steps" CASCADE;
  DROP TABLE "_packages_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_packages_v_blocks_key_facts" CASCADE;
  DROP TABLE "_packages_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_packages_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_packages_v_blocks_blog_list" CASCADE;
  DROP TABLE "_packages_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_packages_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_packages_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_packages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_packages_v_blocks_form" CASCADE;
  DROP TABLE "_packages_v_blocks_adventures" CASCADE;
  DROP TABLE "_packages_v" CASCADE;
  DROP TABLE "_packages_v_rels" CASCADE;
  DROP TABLE "_tickets_v_version_whats_included" CASCADE;
  DROP TABLE "_tickets_v_version_ticket_types" CASCADE;
  DROP TABLE "_tickets_v" CASCADE;
  DROP TABLE "_holiday_styles_v_version_bespoke_steps" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_page_hero" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_link_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_card_grid" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_package_rows" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_steps" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_key_facts" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_blog_list" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_rich_text" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_form" CASCADE;
  DROP TABLE "_holiday_styles_v_blocks_adventures" CASCADE;
  DROP TABLE "_holiday_styles_v" CASCADE;
  DROP TABLE "_holiday_styles_v_rels" CASCADE;
  DROP TABLE "_destinations_v_version_included" CASCADE;
  DROP TABLE "_destinations_v" CASCADE;
  DROP TABLE "_b2b_services_v_version_what_we_handle" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_page_hero_buttons" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_page_hero" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_plain_hero" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_link_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_card_grid_manual_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_card_grid" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_package_rows" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_steps_steps" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_steps" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_key_facts_facts" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_key_facts" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_numbered_cards_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_numbered_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_logo_grid" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_testimonials_grid" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_blog_list" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_faq_groups" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_enquiry_band" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_contact_cards_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_contact_cards" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_rich_text" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_form" CASCADE;
  DROP TABLE "_b2b_services_v_blocks_adventures" CASCADE;
  DROP TABLE "_b2b_services_v" CASCADE;
  DROP TABLE "_b2b_services_v_rels" CASCADE;
  DROP TABLE "_adventures_v" CASCADE;
  DROP TABLE "_partners_v" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "_testimonials_v_rels" CASCADE;
  DROP TABLE "_guides_v" CASCADE;
  DROP TABLE "_guides_v_rels" CASCADE;
  DROP TABLE "_blog_posts_v" CASCADE;
  DROP TABLE "_faqs_v" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  ALTER TABLE "pages" DROP CONSTRAINT "pages_meta_image_id_media_id_fk";
  
  ALTER TABLE "emirates" DROP CONSTRAINT "emirates_meta_image_id_media_id_fk";
  
  ALTER TABLE "day_trips" DROP CONSTRAINT "day_trips_meta_image_id_media_id_fk";
  
  ALTER TABLE "packages" DROP CONSTRAINT "packages_meta_image_id_media_id_fk";
  
  ALTER TABLE "holiday_styles" DROP CONSTRAINT "holiday_styles_meta_image_id_media_id_fk";
  
  ALTER TABLE "b2b_services" DROP CONSTRAINT "b2b_services_meta_image_id_media_id_fk";
  
  ALTER TABLE "guides" DROP CONSTRAINT "guides_meta_image_id_media_id_fk";
  
  ALTER TABLE "blog_posts" DROP CONSTRAINT "blog_posts_meta_image_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_redirects_fk";
  
  DROP INDEX "pages_meta_meta_image_idx";
  DROP INDEX "pages__status_idx";
  DROP INDEX "emirates_meta_meta_image_idx";
  DROP INDEX "emirates__status_idx";
  DROP INDEX "day_trips_meta_meta_image_idx";
  DROP INDEX "day_trips__status_idx";
  DROP INDEX "packages_meta_meta_image_idx";
  DROP INDEX "packages__status_idx";
  DROP INDEX "tickets__status_idx";
  DROP INDEX "holiday_styles_meta_meta_image_idx";
  DROP INDEX "holiday_styles__status_idx";
  DROP INDEX "destinations__status_idx";
  DROP INDEX "b2b_services_meta_meta_image_idx";
  DROP INDEX "b2b_services__status_idx";
  DROP INDEX "adventures__status_idx";
  DROP INDEX "partners__status_idx";
  DROP INDEX "testimonials__status_idx";
  DROP INDEX "guides_meta_meta_image_idx";
  DROP INDEX "guides__status_idx";
  DROP INDEX "blog_posts_meta_meta_image_idx";
  DROP INDEX "blog_posts__status_idx";
  DROP INDEX "faqs__status_idx";
  DROP INDEX "payload_locked_documents_rels_redirects_id_idx";
  ALTER TABLE "pages_blocks_hero_slider_slides" ALTER COLUMN "location_label" SET NOT NULL;
  ALTER TABLE "pages_blocks_hero_slider_slides" ALTER COLUMN "headline" SET NOT NULL;
  ALTER TABLE "pages_blocks_hero_slider_slides" ALTER COLUMN "fallback_image_id" SET NOT NULL;
  ALTER TABLE "pages_blocks_plan_bar_date_options" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "pages_blocks_things_to_do_moods_items" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_things_to_do_moods" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "pages_blocks_things_to_do_moods" ALTER COLUMN "icon_key" SET NOT NULL;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ALTER COLUMN "place" SET NOT NULL;
  ALTER TABLE "pages_blocks_film_chapters_chapters" ALTER COLUMN "poster_id" SET NOT NULL;
  ALTER TABLE "pages_blocks_season_campaign_quick_links" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "pages_blocks_season_campaign_quick_links" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "pages_blocks_moments_wall_photos" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "pages_blocks_moments_wall_photos" ALTER COLUMN "caption" SET NOT NULL;
  ALTER TABLE "pages_blocks_contact_rows_rows" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_contact_rows_rows" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "pages_blocks_contact_rows_rows" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "pages_blocks_page_hero_buttons" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "pages_blocks_page_hero" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "pages_blocks_page_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_plain_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_card_grid" ALTER COLUMN "source" SET NOT NULL;
  ALTER TABLE "ed_txt_img_list" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "ed_txt_img" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "pages_blocks_steps_steps" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "pages_blocks_steps_steps" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "pages_blocks_steps" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "pages_blocks_key_facts_facts" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "pages_blocks_key_facts_facts" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "pages_blocks_numbered_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_numbered_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "pages_blocks_enquiry_band" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "pages_blocks_contact_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages_blocks_contact_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "pages_blocks_form" ALTER COLUMN "form_type" SET NOT NULL;
  ALTER TABLE "pages" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "pages" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "emirates_blocks_page_hero_buttons" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "emirates_blocks_page_hero" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "emirates_blocks_page_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "emirates_blocks_plain_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "emirates_blocks_card_grid" ALTER COLUMN "source" SET NOT NULL;
  ALTER TABLE "emirates_blocks_steps_steps" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "emirates_blocks_steps_steps" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "emirates_blocks_steps" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "emirates_blocks_key_facts_facts" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "emirates_blocks_key_facts_facts" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "emirates_blocks_numbered_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "emirates_blocks_numbered_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "emirates_blocks_enquiry_band" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "emirates_blocks_contact_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "emirates_blocks_contact_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "emirates_blocks_rich_text" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "emirates_blocks_form" ALTER COLUMN "form_type" SET NOT NULL;
  ALTER TABLE "emirates" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "emirates" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "emirates" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "day_trips_highlights" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "day_trips_included" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "day_trips_gallery" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_page_hero_buttons" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_page_hero" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_page_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_plain_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_card_grid" ALTER COLUMN "source" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_steps_steps" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_steps_steps" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_steps" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_key_facts_facts" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_key_facts_facts" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_numbered_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_numbered_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_enquiry_band" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_contact_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_contact_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_rich_text" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "day_trips_blocks_form" ALTER COLUMN "form_type" SET NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "emirate_id" SET NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "short_description" SET NOT NULL;
  ALTER TABLE "day_trips" ALTER COLUMN "price_price_type" SET NOT NULL;
  ALTER TABLE "packages_itinerary" ALTER COLUMN "place" SET NOT NULL;
  ALTER TABLE "packages_itinerary" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages_itinerary" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "packages_included" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "packages_shaped_around_you" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "packages_blocks_page_hero_buttons" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "packages_blocks_page_hero" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "packages_blocks_page_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages_blocks_plain_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages_blocks_card_grid" ALTER COLUMN "source" SET NOT NULL;
  ALTER TABLE "packages_blocks_steps_steps" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "packages_blocks_steps_steps" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "packages_blocks_steps" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "packages_blocks_key_facts_facts" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "packages_blocks_key_facts_facts" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "packages_blocks_numbered_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages_blocks_numbered_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "packages_blocks_enquiry_band" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "packages_blocks_contact_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages_blocks_contact_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "packages_blocks_rich_text" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "packages_blocks_form" ALTER COLUMN "form_type" SET NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "days" SET NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "style" SET NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "packages" ALTER COLUMN "price_price_type" SET NOT NULL;
  ALTER TABLE "tickets_whats_included" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "tickets_ticket_types" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "tickets" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "tickets" ALTER COLUMN "emirate_id" SET NOT NULL;
  ALTER TABLE "tickets" ALTER COLUMN "price_price_type" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_page_hero_buttons" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_page_hero" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_page_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_plain_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_card_grid" ALTER COLUMN "source" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_steps_steps" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_steps_steps" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_steps" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_key_facts_facts" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_key_facts_facts" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_numbered_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_numbered_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_enquiry_band" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_contact_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_contact_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_rich_text" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "holiday_styles_blocks_form" ALTER COLUMN "form_type" SET NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "variant" SET NOT NULL;
  ALTER TABLE "holiday_styles" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "destinations_included" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "destinations" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "destinations" ALTER COLUMN "price_price_type" SET NOT NULL;
  ALTER TABLE "b2b_services_what_we_handle" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_page_hero_buttons" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_page_hero" ALTER COLUMN "image_id" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_page_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_plain_hero" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_card_grid" ALTER COLUMN "source" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_steps_steps" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_steps_steps" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_steps" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_key_facts_facts" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_key_facts_facts" ALTER COLUMN "value" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_numbered_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_numbered_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_enquiry_band" ALTER COLUMN "heading" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_contact_cards_cards" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_contact_cards_cards" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_rich_text" ALTER COLUMN "body" SET NOT NULL;
  ALTER TABLE "b2b_services_blocks_form" ALTER COLUMN "form_type" SET NOT NULL;
  ALTER TABLE "b2b_services" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "b2b_services" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "b2b_services" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "emirate_id" SET NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "badge" SET NOT NULL;
  ALTER TABLE "adventures" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "partners" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "partners" ALTER COLUMN "group" SET NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "quote" SET NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "name" SET NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "country_or_company" SET NOT NULL;
  ALTER TABLE "testimonials" ALTER COLUMN "consent_given" SET NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "tag" SET NOT NULL;
  ALTER TABLE "guides" ALTER COLUMN "intro" SET NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "category" SET NOT NULL;
  ALTER TABLE "blog_posts" ALTER COLUMN "summary" SET NOT NULL;
  ALTER TABLE "faqs" ALTER COLUMN "question" SET NOT NULL;
  ALTER TABLE "faqs" ALTER COLUMN "answer" SET NOT NULL;
  ALTER TABLE "faqs" ALTER COLUMN "group" SET NOT NULL;
  ALTER TABLE "pages" DROP COLUMN "meta_title";
  ALTER TABLE "pages" DROP COLUMN "meta_description";
  ALTER TABLE "pages" DROP COLUMN "meta_image_id";
  ALTER TABLE "pages" DROP COLUMN "meta_noindex";
  ALTER TABLE "pages" DROP COLUMN "_status";
  ALTER TABLE "emirates" DROP COLUMN "meta_title";
  ALTER TABLE "emirates" DROP COLUMN "meta_description";
  ALTER TABLE "emirates" DROP COLUMN "meta_image_id";
  ALTER TABLE "emirates" DROP COLUMN "meta_noindex";
  ALTER TABLE "emirates" DROP COLUMN "_status";
  ALTER TABLE "day_trips" DROP COLUMN "meta_title";
  ALTER TABLE "day_trips" DROP COLUMN "meta_description";
  ALTER TABLE "day_trips" DROP COLUMN "meta_image_id";
  ALTER TABLE "day_trips" DROP COLUMN "meta_noindex";
  ALTER TABLE "day_trips" DROP COLUMN "_status";
  ALTER TABLE "packages" DROP COLUMN "meta_title";
  ALTER TABLE "packages" DROP COLUMN "meta_description";
  ALTER TABLE "packages" DROP COLUMN "meta_image_id";
  ALTER TABLE "packages" DROP COLUMN "meta_noindex";
  ALTER TABLE "packages" DROP COLUMN "_status";
  ALTER TABLE "tickets" DROP COLUMN "_status";
  ALTER TABLE "holiday_styles" DROP COLUMN "meta_title";
  ALTER TABLE "holiday_styles" DROP COLUMN "meta_description";
  ALTER TABLE "holiday_styles" DROP COLUMN "meta_image_id";
  ALTER TABLE "holiday_styles" DROP COLUMN "meta_noindex";
  ALTER TABLE "holiday_styles" DROP COLUMN "_status";
  ALTER TABLE "destinations" DROP COLUMN "_status";
  ALTER TABLE "b2b_services" DROP COLUMN "meta_title";
  ALTER TABLE "b2b_services" DROP COLUMN "meta_description";
  ALTER TABLE "b2b_services" DROP COLUMN "meta_image_id";
  ALTER TABLE "b2b_services" DROP COLUMN "meta_noindex";
  ALTER TABLE "b2b_services" DROP COLUMN "_status";
  ALTER TABLE "adventures" DROP COLUMN "_status";
  ALTER TABLE "partners" DROP COLUMN "_status";
  ALTER TABLE "testimonials" DROP COLUMN "_status";
  ALTER TABLE "guides" DROP COLUMN "meta_title";
  ALTER TABLE "guides" DROP COLUMN "meta_description";
  ALTER TABLE "guides" DROP COLUMN "meta_image_id";
  ALTER TABLE "guides" DROP COLUMN "meta_noindex";
  ALTER TABLE "guides" DROP COLUMN "_status";
  ALTER TABLE "blog_posts" DROP COLUMN "meta_title";
  ALTER TABLE "blog_posts" DROP COLUMN "meta_description";
  ALTER TABLE "blog_posts" DROP COLUMN "meta_image_id";
  ALTER TABLE "blog_posts" DROP COLUMN "meta_noindex";
  ALTER TABLE "blog_posts" DROP COLUMN "_status";
  ALTER TABLE "faqs" DROP COLUMN "_status";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "redirects_id";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_things_to_do_moods_icon_key";
  DROP TYPE "public"."enum__pages_v_blocks_adventures_rail_source";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__ed_txt_img_v_button_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_form_form_type";
  DROP TYPE "public"."enum__pages_v_version_market";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_emirates_status";
  DROP TYPE "public"."enum__emirates_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__emirates_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__emirates_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__emirates_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__emirates_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__emirates_v_blocks_form_form_type";
  DROP TYPE "public"."enum__emirates_v_version_market";
  DROP TYPE "public"."enum__emirates_v_version_status";
  DROP TYPE "public"."enum_day_trips_status";
  DROP TYPE "public"."enum__day_trips_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__day_trips_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__day_trips_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__day_trips_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__day_trips_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__day_trips_v_blocks_form_form_type";
  DROP TYPE "public"."enum__day_trips_v_version_price_price_type";
  DROP TYPE "public"."enum__day_trips_v_version_market";
  DROP TYPE "public"."enum__day_trips_v_version_status";
  DROP TYPE "public"."enum_packages_status";
  DROP TYPE "public"."enum__packages_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__packages_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__packages_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__packages_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__packages_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__packages_v_blocks_form_form_type";
  DROP TYPE "public"."enum__packages_v_version_style";
  DROP TYPE "public"."enum__packages_v_version_price_price_type";
  DROP TYPE "public"."enum__packages_v_version_market";
  DROP TYPE "public"."enum__packages_v_version_status";
  DROP TYPE "public"."enum_tickets_status";
  DROP TYPE "public"."enum__tickets_v_version_price_price_type";
  DROP TYPE "public"."enum__tickets_v_version_market";
  DROP TYPE "public"."enum__tickets_v_version_status";
  DROP TYPE "public"."enum_holiday_styles_status";
  DROP TYPE "public"."enum__holiday_styles_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__holiday_styles_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__holiday_styles_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__holiday_styles_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__holiday_styles_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__holiday_styles_v_blocks_form_form_type";
  DROP TYPE "public"."enum__holiday_styles_v_version_variant";
  DROP TYPE "public"."enum__holiday_styles_v_version_market";
  DROP TYPE "public"."enum__holiday_styles_v_version_status";
  DROP TYPE "public"."enum_destinations_status";
  DROP TYPE "public"."enum__destinations_v_version_price_price_type";
  DROP TYPE "public"."enum__destinations_v_version_market";
  DROP TYPE "public"."enum__destinations_v_version_status";
  DROP TYPE "public"."enum_b2b_services_status";
  DROP TYPE "public"."enum__b2b_services_v_blocks_page_hero_buttons_link_type";
  DROP TYPE "public"."enum__b2b_services_v_blocks_link_cards_cards_link_type";
  DROP TYPE "public"."enum__b2b_services_v_blocks_card_grid_manual_cards_link_type";
  DROP TYPE "public"."enum__b2b_services_v_blocks_logo_grid_button_link_type";
  DROP TYPE "public"."enum__b2b_services_v_blocks_contact_cards_cards_link_type";
  DROP TYPE "public"."enum__b2b_services_v_blocks_form_form_type";
  DROP TYPE "public"."enum__b2b_services_v_version_market";
  DROP TYPE "public"."enum__b2b_services_v_version_status";
  DROP TYPE "public"."enum_adventures_status";
  DROP TYPE "public"."enum__adventures_v_version_market";
  DROP TYPE "public"."enum__adventures_v_version_status";
  DROP TYPE "public"."enum_partners_status";
  DROP TYPE "public"."enum__partners_v_version_group";
  DROP TYPE "public"."enum__partners_v_version_market";
  DROP TYPE "public"."enum__partners_v_version_status";
  DROP TYPE "public"."enum_testimonials_status";
  DROP TYPE "public"."enum__testimonials_v_version_market";
  DROP TYPE "public"."enum__testimonials_v_version_status";
  DROP TYPE "public"."enum_guides_status";
  DROP TYPE "public"."enum__guides_v_version_market";
  DROP TYPE "public"."enum__guides_v_version_status";
  DROP TYPE "public"."enum_blog_posts_status";
  DROP TYPE "public"."enum__blog_posts_v_version_market";
  DROP TYPE "public"."enum__blog_posts_v_version_status";
  DROP TYPE "public"."enum_faqs_status";
  DROP TYPE "public"."enum__faqs_v_version_group";
  DROP TYPE "public"."enum__faqs_v_version_market";
  DROP TYPE "public"."enum__faqs_v_version_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";`)
}
