# Phase 14: CMS admin theme (14A, 14B, 14C)

Run one part at a time: "Run phase 14A", then 14B, then 14C. The reviewer checks each part before the next one starts.

## Goal
Make the Payload admin at `/admin` look modern and branded, in the **style** of the client's reference screenshot, without copying its content. The reference shows a learning platform; AB Tours is a travel CMS. Take only the layout and visual style from it:
- a dark navy sidebar with icons and a highlighted active item;
- a light grey-blue page background;
- white cards with large rounded corners and soft shadows;
- a top bar with the logo, page title and user menu;
- a dashboard with a greeting, one wide banner card, small stat cards, and lists of recent items;
- pill-shaped tags and buttons.

**Don't copy:**
- any text, course names, people, photos, the "15% discount" banner, percentages or illustrations from the reference;
- the Cyrillic labels, the "EDUCATION2025" name or its logo.

All text in the admin is about AB Tours and comes from real data.

## Rules for all three parts
- **Style the admin only.** Don't change the public website, collections, fields, access rules, hooks or the database. **No migrations.**
- **Use Payload's supported ways to customise the admin.** Check each one in this project's installed version (`node_modules/payload/dist/config/types.d.ts` and the Payload 3 docs) before using it. Don't guess. The options confirmed in this project are:
  - `src/app/(payload)/custom.scss`, which is empty now and already imported by `src/app/(payload)/layout.tsx`. Don't edit `layout.tsx`; Payload generates it.
  - Payload's CSS variables (`--theme-bg`, `--theme-elevation-0` … `--theme-elevation-1000`, `--theme-success-*`, `--style-radius-s/m/l`, `--font-body`, `--nav-width`, `--app-header-height`, `--gutter-h`). Payload's own styles sit in `@layer payload-default`. Put overrides where they win without `!important` wherever possible.
  - `admin.components`: `graphics.Logo` and `graphics.Icon` (already custom), `beforeNavLinks`, `afterNavLinks`, `beforeDashboard`, `afterDashboard`, `header`, `actions`, `Nav`, and `views.dashboard`.
- **Use the website's brand tokens**, with no new colours:

  | Token | Value |
  |---|---|
  | navy | `#263259` |
  | navy-deep | `#18213F` |
  | night | `#141A2E` |
  | blue | `#0A66E8` |
  | blue-deep | `#0846A6` |
  | green | `#14804A` |
  | sun | `#F8C64B` |
  | cream | `#F5EFE6` |
  | line | `#E2D8C8` |
  | muted | `#6A6F7E` |
  | tint-blue | `#E3EFFC` |
  | tint-green | `#E9F5EE` |
  | radius | `18px` |

  The fonts are Inter Tight for the admin UI, and Instrument Serif only for the dashboard greeting.
- **Light theme only.** Set `admin.theme: 'light'` so editors don't get a half-styled dark mode. Report this in the phase report.
- **Accessibility:**
  - text contrast of at least 4.5:1, including white text on navy;
  - visible keyboard focus on every link and button;
  - respect `prefers-reduced-motion`;
  - no information shown by colour alone.
- **Nothing may break:** the list views, the edit views, Live Preview, drafts, versions, the Media upload (including client uploads to Vercel Blob), the rich text editor, the block builder, relationship pickers, the enquiries CSV export button and the login.
- Check each part in the browser at 1440 px, 1024 px and 375 px on the dev server the developer runs. Run `pnpm lint` and `pnpm typecheck` only. No Playwright, no new tests.
- Don't add npm packages. For icons, write small inline SVG components; don't add an icon library.

---

## 14A: Theme and sidebar

1. **Global theme, in `custom.scss`:**
   - Page background: a light grey-blue near `tint-blue`. Use `#EEF3FA`, or pick a value from the brand tints and say which.
   - Cards, panels, list tables and edit-view field groups: white, `18px` radius, a soft shadow, and a 1px border in a light line colour.
   - Buttons:
     - primary buttons are `blue`, with `blue-deep` on hover;
     - secondary buttons are white with a navy outline;
     - all buttons are pill-shaped (fully rounded).
   - Inputs: 12px radius, a clear focus ring in `blue`.
   - Status pills:
     - Published: green on `tint-green`;
     - Draft: sun-ink on a light `sun` tint;
     - Changed: blue on `tint-blue`.
   - Font: Inter Tight for the whole admin. Load it the same way the website does (`next/font/google`, or the existing font setup), and check that it works inside `/admin`.
2. **Sidebar (nav):**
   - Background: `navy-deep` with a subtle gradient to `night`. Text is white at 80% opacity, and 100% on hover and when active.
   - Active item: a white or `blue` pill highlight, like the reference.
   - Group headings (Content, Pages, Media, Enquiries, Users, Settings): small uppercase labels in white at 50% opacity.
   - Logo at the top: the existing `AdminLogo`, made readable on navy. It can show a light version of the same "AB.TOURS" wordmark, or the `AdminIcon` in a rounded tile, as in the reference.
   - **Icons:** add one simple icon in front of each nav group or item, if Payload's supported options allow it.
     - Try CSS first.
     - If a custom `Nav` component is required, build it with Payload's own nav data, so that new collections still appear automatically and permissions still hide items.
     - In the report, say which way you chose and why.
   - Logout at the bottom of the sidebar, as in the reference.
   - On phone width, the sidebar must still open and close with Payload's own toggle.
3. **Top bar:**
   - White or transparent on the page background;
   - the page title on the left;
   - the user's name and avatar circle on the right;
   - no new features.

**Done when:**
- every admin screen uses the new theme and nav;
- nothing in the "Nothing may break" list is broken;
- the report includes screenshots of the dashboard, one list view, one edit view and the login, at 1440 px and 375 px.

Commit as "feat(phase-14a): admin theme and sidebar".

---

## 14B: Dashboard

Replace the dashboard at `/admin` with a custom view (`admin.components.views.dashboard`), or add `beforeDashboard` components. Use whichever Payload supports more cleanly in this version, and say which in the report.

Every number and item below comes from Payload's Local API, using the logged-in user's access (`overrideAccess: false`). Never use invented or hard-coded figures.

1. **Greeting row:**
   - "Good morning / afternoon / evening, {user's first name}", in Instrument Serif. Use Dubai time (Asia/Dubai) for morning/afternoon/evening.
   - Below it, one short line: "Here's what's happening on the AB Tours website."
2. **Banner card**, wide and in a blue gradient like the reference's top banner:
   - Title: "New enquiries".
   - The number of enquiries received in the last 7 days, and a button "View enquiries", linking to the enquiries list filtered to the last 7 days if the list supports it.
   - No illustration. If you want a visual, use a simple shape made only from the brand colours.
3. **Stat cards**, a row of small rounded cards with an icon and a number:
   - Published pages;
   - Day trips;
   - UAE packages;
   - Activities;
   - Attraction tickets;
   - International destinations.

   Each card links to its collection list.
4. **"Waiting for review"**, a list card: the 8 most recently updated documents across content collections whose latest version is a draft. Show each one's:
   - title;
   - type pill;
   - "updated 2 days ago";
   - a link to edit it.
5. **"Recently edited"**, a list card: the last 8 updated documents across content collections, with the same layout.
6. **Quick actions**, pill buttons: "New page", "New day trip", "New package", "Upload media" and "Site settings". Each opens the matching create screen or global.
7. **Layout:**
   - On desktop: greeting, then the banner, then the stat cards row, then two columns ("Waiting for review" | "Recently edited"), then quick actions.
   - On tablet: one column, with the stat cards in 2–3 per row.
   - On phone: one column, with the stat cards 2 per row.
8. **Keep Payload's collection overview cards** (or the equivalent links to every collection and global) somewhere lower on the dashboard, so nothing becomes unreachable.

**Done when:**
- the dashboard shows real counts that match the list views;
- a user with limited permissions sees only what they're allowed to see;
- the dashboard loads in under 2 seconds on the dev database;
- screenshots at 1440 px and 375 px are in the report.

Commit as "feat(phase-14b): admin dashboard".

---

## 14C: Polish the list, edit and login screens

1. **List views:**
   - The table sits inside a white rounded card.
   - The header row is in a muted colour.
   - Rows have a hover tint.
   - The status column uses the 14A pills.
   - Thumbnails in the Media list have rounded corners.
2. **Edit views:**
   - Field groups, tabs and the sidebar fields panel sit on white rounded cards.
   - Tabs look like pills, like the reference's filter chips (All / Course / Profession), using `tint-blue` with `blue` for the active tab.
   - The Save, Publish and Preview buttons follow the 14A styles.
   - The block builder's block cards get the same radius and shadow.
3. **Upload and Media:**
   - The drop zone is a dashed rounded card with a short hint.
   - Media grid cards have rounded corners.
4. **Login screen:**
   - A split layout on desktop: on the left, a navy panel with the AB Tours logo and one line, "AB Tours UAE · Content management"; on the right, the login form on a white card.
   - On phone: the form only, with the logo on top.
   - Use only supported options (`admin.components` login slots, or CSS) and check them in the installed version.
   - Keep the reset-password flow working.
5. **Empty states:** where a list is empty, show a friendly line ("No day trips yet") and a "Create" button, if Payload allows it without replacing the list view.

**Done when:**
- every screen matches 14A's look;
- nothing in the "Nothing may break" list is broken;
- before and after screenshots are in the report.

Commit as "feat(phase-14c): admin list, edit and login polish".

---

## Report (each part)
Write `reports/phase-14A.md`, `14B.md` and `14C.md`, covering:
- what changed and the files;
- which Payload customisation options you used, with a link to the doc or type you checked;
- screenshots;
- anything you couldn't do with supported options, and what you'd need instead;
- the Payload version upgrade risk, i.e. which custom CSS selectors depend on Payload's internal class names and could break on an upgrade.
