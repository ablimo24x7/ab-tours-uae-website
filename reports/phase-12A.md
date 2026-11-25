# Phase 12A Report — Rename "Multi-City Packages" to "UAE Packages"

## Summary of changes

### 1. URLs, redirects, and decisions log
- **New URLs**: `/uae-experiences/uae-packages` and `/uae-experiences/uae-packages/{package}`.
- **Permanent redirects**: Added `301` redirects in `src/seed/index.ts` (and applied to the dev database) from `/uae-experiences/multi-city-packages` → `/uae-experiences/uae-packages` and `/uae-experiences/multi-city-packages/{package}` → `/uae-experiences/uae-packages/{package}`.
- **Decisions log (`docs/decisions.md`)**: Added the 25 Nov 2026 row documenting the rename and single-emirate package support.

### 2. Changed labels, copy, and files
| File | What changed |
|---|---|
| `src/collections/Packages.ts` | Added `labels: { singular: 'UAE Package', plural: 'UAE Packages' }` (kept `slug: 'packages'` and DB tables unchanged) |
| `src/lib/urlResolver.ts` | Updated `COLLECTION_URL_PREFIX.packages` to `/uae-experiences/uae-packages` |
| `src/app/sitemap.ts` | Updated `STATIC_ROUTES` entry to `/uae-experiences/uae-packages` |
| `src/app/(frontend)/[[...segments]]/page.tsx` | Routed `b === 'uae-packages' && c` to `PackageDetailTemplate` |
| `src/content/cmsMappers.ts` | Updated package link card `href` to `/uae-experiences/uae-packages/${rel.value.slug}` |
| `src/components/PackageRows.tsx` | Updated row `href` to `/uae-experiences/uae-packages/${pkg.slug}` |
| `src/templates/PackageDetailTemplate.tsx` | Updated breadcrumb label/href to `UAE Packages` (`/uae-experiences/uae-packages`) |
| `src/templates/PackagesListTemplate.tsx` | Updated hero title/alt (`UAE Packages`), lead (`Packages in one emirate or across several, tailored to your dates, pace and budget.`), breadcrumb (`UAE Packages`), and `defaultInterest` (`UAE package`) |
| `src/lib/seo.ts` | Updated static SEO key/title/description to `/uae-experiences/uae-packages` and `UAE Packages`, and detail SEO match to `b === 'uae-packages'` |
| `src/blocks/homepageBlocks.ts` | Updated `PackagesStackBlockConfig` defaults (`UAE Packages`, `/uae-experiences/uae-packages`) |
| `src/content/static/site.ts` | Updated UAE Experiences nav item (`UAE Packages`, `One emirate or several`, `/uae-experiences/uae-packages`), intro copy, and `quotePlannerOptions` (`UAE package`) |
| `src/content/static/homepage.ts` | Updated `planBar` option (`UAE Packages`) and `packagesStack` defaults |
| `src/seed/pages.ts` | Updated seeded `uae-packages` page (`title: 'UAE Packages'`, `slug: 'uae-packages'`, new lead, `defaultInterest: 'UAE package'`) |
| `src/seed/index.ts` | Added `301` redirect seeding from `/uae-experiences/multi-city-packages` and `/uae-experiences/multi-city-packages/{slug}` |
| `docs/decisions.md` | Added 25 Nov 2026 decision row |
| `tests/e2e/smoke.e2e.spec.ts`, `interactions.e2e.spec.ts`, `accessibility.e2e.spec.ts`, `forms-and-redirects.e2e.spec.ts` | Updated package URLs, added permanent redirect check for old `multi-city-packages` URLs, and added single-emirate package test |

### 3. Single-emirate packages & enquiry data
- `Packages.route` (`hasMany: true` on `emirates`) accepts one or more emirates. `PackageRows.tsx` and `PackageDetailTemplate.tsx` only render `<i aria-hidden="true" />` connectors for `idx > 0`, so a single-emirate route renders the emirate name on its own without a connector.
- `Enquiries.interestedIn` is a free-text field (not a select), and `Enquiries.route` remains `leisure` / `outbound` / `b2b`, so existing enquiry records keep their stored values untouched.

### 4. Schema / column changes
- **None.** Collection slug (`packages`) and all database tables/columns were left unchanged, so `pnpm dev` will not ask any schema questions.

---

## Verification
- `Select-String` across `src/` and `tests/` (excluding `migrations`): only `src/seed/index.ts` (301 redirect sources) and `tests/e2e/forms-and-redirects.e2e.spec.ts` (redirect test) reference `multi-city`.
- `pnpm lint`: **0 errors**
- `pnpm typecheck`: **0 errors**
- `pnpm build`: **passed** (71/71 static pages generated)
- `pnpm test:e2e`: **113 passed, 19 skipped, 0 failed** (`3.1m`) across all 6 projects, including:
  - `/uae-experiences/uae-packages` and `/uae-experiences/uae-packages/7-day-uae-highlights` returning 200 with a single `<h1>`
  - `/uae-experiences/multi-city-packages` and `/uae-experiences/multi-city-packages/7-day-uae-highlights` redirecting permanently (`301`/`308`) to the new URLs
  - Single-emirate test package (`Dubai Only Escape`) rendering with one route stop (`Dubai`) and zero connectors, then cleaned up
  - Full-site internal link check with zero broken links
