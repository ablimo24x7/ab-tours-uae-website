# Phase 14A — Admin Theme and Sidebar

## 1. Summary & Files Changed
Applied the AB Tours UAE brand theme (`light` mode only) and dark navy sidebar to the Payload CMS admin (`/admin`) without modifying public pages, collections, fields, access rules, hooks, or the database:

- `src/payload.config.ts`:
  - Set `admin.theme: 'light'` so editors always get the branded light theme.
  - Set `admin.avatar.Component` to `/components/admin/AdminAvatar#AdminAvatar`.
  - Added `admin.components.providers` (`/components/admin/AdminFontProvider#AdminFontProvider`) and `admin.components.beforeNavLinks` (`/components/admin/AdminNavHeader#AdminNavHeader`).
- `src/components/admin/AdminFontProvider.tsx`:
  - Loads `Inter_Tight` (`--sans`, weights `300`, `400`, `500`, `600`, `700`) and `Instrument_Serif` (`--serif`, weight `400`, normal & italic) via `next/font/google`, matching the frontend font setup.
- `src/components/admin/AdminNavHeader.tsx`:
  - Renders the light-on-navy `AB.TOURS` (`UAE · CMS`) brand mark with the rounded `#0A66E8` `AB` badge at the top of the sidebar.
- `src/components/admin/AdminAvatar.tsx`:
  - Displays the logged-in user's name and a `#263259` circular initials avatar in the top-right account slot.
- `src/app/(payload)/custom.scss`:
  - Overrides Payload CSS variables outside `@layer payload-default` (so no `!important` is needed): `#EEF3FA` page background, `#FFFFFF` cards/tables/field groups with `18px` radius and `1px solid #E2D8C8` border, pill buttons (`#0A66E8` primary / `#0846A6` hover, `#FFFFFF` + `#263259` outline secondary), `12px` radius inputs with `#0A66E8` focus ring, status pills (Published `#14804A` on `#E9F5EE`, Draft `#1F2937` on `#FEF5DC`, Changed `#0A66E8` on `#E3EFFC`), dark navy gradient sidebar (`#18213F` → `#141A2E`) with active `#0A66E8` pill highlight, inline SVG mask icons on `.nav__link`, bottom-pinned `.nav__controls` with logout, white top bar, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- `src/app/(payload)/admin/importMap.js`:
  - Regenerated via `pnpm payload generate:importmap`.

## 2. Payload Customisation Options Used
Checked directly against `node_modules/payload/dist/config/types.d.ts` (Payload `3.94.1`):
- `admin.theme: 'light'` (`types.d.ts:883`)
- `admin.avatar.Component` (`types.d.ts:681-683`)
- `admin.components.providers` (`types.d.ts:749-751`)
- `admin.components.beforeNavLinks` (`types.d.ts:725`)
- `src/app/(payload)/custom.scss` (imported by `src/app/(payload)/layout.tsx`, overriding `@layer payload-default`)

### Why CSS-first for sidebar icons (instead of a custom `Nav` component)
Payload's built-in `DefaultNav` (`node_modules/@payloadcms/next/dist/elements/Nav/index.js`) renders deterministic `#nav-{slug}` / `#nav-global-{slug}` IDs and `.nav__link-indicator` inside active links. Styling `.nav__link::before` with inline SVG `mask-image` icons and `.nav__link:has(.nav__link-indicator)` keeps `DefaultNav` intact—so new collections appear automatically, user permissions hide restricted items automatically, and the mobile hamburger toggle continues to work natively.

## 3. Gaps & Limitations with Supported Options
- **Group-level icons vs item-level icons:** Payload's `NavGroup` does not expose a per-group icon slot without replacing `DefaultNav`, so icons are applied per nav item (`#nav-*` / `#nav-global-*`) via CSS `::before` masks.
- **Screenshots (1440 px, 1024 px, 375 px):** Pending browser verification on the developer's running `pnpm dev` server (per `AGENTS.md`, the agent does not start `pnpm dev`).

## 4. Payload Version Upgrade Risk (Internal CSS Selectors)
The following selectors in `src/app/(payload)/custom.scss` target Payload's internal DOM class names and should be re-checked when upgrading `payload` / `@payloadcms/ui`:
- `.app-header`, `.app-header__bg`, `.app-header__account`, `.step-nav`
- `.nav`, `.nav__wrap`, `.nav__header`, `.nav__controls`, `.nav-group__toggle`, `.nav-group__indicator`, `.nav__link`, `.nav__link-indicator`, `.hamburger__line`
- `.collection-list__wrap .table`, `.group-field__wrap`, `.blocks-field__row`, `.array-field__row`, `.doc-controls__wrapper`
- `.btn`, `.btn--style-primary`, `.btn--style-secondary`, `.status__value`, `.pill`, `.pill--style-success`, `.pill--style-warning`, `.rs__control`

## 5. Verification
- `pnpm payload generate:importmap`: passed (exit code `0`)
- `pnpm lint`: passed (exit code `0`)
- `pnpm typecheck`: passed (exit code `0`)
- **Automated E2E tests:** Not run or modified (per Phase 14 rules).
