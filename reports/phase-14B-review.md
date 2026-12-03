# Review: phase 14B (commit `a475e24`, admin dashboard)

Reviewed on 3 Dec 2026.

**How I checked**
- Read `AdminDashboard.tsx` and the report.
- Checked how Payload 3.94.1 renders `beforeDashboard` (`@payloadcms/next/dist/views/Dashboard/Default/index.js`).
- I couldn't look at it logged in: the local session had expired and the report has no screenshots. The main finding below comes from Payload's code, not from guessing.

## Verdict: fails (one main bug)

## Must fix
1. **Almost the whole dashboard is hidden, because `visibleEntities` is never passed.**
   - `AdminDashboard` decides what to show from `props.visibleEntities`:
     - stat cards: `visibleCollections.has(c.slug)`;
     - lists: `allowedContentCollections`;
     - banner: `canViewEnquiries`;
     - quick actions: `.has(...)`.
   - But `DefaultDashboard` passes `beforeDashboard` only these server props: `i18n, locale, params, payload, permissions, searchParams, user` (lines 26–33 of `Default/index.js`). So `visibleEntities` is `undefined` and both sets are empty. As a result:
     - **no** enquiries banner;
     - **no** stat cards;
     - **no** quick actions;
     - "Waiting for review" and "Recently edited" always say *"No drafts waiting…"* and *"No recent edits yet"*;
     - only the greeting and two empty cards show.

   **Fix:** decide visibility from the `permissions` prop, which *is* passed, e.g. `permissions?.collections?.[slug]?.read` and `permissions?.globals?.['site-settings']?.read`. Remove `visibleEntities` from the props type, and correct the report, which claims `beforeDashboard` receives `visibleEntities`. The queries already use `overrideAccess: false` with the user, so access stays correct.

2. **Screenshots are required.** Phase 14B isn't done without screenshots at 1440 px and 375 px. Ask the developer to log in to the local admin and take them, or ask them to send them to you.

## Check after the fix
- **Speed:** the dashboard runs about 35 database queries on every load (2 lists × 14 collections + 6 counts + 1 enquiries count). The prompt asks for under 2 seconds on the dev database. If it's slower:
  - fetch the lists from fewer collections (for example Pages, Day trips, UAE packages, Activities, Tickets and Destinations);
  - use `limit: 4` per collection.

  Say in the report how long it takes.
- **Counts:** the stat cards count drafts too (for example Destinations will show 61, including 52 drafts). That matches the list views, which is what the prompt asks for. Keep the label "International destinations", but make sure the number matches the Destinations list total.

## Checked and OK
- **The approach is right:** a server component in `beforeDashboard` keeps Payload's own collection cards below it.
- **Real data only:** every number and item comes from the Local API with `overrideAccess: false` and the logged-in user. Nothing is hard-coded.
- **Greeting:** uses Dubai time and the first name.
- **Lists:**
  - each row has a title (with a fallback to slug, then "Type #id"), a type pill, "updated X ago" and an edit link;
  - errors in one collection are caught and don't break the page.
- **Links:**
  - the enquiries link filters to the last 7 days with Payload's `where` URL format;
  - the quick-action links point to real create pages and the `site-settings` global.
- **Slugs:** the collection slugs match `payload-types.ts`.
- **CSS:** uses its own `.ab-dash*` classes, so it doesn't depend on Payload's internal class names.

Commit as "fix(phase-14b): review fixes".
