# Phase 22 review (Claude, 12 Dec)

Commit `4e8c468`, not pushed. **Approved.**

- `EditorialTextImageBlockConfig.dbName` is now `({ tableName }) => \`${tableName}_eti\``. Each collection gets its own table: `pages_eti`, `packages_eti`, `emirates_eti`, `activities_eti`, `day_trips_eti`, `b2b_services_eti`, `holiday_styles_eti`, plus `_list` and version tables. Each table's `_parent_id` foreign key points at its own collection.
- Migration up:
  1. creates the new tables;
  2. copies every row and column of `ed_txt_img`, `ed_txt_img_list`, `_ed_txt_img_v` and `_ed_txt_img_v_list` into the pages tables, converting the enum to the new type and keeping the IDs, with the version sequences reset;
  3. only then adds the foreign keys and drops the old tables and enums.
- The down reverses it the same way.
- Longest generated name: under the 63-character limit (`__holiday_styles_v_eti_v_download_file_id_media_id_fk` = 54).
- The other fixed `dbName`s (`btn_var`, `cg_src`, `cg_sty`, `cc_col`, `ps_grp`) are all single-value selects, so they only name enum types. They're harmless, as the report says.
- Lint and typecheck: exit 0.
- Not tested on dev: the admin save checks weren't run (the dev server wasn't running). The migration itself can only run on live, because dev uses schema push.

## After pushing 21 and 22
Live page 11's main row has already lost "Who we are". The latest published version still has it.
- Restore it, either by restoring the latest version of Company Profile in the CMS or with B3 of the content script.
- Add Al Ain to Heritage Trails (package 8): an extra stop with emirate Abu Dhabi.
- Then save package 11 once and check that "Who we are" stays. This proves the fix.
