# 22 — Fix the shared "Editorial Text & Image" table (urgent, data loss)

## Problem
The "Who we are" section on `/about/company-profile` keeps disappearing on live.
- The latest published version (CMS version history, page id 11) has it.
- The page itself (`/api/pages/11`) doesn't.
- The same thing happened on 3 Dec and 5 Dec.

## Cause (verified in the code and the migrations)
- `EditorialTextImageBlockConfig` (`src/blocks/generalBlocks.ts` ~line 167) has `dbName: 'ed_txt_img'`.
- The block is used both in `Pages.layout` (ALL_BLOCKS) and in `extraSections` (GENERAL_BLOCKS) on emirates, packages, activities, dayTrips, b2bServices and holidayStyles.
- With a fixed `dbName`, **all of these collections share one table**, `ed_txt_img` (and `_ed_txt_img_v`, `ed_txt_img_list`), whose `_parent_id` has a foreign key to `pages`. Every other general block gets a per-collection table (`emirates_blocks_steps` and so on).
- When any of those collections saves a document, Payload deletes that document's rows from the block table by `_parent_id`. Saving package 11 therefore deleted the "Who we are" row of **page 11**.
- Adding an Editorial Text & Image section to a package, emirate and so on is also broken: its rows would point at a page with the same ID, or fail the foreign key.

## Fix
1. Give the block a table name **per parent table**. A plain fixed string is not allowed.
   - Use Payload's function form, for example `dbName: ({ tableName }) => \`${tableName}_eti\``. Check the exact signature in `node_modules/payload` for 3.94.1.
   - All generated table, enum and constraint names must stay within Postgres's 63-character limit. Check the longest one (`_b2b_services_v_...`, `_holiday_styles_v_...`).
2. Check the other fixed `dbName`s in `src/blocks/*.ts`: `btn_var`, `cg_src`, `cg_sty`, `cc_col`, `ps_grp`.
   - If any of them names a **table** (for example a `hasMany` select, or an array) used by more than one collection, it has the same bug: fix it the same way.
   - If one only names an enum type, it's harmless: leave it and say so in the report.
3. Migration (`pnpm migrate:create`, named `phase_22_per_collection_editorial_tables`):
   - create the new per-collection tables;
   - **copy the existing rows** from `ed_txt_img`, `ed_txt_img_list` and `_ed_txt_img_v` (plus their `_list`) into the new **pages** tables. Today only pages has real rows; check this with a read-only query on dev first;
   - then drop the old shared tables.

   Check the generated SQL by hand. Payload may want to drop and recreate tables, so make sure no page data is lost. Show the up and down SQL in the report.
4. Change nothing else.
5. Run `pnpm lint`, `pnpm typecheck` and `pnpm generate:types`. Then on dev:
   - the Company Profile still shows "Who we are";
   - save any package, emirate and activity in the admin, and "Who we are" is still there afterwards;
   - an Editorial Text & Image section added to a test package's "extra sections" saves and shows. Remove it afterwards.
6. Write `reports/phase-22.md`. Commit, don't push.

## After the push (for Anees and Claude)
Put "Who we are" back on live, either way:
- run `RUN_FIX_CONTENT_ONCE` once more; B3 re-adds it;
- or in the CMS, restore the latest version of Company Profile.
