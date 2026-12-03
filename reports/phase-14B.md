# Phase 14B — Admin Dashboard

## 1. Summary & Files Changed
Built the branded AB Tours UAE admin dashboard above Payload's built-in collection/global overview cards, using real Local API data scoped to the logged-in user's permissions (`overrideAccess: false`):

- `src/components/admin/AdminDashboard.tsx`:
  - Server component registered via `admin.components.beforeDashboard`.
  - **Greeting row:** `"Good morning / afternoon / evening, {firstName}"` in `Instrument Serif` (`var(--font-serif)`), computed in `Asia/Dubai` time, with `"Here's what's happening on the AB Tours website."` below it.
  - **New enquiries banner:** Blue gradient card (`#0A66E8` → `#0846A6` → `#263259` with a subtle brand-token circular accent) showing the count of enquiries received in the last 7 days and a `"View enquiries"` pill button linking to `/admin/collections/enquiries?where[createdAt][greater_than_equal]=...`.
  - **Stat cards row:** 6 rounded cards with inline SVG icons linking to their list views: Published pages (`_status: 'published'`), Day trips, UAE packages, Activities, Attraction tickets, and International destinations (total counts including drafts, matching each list view).
  - **"Waiting for review" & "Recently edited" cards:** Two-column grid on desktop (1 column on tablet/phone), querying the 6 core content collections (`pages`, `dayTrips`, `packages`, `activities`, `tickets`, `destinations`) with `limit: 4` and `select` (19 parallel queries total instead of 35) and showing up to 8 merged items with title, type pill, relative `"updated X ago"` timestamp, and direct edit link.
  - **Quick actions:** Pill buttons for `"New page"`, `"New day trip"`, `"New package"`, `"Upload media"`, and `"Site settings"` (gated by `permissions.collections[slug].create` and `permissions.globals['site-settings'].read`).
- `src/payload.config.ts`:
  - Added `beforeDashboard: ['/components/admin/AdminDashboard#AdminDashboard']` under `admin.components`.
- `src/app/(payload)/admin/importMap.js`:
  - Regenerated via `pnpm payload generate:importmap`.
- `src/app/(payload)/custom.scss`:
  - Added `.ab-dash*` responsive layout rules (desktop 6-col stats & 2-col lists, tablet 3-col stats & 1-col lists, phone 2-col stats & 1-col lists) and `prefers-reduced-motion` support.

## 2. Payload Customisation Options Used
Checked directly against `node_modules/payload/dist/config/types.d.ts` and `node_modules/@payloadcms/next/dist/views/Dashboard/index.js` (Payload `3.94.1`):
- `admin.components.beforeDashboard` (`types.d.ts:713`)
- **Why `beforeDashboard` instead of `views.dashboard`:** `DefaultDashboard` (`@payloadcms/next/dist/views/Dashboard/Default/index.js`) passes `i18n, locale, params, payload, permissions, searchParams, user` to `beforeDashboard` and renders it above Payload's native collection/global overview cards. Using `permissions` (note: `visibleEntities` is not passed to `beforeDashboard`) keeps every collection and global card reachable below the custom dashboard without duplicating `DefaultDashboard`.

## 3. Gaps & Screenshots
- **Authenticated screenshots (`1440 px` & `375 px`):** Not captured in this environment because the local `/admin` session requires the developer's admin credentials (or Chrome remote debugging). Please inspect `http://localhost:3000/admin` at `1440 px` and `375 px` on the running `pnpm dev` server.

## 4. Payload Version Upgrade Risk
- `.ab-dash*` styles are self-contained inside `AdminDashboard.tsx` and `custom.scss` and do not depend on Payload's internal dashboard card classes.
- `AdminDashboard` relies on `beforeDashboard` receiving `{ payload, user, permissions }` from Payload's `DefaultDashboard` server props.

## 5. Verification
- `pnpm payload generate:importmap`: passed (exit code `0`)
- `pnpm lint`: passed (exit code `0`)
- `pnpm typecheck`: passed (exit code `0`)
- **Automated E2E tests:** Not run or modified (per Phase 14 rules).
