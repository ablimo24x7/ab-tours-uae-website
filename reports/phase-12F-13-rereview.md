# Re-review — fix commit `b651e8f` (12F and 13 review fixes)

Reviewed 1 Dec 2026 against `reports/phase-12C-13-review.md`.

**Method**
- Read the commit `b651e8f` and the import scripts.
- Read `import-audit.json` (204 changes) and `overflow.json` (101 shortened fields).
- Ran read-only SQL on the Neon `dev` database.
- Ran `pnpm lint` and `pnpm typecheck`: both pass.

The dev server wasn't running, so I didn't check pages in the browser. That waits for the next round.

## Verdict
- **13: pass.**
  - HSTS no longer has `preload` or `includeSubDomains`.
  - `HANDOVER.md` marks e2e as not maintained.
  - `LAUNCH-CHECKLIST.md` has the three launch blockers.
- **12D: pass.** The Length filter is added (`tripLength`, with a migration), and the destination page shows Duration.
- **12E: pass.** The seed uses GPN, GDA, DTTAG, Tabby and Tamara, with no logos.
  - The seed doesn't delete the old "Partner logo 1–5" records, so remove them from the dev database.
  - All five are in group "Hotels & resorts", which is wrong for Tabby and Tamara (payments). Use "Other" or leave the group empty.
- **12C seed gap: not done.** The seed still creates no Activities records; only the Activities page exists in `src/seed/pages.ts`. A fresh database would have an empty Activities page.
- **12F: still fails.** Fix 1 works. Fixes 2, 3 and 4 are only partly done, and the import created new wrong records. Details below.

## 12F — what's fixed
- **Fix 1 (unpublishing):** the published site is back. Published records: 8 day trips, 4 packages, 6 tickets, 9 destinations and 6 emirates. Updates now use `draft: true` without `_status`, and new records are created as drafts. That's correct.
- **Fix 4, partly:**
  - menu intros are live;
  - emirate FAQ answers and Dubai's 4 new FAQs are in;
  - the Why AB Tours reasons, the AB Group card and Founded/Licences are in;
  - destinations now get one record per style (e.g. `sri-lanka-budget-packages`) and are linked to their style;
  - the trip length is stored.
- **Fix 5:** the report now comes from `import-audit.json`.

## 12F — still to fix

1. **Activities are not published.** All 26 activity records are drafts, and none of the 30 versions was ever published, so `/uae-experiences/activities` is empty for visitors and the emirate pages show no activities. Publish the 24 real activities as they were after 12B. AB Tours' text can wait as a newer draft version.

2. **Matching still creates duplicates instead of updating.**
   - **Packages:** the slug is built from the whole `Page:` line, so nothing matched. Five new drafts were created: `page-uae-experiences-multi-city-packages-7-day-uae-highlights` (and three more like it) and `new` (Urban Icon & Culture). The 4 published packages are untouched.
     - Match on the last part of the `Page:` path (`7-day-uae-highlights` …), and save AB Tours' text as a draft version of that record.
     - Give the fifth package a proper slug (`urban-icon-and-culture`).
     - Delete the five wrong drafts.
   - **Tickets:**
     - Both `al-ain-zoo-abu` and `al-ain-zoo` were created; keep one record, "Al Ain Zoo".
     - `dubai-aquarium-underwater-zoo-and-penguin-cove` was created next to the published `dubai-aquarium`. Same attraction, so update `dubai-aquarium` instead.
   - **Day trips:**
     - `more-day-trips` was created from the empty "More day trips" section. Delete it, and skip sections whose Title is blank.
     - The new trip's slug is `ras-al-khaimah-day`; use `ras-al-khaimah-in-a-day` (from its title).
     - AB Tours' form replaced "Desert evening" and "Jebel Jais day" with "Dubai in a day" and "Ras Al Khaimah in a day", but both old trips are still published. Leave them published for now and list them in the report as "AB Tours to confirm removal".
   - **Activities:** the form's two "TEST" sections became records `test` and `test-26`. Delete them, and skip sections named TEST.
   - **Destinations:** the first (wrong) run left drafts such as `sri-lanka` and `arabian-gulf`; there are 88 destination drafts in total. Delete every draft destination the corrected run didn't create or update. The old published placeholders (e.g. `georgia`, `arabian-gulf-cruises`) also sit next to the new `georgia-easy-visa-destinations` etc. List them in the report so they can be unpublished when AB Tours approves the new ones.

3. **Text is still cut mid-phrase.** "…" is gone, but `shorten()` still just cuts at a word boundary. Examples from `overflow.json`:
   - "… Almaty over five";
   - "… across the United";
   - "… managed end";
   - "… optional Suwaidi";
   - "… Once Upon a Time Museum for 30".

   These must be complete sentences. With 101 fields, write each short version by hand in a mapping file (`docs/client-content/2026-11-24/shortened.json`, keyed by field), and have the import use it. Wherever a long field exists, put the full text there (destination `longDescription`, emirate `*Details`). Never cut automatically.

4. **Cruises are parsed wrongly.** The cruise `shortDescription` is the raw block: "Arabian Gulf - 7 nights Starting from AED 2,399 Sailing dates: …". Split it into:
   - name;
   - length;
   - price;
   - sailing dates (in `bestSeason`, or a new field);
   - ports of call (in `longDescription` or a list).

   The description should be the cruise's own text, with no repeated name or price.

5. **Ajman FAQs are broken.** The questions were saved as "Answer in 1–3 sentences.\nNow: “How many days do I need in Ajman?”" and "“When is the best time to visit Ajman?”". Use the question text only, without quotes, and the answer from the value column.

6. **Homepage slide 1 overwrote the desert slide.**
   - AB Tours' form has 6 slides. Slide 1 (Dubai Heritage Express) is a new row; slides 2–6 are the current 5 slides ("Feel the dunes" … "Sail the skyline").
   - The import replaced "Feel the dunes" with Heritage Express. Add Heritage Express as a new first slide and keep the other five. Prototype C7 shows it this way.

7. **Forms still not imported:**
   - **01:** menu link names and short lines. The import splits on `|`, but the form puts each name and short line on its own line, so nothing matched (the menu still shows "City, souks and desert" instead of "Iconic City, Souks, & Desert Experiences").
   - **03:** the change log has no section-overview change at all.
   - **06:** with the wrong matches above, the itinerary days, FAQs, style and route can't be checked. Check them again after fix 2.
   - **10:** Key facts still show "Team: [Size]". Replace it with "Location: Dubai, UAE", and remove the profile PDF button.
   - **12:** the change log has no step heading ("When and where?") or thank-you line. Check whether the Form Settings change ran.

8. **Headers and globals go live straight away.** The header, footer, contact details and form settings have no drafts, so AB Tours' text from form 01 is already live on the dev site. That's fine for dev. In the report, say that a production run would publish these at once.

9. **Correction to the last review (fix 6):** I wrote that the newer forms "drop the Hatta trip". That's wrong. Hatta mountains is still in form 05, marked "Keep", with no details. Keep the Hatta record as it is.

**Done when:**
- a dry run shows each change against the right existing record, with no new duplicates;
- the wrong drafts listed above are deleted;
- the activities are published;
- `overflow.json` has no cut-off sentences;
- I can preview the drafts in the browser.

## Not checked
- **Pages in the browser**, including the four listings that returned 500 last time. The fix adds an empty-state message to `FilterableListing`, but the cause of the 500s and the homepage `JSON.parse` error is not explained in the commit. Before the next review, start the dev server (after clearing `.next`) and report what the server log shows for `/uae-experiences/day-trips`.
