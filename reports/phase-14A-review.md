# Review: phase 14A (commit `ca51c63`, admin theme and sidebar)

Reviewed on 3 Dec 2026.

**How I checked**
- Read the commit and `reports/phase-14A.md`.
- Checked the CSS class names against the installed Payload 3.94.1.
- Started the dev server and opened `/admin` and `/admin/login` in the browser.

## Verdict: fails

**The admin doesn't load at all.** `/admin` and `/admin/login` both render a blank page: only the new background colour shows, with no login form, sidebar or dashboard. Editors can't log in.

The report also has no screenshots ("Pending browser verification"), so this wasn't checked before committing.

## Must fix

1. **The blank admin is caused by `AdminFontProvider`.**
   - The dev server log shows:
     > Error: Could not find the module "[project]/src/components/admin/AdminFontProvider.tsx#AdminFontProvider" in the React Client Manifest.

     along with repeated `TypeError: Cannot read properties of undefined (reading 'id')`.
   - The server's HTML for `/admin/login` contains the `AdminFontProvider` reference and then nothing after it: no form and no Payload template.
   - In the browser, `.ab-admin-font-root` has 0 children.

   **Fix:**
   - Remove `AdminFontProvider` and the `providers` entry.
   - Load the fonts in a way that doesn't wrap the admin app. For example, a **server** component in an existing slot (such as `beforeNavLinks`, next to `AdminNavHeader`) can import `Inter_Tight` / `Instrument_Serif` from `next/font/google` and render `<style>{`:root{--font-body:${interTight.style.fontFamily};--font-serif:${instrumentSerif.style.fontFamily}}`}</style>`.
   - Before committing, check that this works in this Next.js and Payload version: the login page (which has no nav) must use Inter Tight too. If it doesn't, find another supported way and explain it in the report.
   - Never wrap Payload's app in an extra `<div>`.

2. **Status colours can't work.** `custom.scss` styles `.status__value[data-status='published' | 'draft' | 'changed']`, but Payload 3.94.1 doesn't render a `data-status` attribute. `@payloadcms/ui/dist/elements/Status/index.js` renders only `<span class="status__value">` with the translated text.
   - Find what Payload actually renders for the document status (edit view) and for the `_status` column (list view), and style that.
   - If there's no way to tell the statuses apart with CSS alone, say so in the report, and propose the smallest supported option, e.g. a custom `_status` cell component in the list view.
   - Also check whether `.pill--style-success` and `.pill--style-warning` are used for status anywhere. If not, remove the dead rules.

3. **Check the colour of borders and greys.** `--theme-elevation-100/150/200` are set to beige (`#E2D8C8`, `#D6CBB8`, `#C8BCA8`). Payload uses these steps for many borders, dividers and backgrounds, and on the blue-grey page background (`#EEF3FA`) beige may look out of place.
   - Look at the list, edit and modal views in the browser.
   - If it looks muddy, use cool greys that go with `#EEF3FA` instead, e.g. based on `tint-blue`.
   - Leave `--ab-line` for the public website.
   - Also set the elevation steps you skipped (250, 300, 350, 450, 550, 650, 700, 750, 850, 950), so the scale doesn't jump between your values and Payload's defaults.

4. **Screenshots are required.** Ask me (the developer) to start `pnpm dev`, then add screenshots to `reports/phase-14A.md` of the login, the dashboard, one list view (Day trips) and one edit view (a Page with blocks), at 1440 px and 375 px. Phase 14A isn't done without them.

## Checked and OK
- **The approach is right:** the default Nav is kept and styled with CSS, so new collections and permissions still work. The report explains why.
- **Logo and avatar:** `AdminNavHeader` (logo in the sidebar) and `AdminAvatar` (name and initials) use supported slots (`beforeNavLinks`, `admin.avatar.Component`).
- `admin.theme: 'light'` is set.
- **Focus and motion:** focus outlines are visible, and `prefers-reduced-motion` is handled.
- **Upgrade risk:** the list of Payload class names the CSS depends on is in the report.
- **Scope:** no schema, collection or field changes, and no migrations.

## Re-check after the fix
I'll open the login, the dashboard, Day trips (list), a Page (edit, with blocks), Media (upload) and the enquiries export button, at 1440 px and 375 px.

Commit as "fix(phase-14a): review fixes".
