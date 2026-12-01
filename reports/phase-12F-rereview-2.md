# Re-review 2: commit `e302c7a` (12F re-review fixes)

Reviewed on 1 Dec 2026 against `reports/phase-12F-13-rereview.md`.

**How I checked**
- Read the code changes in the commit.
- Read `overflow.json` and `shortened.json`.
- Ran read-only SQL on the Neon `dev` database after the import finished.
- Ran `pnpm typecheck` and `pnpm lint`: both pass.
- I didn't check pages in the browser, because the dev server wasn't running.

## Verdict

**12F: almost done.** Two things must be fixed before 12F passes:
1. the menu bug (must fix 1);
2. the duplicate Al Ain trip (must fix 2).

**12C and 12E notes: done.**

## What's fixed (checked in the database)
- **Activities:** the 24 activities are published, and the seed now creates them (`src/content/static/activities.ts`). The two TEST records are gone.
- **Packages:**
  - AB Tours' text is saved as a new draft on each of the 4 existing packages, with the right number of days, the itinerary days, 3 FAQs each, the style and the route;
  - Urban Icon & Culture is a new draft with the slug `urban-icon-and-culture`;
  - the five wrong drafts are deleted.
- **Tickets:** there's one Al Ain Zoo (`al-ain-zoo`), and the Dubai Aquarium text went into `dubai-aquarium`. The 14 new attractions are drafts.
- **Day trips:** `more-day-trips` is gone, and Ras Al Khaimah has the slug `ras-al-khaimah-in-a-day`.
- **Destinations:**
  - drafts are down from 88 to 52, all with the correct style-based slugs;
  - leftovers like `sri-lanka` and `arabian-gulf` are gone;
  - the cruise cards now say e.g. "7 nights sailing calling at Vancouver, Seattle…", with the sailing dates in Best season.
- **Short text:** all 92 shortened fields come from `shortened.json`, and none is cut automatically. The examples from last time are now full sentences, e.g. "…city life over five days."
- **FAQs:** no question has "Answer in 1–3 sentences", "Now:" or quotes left in it.
- **Homepage:** the draft has 6 slides. Heritage Express is first, and "Feel the dunes" … "Sail the skyline" follow. The published page still has the original 5.
- **Company profile:** Key facts show "Location: Dubai, UAE", and the profile PDF button is removed.
- **Quote form:** step 2 is titled "When and where?".
- **Partners:**
  - the old "Partner logo 1–5" records are gone;
  - Tabby and Tamara are in the new "Other" group, with a migration;
  - lint and typecheck pass.

## Must fix

1. **The UAE Experiences menu links are shifted, and this is live (the header has no drafts).** Form 01 lists 9 links. The menu has 10, because form 01 leaves out Activities. The import pairs the names by position, so from link 8 on, each name sits on the wrong page:

   | # | Name now | Goes to |
   |---|---|---|
   | 8 | UAE Packages | `/uae-experiences/activities` |
   | 9 | Attraction Tickets | `/uae-experiences/uae-packages` |
   | 10 | Attraction Tickets | `/uae-experiences/attraction-tickets` |

   - Match each form link to a menu link by name or by page, not by position.
   - Leave links the form doesn't mention as they were (Activities, with its own short line).
   - Fix the dev header now so that link 8 is "UAE Packages" → `/uae-experiences/uae-packages`, link 9 is "Activities" → `/uae-experiences/activities`, and link 10 is "Attraction Tickets" → `/uae-experiences/attraction-tickets`.
   - Check the International Holidays and other menus for the same shift.

2. **Al Ain was created twice.** The last run, at 12:30, updated `al-ain-oasis` (its draft title is now "Al Ain in day") and also created a new draft, `al-ain-in-day` (id 16), with the same text. Delete `al-ain-in-day`.

   A second run of the import must not create new records. Run it again with `--dry-run` and confirm that it lists 0 creates for things that already exist.

## Notes (not blocking)
- **"Al Ain in day"** is how AB Tours wrote it in form 05. It's probably meant to be "Al Ain in a day". Ask AB Tours, and list it in the report.
- **Package slugs no longer match their content:**
  - `7-day-uae-highlights` is now a 5-day "Dubai Shopping Escape";
  - `4-day-desert-and-heritage` is now "Family Fun in the Emirate";
  - and so on.

  When AB Tours approves the packages, rename the slugs and add redirects from the old ones. Put this in the launch checklist.
- **Activities:** four records are all titled "Desert Safari with BBQ Dinner" (the Dubai and Abu Dhabi, Premium and Standard SIC versions). Add the variant to each title, e.g. "Desert Safari with BBQ Dinner – Premium (SIC)", so the cards can be told apart.
- **Records still waiting for AB Tours to confirm:**
  - "Desert evening" and "Jebel Jais day" are still published, next to the new drafts "Dubai in a day" and "Ras Al Khaimah in a day";
  - the old destination placeholders `georgia`, `thailand`, `turkey`, `maldives`, `switzerland`, `azerbaijan` and `cruise-route` are still published;
  - `mediterranean-cruises` still has the placeholder text "[Short description … from the CMS]". The form has no Mediterranean cruise; it now has Western and Eastern Mediterranean cruises. Unpublish it when AB Tours approves.
- **Leftover process:** the Playwright test server started at 9:37 is still running. Stop it, and don't start it again.

## Still not checked
- **Pages in the browser**, including the four listings that returned 500 earlier. Clear `.next`, start the dev server, and I'll preview the drafts.
