# Phase 14C — Admin List, Edit and Login Polish

## 1. Summary & Files Changed
Polished the Payload CMS list views, edit views, media upload/grid cards, empty states, and split login screen without modifying public pages, collections, fields, access rules, hooks, or the database:

- `src/components/admin/AdminLoginTagline.tsx`:
  - Renders `<p className="ab-login-tagline">AB Tours UAE · Content management</p>` via `admin.components.beforeLogin`.
- `src/payload.config.ts`:
  - Added `beforeLogin: ['/components/admin/AdminLoginTagline#AdminLoginTagline']` under `admin.components`.
- `src/app/(payload)/admin/importMap.js`:
  - Regenerated via `pnpm payload generate:importmap`.
- `src/app/(payload)/custom.scss`:
  - **List views:** Muted table header row (`--theme-elevation-50` background, `--ab-muted` uppercase text), row hover tint (`rgba(227, 239, 252, 0.45)`), pill styling on `.cell-_status`, `10px` rounded thumbnails (`.thumbnail`, `.file-details img`), and white `18px`-radius `.no-results` empty state card.
  - **Edit views:** White `18px`-radius `.document-fields__sidebar-wrap`, `.tabs-field__content-wrap`, `.blocks-field__row`, and `.collapsible` cards; pill-shaped `.tabs-field__tab-button` / `.doc-tab` (`#E3EFFC` tint-blue default, `#0A66E8` blue with white text when active).
  - **Upload & Media:** Dashed `18px`-radius `.dropzone` with `#0A66E8` hover/dragover highlight, and `18px`-radius `.collection-list__card` / `.upload-gallery__item` media cards.
  - **Login screen:** Desktop (`>= 900px`) split card via `.template-minimal:has(.login__form) .template-minimal__wrap` — dark navy left panel (`#18213F` → `#141A2E`) with the `AB.TOURS` logo and `"AB Tours UAE · Content management"`, and white right card with the login form; phone (`< 900px`) shows the logo and tagline above the white login card. Reset-password (`/admin/forgot`) remains untouched and functional.

## 2. Payload Customisation Options Used
Checked directly against `node_modules/payload/dist/config/types.d.ts` and `node_modules/@payloadcms/next/dist/views/Login/index.js`:
- `admin.components.beforeLogin` (`types.d.ts:717`)
- `src/app/(payload)/custom.scss` targeting Payload's built-in list, edit, upload, and `MinimalTemplate` classes.

## 3. Gaps & Limitations with Supported Options
- **Per-status colour differentiation in list view `_status` column:** Payload's `DefaultCell` for `_status` renders plain text without a `data-status` or `title` attribute. Distinguishing Published vs Draft vs Changed in the list column would require a custom `_status` field cell component in each collection config, which is outside Phase 14's rule against modifying collection schemas/fields. Edit-view status pills use `.status[title*='...' i] .status__value` from 14A.
- **Authenticated list/edit/media screenshots:** Login screenshots (`1440 px` and `375 px`) are included below; authenticated list/edit/media views require signing into `/admin` on `pnpm dev`.

## 4. Screenshots
- **Before (14A login, `1440 × 900`):** [phase-14A/login-1440.png](screenshots/phase-14A/login-1440.png)
- **After (14C split login, `1440 × 900`):** [phase-14C/login-1440.png](screenshots/phase-14C/login-1440.png)
- **After (14C mobile login, `375 × 812`):** [phase-14C/login-375.png](screenshots/phase-14C/login-375.png)

## 5. Payload Version Upgrade Risk (Internal CSS Selectors)
Additional Payload internal selectors introduced in 14C:
- `.collection-list__wrap .table thead th`, `.collection-list__wrap .table tbody tr`, `.cell-_status`, `.thumbnail`, `.file-details img`, `.no-results`
- `.document-fields__sidebar-wrap`, `.tabs-field__tabs`, `.tabs-field__tab-button`, `.tabs-field__tab-button--active`, `.tabs-field__content-wrap`, `.doc-tab`, `.doc-tab--active`, `.collapsible`
- `.dropzone`, `.dropzone--is-dragging`, `.collection-list__card`, `.upload-gallery__item`
- `.template-minimal`, `.template-minimal__wrap`, `.login__brand`, `.login__form`

## 6. Verification
- `pnpm payload generate:importmap`: passed (exit code `0`)
- `pnpm lint`: passed (exit code `0`)
- `pnpm typecheck`: passed (exit code `0`)
- **Automated E2E tests:** Not run or modified (per Phase 14 rules).
