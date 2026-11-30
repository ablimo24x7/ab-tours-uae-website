# 12F — Load AB Tours' content from the filled forms

Follow `00-Project-Rules.md`. Background: `prompts/12-Series-README.md`.

AB Tours has filled in the text in the content request forms and sent a UAE activities file. They want to see their text on the site first, so they can choose the right photos and videos for each page. Photos and videos come later.

## Source
`docs/client-content/2026-11-24/`: the forms as downloaded from AB Tours' Google Drive folder (Word or Google Docs exported to .docx), plus the activities file.
- If the folder is empty or a form is missing, **stop and ask**.
- Read the files; never change them.

## How to read the forms
- Each form has the columns Item, Type, What we need, and the yellow "Your content / file name" column. Only the **yellow column** is AB Tours' content.
- "Keep", or a blank cell, means: keep the current value.
- Any other text replaces the current value.
- "Day trips" text that AB Tours moved to Activities, and "Multi-city" text now under UAE Packages, go to the 12A and 12B structures.
- Image, video and file rows: record the file name in the report. Do not upload anything in this phase.
- Text that explains a choice ("Yes", "No", notes to us) is not page content. List it in the report as a question or decision for Beetrix360.

## What to build
1. A script, `pnpm import:client-content`, that:
   - converts the Word files to structured data (`docs/client-content/2026-11-24/parsed/*.json`, committed so the reviewer can check every value);
   - updates the CMS documents, globals and Pages through the Payload Local API;
   - is **idempotent**: matches by slug or name and updates in place; running it twice changes nothing;
   - only touches fields that have new client text, and never wipes a field;
   - saves changes as **drafts** where the collection has drafts, so Beetrix360 can preview before publishing;
   - has a `--dry-run` flag that prints every change as "collection / document / field: old → new".
2. **Text over a field's limit** (from 12C):
   - shorten it in the same tone and meaning. AB Tours asked that shortened text keeps its message;
   - put the full original in `parsed/overflow.json`;
   - list every shortened field in the report: original, new, field, limit.
   AB Tours approves these before anything is published.
3. Do **not** invent missing content. Leave placeholders in place where AB Tours left a field empty:
   - prices;
   - licence numbers;
   - phone numbers;
   - partner names;
   - testimonials.

## Report
- A table per form: field → new value (or "kept"), and where it shows on the site.
- Questions and decisions found in the forms, for example Ajman yes or no, and destination lists.
- The image and video file names AB Tours listed, for the next phase.
- The shortened-text table.
- Any form row that has no field in the CMS. There should be none after 12C; if there are any, stop and ask.

## Done when
- `pnpm import:client-content --dry-run` and then the real run complete against the `dev` database.
- The developer can see AB Tours' text on the dev server on every page.
- `pnpm lint`, `pnpm typecheck` and `pnpm build` pass. **No Playwright or other automated tests** (decision of 30 Nov 2026): do not run them or update their expectations. Phase 13 brings the test suite up to date with the new content.
- **Never** run the import against production; production gets content through the CMS after review.
