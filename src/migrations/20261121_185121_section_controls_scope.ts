import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "emirates" DROP COLUMN "section_controls_story_intro";
  ALTER TABLE "emirates" DROP COLUMN "section_controls_day_trips_intro";
  ALTER TABLE "emirates" DROP COLUMN "section_controls_packages_intro";
  ALTER TABLE "emirates" DROP COLUMN "section_controls_tickets_intro";
  ALTER TABLE "emirates" DROP COLUMN "section_controls_good_to_know_heading";
  ALTER TABLE "emirates" DROP COLUMN "section_controls_good_to_know_intro";
  ALTER TABLE "emirates" DROP COLUMN "section_controls_faqs_intro";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_key_facts_heading";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_key_facts_intro";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_highlights_and_included_heading";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_highlights_and_included_intro";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_gallery_heading";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_gallery_intro";
  ALTER TABLE "day_trips" DROP COLUMN "section_controls_faqs_intro";
  ALTER TABLE "packages" DROP COLUMN "section_controls_summary_heading";
  ALTER TABLE "packages" DROP COLUMN "section_controls_summary_intro";
  ALTER TABLE "packages" DROP COLUMN "section_controls_itinerary_heading";
  ALTER TABLE "packages" DROP COLUMN "section_controls_itinerary_intro";
  ALTER TABLE "packages" DROP COLUMN "section_controls_included_heading";
  ALTER TABLE "packages" DROP COLUMN "section_controls_included_intro";
  ALTER TABLE "packages" DROP COLUMN "section_controls_faqs_intro";
  ALTER TABLE "holiday_styles" DROP COLUMN "section_controls_destinations_intro";
  ALTER TABLE "b2b_services" DROP COLUMN "section_controls_what_we_handle_intro";
  ALTER TABLE "b2b_services" DROP COLUMN "section_controls_how_we_work_intro";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "emirates" ADD COLUMN "section_controls_story_intro" varchar;
  ALTER TABLE "emirates" ADD COLUMN "section_controls_day_trips_intro" varchar;
  ALTER TABLE "emirates" ADD COLUMN "section_controls_packages_intro" varchar;
  ALTER TABLE "emirates" ADD COLUMN "section_controls_tickets_intro" varchar;
  ALTER TABLE "emirates" ADD COLUMN "section_controls_good_to_know_heading" varchar;
  ALTER TABLE "emirates" ADD COLUMN "section_controls_good_to_know_intro" varchar;
  ALTER TABLE "emirates" ADD COLUMN "section_controls_faqs_intro" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_key_facts_heading" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_key_facts_intro" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_highlights_and_included_heading" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_highlights_and_included_intro" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_gallery_heading" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_gallery_intro" varchar;
  ALTER TABLE "day_trips" ADD COLUMN "section_controls_faqs_intro" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_summary_heading" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_summary_intro" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_itinerary_heading" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_itinerary_intro" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_included_heading" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_included_intro" varchar;
  ALTER TABLE "packages" ADD COLUMN "section_controls_faqs_intro" varchar;
  ALTER TABLE "holiday_styles" ADD COLUMN "section_controls_destinations_intro" varchar;
  ALTER TABLE "b2b_services" ADD COLUMN "section_controls_what_we_handle_intro" varchar;
  ALTER TABLE "b2b_services" ADD COLUMN "section_controls_how_we_work_intro" varchar;`)
}
