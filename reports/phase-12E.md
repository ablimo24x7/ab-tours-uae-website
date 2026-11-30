# Phase 12E — Partner logo strip and site-wide details

## Summary
Added `partnersStrip` support to general Pages (including `/about` and `/about/company-profile`), updated the strip with continuous horizontal scrolling that pauses on hover/focus and becomes a static wrapping row under `prefers-reduced-motion`, added 6 placeholder partner records (`Partner logo 1`–`Partner logo 6`) with a grey `"Partner logo"` SVG in the seed, and wired all remaining site-wide `ContactDetails`, `Footer`, and `Branding` fields (`socialLinks`, published `legalLinks`, `officeHours`, `mapLink`, `favicon`, and `whiteLogo`).

## What was built & files changed
1. **Strategic partners strip & placeholders:**
   - `src/blocks/homepageBlocks.ts`: added `heading` and `filterGroup` (`homepage`, `Hotels & resorts`, `Attractions`, `Airlines & cruise lines`) to `PartnersStripBlockConfig`.
   - `src/components/blocks/PartnersStripBlock.tsx`: renders optional `heading`, SVG/image logo (or name fallback), external `<a target="_blank" rel="noopener noreferrer">` when `website` is set, and a two-copy marquee track (with duplicate `aria-hidden="true"` and `tabIndex={-1}`).
   - `src/app/(frontend)/styles/sections.css`: added `.logos-marquee`, `.logos-track`, `@keyframes partners-scroll`, hover/focus pause, and `@media (prefers-reduced-motion: reduce)` static wrapping row.
   - `src/components/RenderBlocks.tsx` & `src/components/GeneralBlockRenderer.tsx`: added `partnersStrip` rendering (and logo/website rendering in `logoGrid`).
   - `src/content/types.ts`, `src/content/cmsMappers.ts`, `src/content/index.ts`: added `logo` and `website` to `PartnerItem` and `getHomepagePartners`.
   - `src/collections/Partners.ts`: updated `logo` admin description to include `"Placeholder — replace with real logo."`
   - `src/seed/pages.ts`: added `partnersStrip` after `linkCards` on `/about` and after `keyFacts` on `/about/company-profile`.
   - `src/seed/index.ts`: creates/updates `partner-logo-placeholder.svg` in `media` (`caption`/`credit`: `"Placeholder — replace with real logo"`) and seeds `"Partner logo 1"`–`"Partner logo 6"` in `'Hotels & resorts'` with `showOnHomepage: true`, empty `website`, and `permissionConfirmed: false`.
   - `src/migrations/20261130_132749_phase_12e_partners_strip_site_details.ts`: created via `pnpm payload migrate:create phase_12e_partners_strip_site_details`.
2. **Site-wide details:**
   - **Social media links:** `src/content/globals.ts` passes non-empty `socialLinks` from `ContactDetails` to `FooterProps`; `src/components/Footer.tsx` and `src/app/(frontend)/styles/base.css` render simple line SVG icons (`Instagram`, `Facebook`, `LinkedIn`, `YouTube`, `TikTok`, `X`, fallback globe) in the footer bottom bar with `aria-label` per network.
   - **Legal links:** `src/content/globals.ts` checks published `pages` so internal legal links (`/privacy-policy`, `/terms`, etc.) only appear in the footer when their Page is published.
   - **Office hours & Map link:** `src/content/types.ts`, `src/content/globals.ts`, and `src/components/GeneralBlockRenderer.tsx` (`case 'keyFacts'`) render `officeHours` as a 5th item in the Contact page's `.facts` row when filled and `"View on map"` (`target="_blank" rel="noopener noreferrer"`) under the office address when `mapLink` is set.
   - **Favicon & White logo:** `src/app/(frontend)/layout.tsx` exports `generateMetadata()` using `branding.favicon` when uploaded; `src/components/Header.tsx` uses `branding.whiteLogo` when transparent over dark heroes.
   - **Cookie notice:** Kept as an open decision; no cookie banner built.

## How an editor replaces a placeholder logo
1. Open `/admin` -> **Collections -> Partners**.
2. Open one of the `"Partner logo 1"`–`"Partner logo 6"` records (or delete all 6 and create new partner records).
3. Update **Name** to the partner's name, replace **Logo** with their SVG or transparent PNG (at least 600 px wide), set **Group** (`Hotels & resorts`, `Attractions`, or `Airlines & cruise lines`), optionally add **Website link**, check **Permission confirmed**, and click **Publish changes**.
4. To remove all placeholders at once, select `"Partner logo 1"`–`"Partner logo 6"` in the Partners list view and choose **Delete**.

## Verification
- `pnpm lint`: passed (exit code 0, `task-2691`)
- `pnpm typecheck`: passed (exit code 0, `task-2691`)
- `pnpm build`: passed (exit code 0, 71 static pages generated, `task-2703`)
- `pnpm exec tsx scripts/sync-dev-12e.ts`: passed (exit code 0, `task-2687` — pushed schema, uploaded `partner-logo-placeholder.svg`, seeded `"Partner logo 1"`–`"Partner logo 6"`, and added `partnersStrip` to `/about` and `/about/company-profile`)
- **Automated E2E tests:** Not written, changed, or run in Phase 12E per the 30 Nov 2026 rule.
