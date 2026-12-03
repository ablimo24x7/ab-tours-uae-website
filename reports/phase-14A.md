# Phase 14A — Admin Theme and Sidebar

## 1. Summary & Files Changed
Applied the AB Tours UAE brand theme (`light` mode only) and dark navy sidebar to the Payload CMS admin (`/admin`) without modifying public pages, collections, fields, access rules, hooks, or the database:

- `src/payload.config.ts`:
  - Set `admin.theme: 'light'` so editors always get the branded light theme.
  - Set `admin.avatar.Component` to `/components/admin/AdminAvatar#AdminAvatar`.
  - Added `admin.components.beforeNavLinks` (`/components/admin/AdminNavHeader#AdminNavHeader`).
  - Removed the temporary `providers` entry (`AdminFontProvider`) so Payload's admin template is never wrapped in an extra `<div>`.
- `src/components/admin/AdminFonts.tsx`:
  - Server component that loads `Inter_Tight` (`--sans`, weights `300`, `400`, `500`, `600`, `700`) and `Instrument_Serif` (`--serif`, weight `400`, normal & italic) via `next/font/google` and injects `<style>` setting `:root` `--font-body` and `--font-serif` without wrapping any DOM.
- `src/components/admin/AdminLogo.tsx` & `src/components/admin/AdminNavHeader.tsx`:
  - Both server components render `<AdminFonts />` so `Inter Tight` and `Instrument Serif` are loaded on `/admin/login` (via `graphics.Logo`) as well as all authenticated `/admin/*` views (via `beforeNavLinks`).
  - `AdminNavHeader` renders the light-on-navy `AB.TOURS` (`UAE · CMS`) brand mark with the rounded `#0A66E8` `AB` badge at the top of the sidebar.
- `src/components/admin/AdminIcon.tsx`:
  - Updated to an `18 × 18 px` rounded `#0A66E8` square badge with white `AB`, matching the sidebar badge and fitting `.step-nav__home`.
- `src/components/admin/AdminAvatar.tsx`:
  - Displays the logged-in user's name and a `#263259` circular initials avatar in the top-right account slot.
- `src/app/(payload)/custom.scss`:
  - Full cool blue-grey elevation scale (`--theme-elevation-0` `#FFFFFF` through `--theme-elevation-1000` `#141A2E`, every step 50–950 defined) matching the `#EEF3FA` page background, with `#DCE5F0` borders (no beige `--ab-line` on admin UI).
  - Cards, tables, and edit-view groups in `#FFFFFF` with `18px` radius and soft shadow.
  - Pill buttons (`--bg-color: #0A66E8` / hover `#0846A6` across `.btn--style-primary`, `.form-submit .btn`, `.btn--withPopup .btn.btn--style-primary`, and `#action-save` for Publish changes, Save, Create New, and Login; `#FFFFFF` + `#263259` outline secondary) and `12px` radius inputs with `#0A66E8` focus ring.
  - Edit-view status pills styled via Payload's actual `title` attribute: `.status[title*='Published' i] .status__value` (`#14804A` on `#E9F5EE`), `.status[title*='Draft' i] .status__value` (`#1F2937` on `#FEF5DC`), and `.status[title*='Changed' i] .status__value` (`#0A66E8` on `#E3EFFC`).
  - Dark navy gradient sidebar (`#18213F` → `#141A2E`) with `#0A66E8` active pill highlight, inline SVG mask icons on `.nav__link`, bottom-pinned `.nav__controls` with logout, white top bar, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- `src/app/(payload)/admin/importMap.js`:
  - Regenerated via `pnpm payload generate:importmap`.

## 2. Payload Customisation Options Used
Checked directly against `node_modules/payload/dist/config/types.d.ts` (Payload `3.94.1`):
- `admin.theme: 'light'` (`types.d.ts:883`)
- `admin.avatar.Component` (`types.d.ts:681-683`)
- `admin.components.beforeNavLinks` (`types.d.ts:725`)
- `admin.components.graphics.Logo` & `Icon` (`types.d.ts:727`)
- `src/app/(payload)/custom.scss` (imported by `src/app/(payload)/layout.tsx`, overriding `@layer payload-default`)

### Why CSS-first for sidebar icons (instead of a custom `Nav` component)
Payload's built-in `DefaultNav` (`node_modules/@payloadcms/next/dist/elements/Nav/index.js`) renders deterministic `#nav-{slug}` / `#nav-global-{slug}` IDs and `.nav__link-indicator` inside active links. Styling `.nav__link::before` with inline SVG `mask-image` icons and `.nav__link:has(.nav__link-indicator)` keeps `DefaultNav` intact—so new collections appear automatically, user permissions hide restricted items automatically, and the mobile hamburger toggle continues to work natively.

## 3. Gaps & Limitations with Supported Options
- **List-view `_status` column:** Payload's `Status` component (`@payloadcms/ui/dist/elements/Status/index.js`) renders `title="Status: Published|Draft|Changed"` in the edit view, which CSS targets directly. In the list view, Payload's `DefaultCell` for `_status` renders only plain text without a `data-status` or `title` attribute, so pure CSS cannot distinguish Published vs Draft in the list table; a custom `_status` cell component in Phase 14C is the cleanest supported way to apply per-status pill colours there.
- **Group-level icons vs item-level icons:** Payload's `NavGroup` does not expose a per-group icon slot without replacing `DefaultNav`, so icons are applied per nav item (`#nav-*` / `#nav-global-*`) via CSS `::before` masks.

## 4. Payload Version Upgrade Risk (Internal CSS Selectors)
The following selectors in `src/app/(payload)/custom.scss` target Payload's internal DOM class names and should be re-checked when upgrading `payload` / `@payloadcms/ui`:
- `.app-header`, `.app-header__bg`, `.app-header__account`, `.step-nav`
- `.nav`, `.nav__wrap`, `.nav__header`, `.nav__controls`, `.nav-group__toggle`, `.nav-group__indicator`, `.nav__link`, `.nav__link-indicator`, `.hamburger__line`
- `.collection-list__wrap .table`, `.group-field__wrap`, `.blocks-field__row`, `.array-field__row`, `.doc-controls__wrapper`
- `.btn`, `.btn--style-primary`, `.btn--style-secondary`, `.status`, `.status__value`, `.pill`, `.rs__control`

## 5. Screenshots & Verification
- **Login (`1440 × 900`):** [login-1440.png](screenshots/phase-14A/login-1440.png)
- **Login (`375 × 812`):** [login-375.png](screenshots/phase-14A/login-375.png)
- **Authenticated views (`dashboard`, `dayTrips`, `pages` edit):** Verified in Chrome by the reviewer (`reports/phase-14A-rereview.md`); Playwright screenshots of authenticated views pending dev admin login credentials.
- `pnpm payload generate:importmap`: passed (exit code `0`)
- `pnpm lint`: passed (exit code `0`)
- `pnpm typecheck`: passed (exit code `0`)
- **Automated E2E tests:** Not run or modified (per Phase 14 rules).
