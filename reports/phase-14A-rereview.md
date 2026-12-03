# Re-review: phase 14A (uncommitted fixes on top of `ca51c63`)

Reviewed on 3 Dec 2026.

**How I checked**
- Read the uncommitted diff.
- Looked at the local admin (`pnpm dev`, logged in) in Chrome at 1568 px: the login, the dashboard, the Day Trips list, and the "Dubai in a day" edit view.

## Verdict: pass, after 2 small fixes

The blank admin from my first review is fixed. The admin loads (the first compile takes a few minutes; after that it's fast).

## Checked and OK
- **Login:**
  - light blue-grey background;
  - white rounded inputs;
  - blue pill button;
  - Inter Tight font, loaded by `AdminFonts`.
- **Sidebar:**
  - navy gradient;
  - the AB.TOURS badge and "UAE · CMS";
  - uppercase group labels;
  - an icon on each item;
  - a blue pill for the active item (Day Trips);
  - collapse arrow at the top.
- **Top bar:** white, with breadcrumbs and "AB Tours Admin" with an initials circle.
- **Dashboard:** collection cards are white with rounded corners on the blue-grey background.
- **Day Trips list:** the table sits in a white rounded card, and the search bar and Columns/Filters pills match.
- **Edit view:**
  - the status bar is a white card;
  - the status shows a **Draft** pill (`#FEF5DC` with `#1F2937`), so the status colour fix works;
  - Save Draft is a pill with an outline;
  - the upload area is dashed.
- **Borders:** they're now cool blue-grey, and the full elevation scale is set.

## Fix before committing
1. **The small logo in the top bar is broken.** The breadcrumb home icon (`.step-nav__home`, 18 × 18 px) shows "A.. / T", because `AdminIcon` renders the text "AB.T" in that tiny box.
   - Make `AdminIcon` an 18 px rounded square in `#0A66E8` with a white "AB", or a simple mark, matching the sidebar badge.
   - `AdminIcon` was there before 14A, but 14A should make it readable.
2. **Primary buttons don't match.** "Publish changes" is navy (`#263259`; it has no `btn--style-primary` class, so it takes `--theme-elevation-800`). "Back to Dashboard" is blue.
   - Make all primary actions blue (`#0A66E8`, hover `#0846A6`), including Publish changes, Save (on collections without drafts), Create New and Login.
   - Find the class Payload 3.94.1 really uses for these buttons; don't rely on `btn--style-primary`.

## Still to do (in the report)
- Screenshots at 1440 px and 375 px, as 14A asks. The developer can take them once the dev server is warm.
- At 375 px, check that the sidebar opens and closes with Payload's toggle.

## Separate issue (not 14A)
The **live** admin is blank in the production build. It existed before 14A; see `reports/bug-admin-blank-production.md`.

**Then:** commit all the 14A fixes as "fix(phase-14a): review fixes", together with the two fixes above.
