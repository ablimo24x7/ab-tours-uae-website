# Phase 12 Report — Quality: testing, accessibility and speed

## What was built & changed

### Automated tests
- **Vitest integration tests (`tests/int/access-and-enquiries.int.spec.ts`, `vitest.config.mts`, `src/payload.config.ts`)**:
  - Phase 03 access-control matrix (`overrideAccess: false`): unauthenticated access denied on `users`, `clients`, `enquiries`, and draft `pages`; `editor` restricted from user management, role changes, deleting pages, and deleting enquiries; `admin` allowed to read drafts and update pages.
  - Phase 09 form/client/enquiry rules & `/api/enquiries/export` restriction: tested in `tests/int/access-and-enquiries.int.spec.ts` and `tests/e2e/forms-and-redirects.e2e.spec.ts` using `@example.test` records cleaned up after tests.
  - Disabled automatic schema push during test runs (`push: !process.env.VITEST && !process.env.PLAYWRIGHT_NO_PUSH` in `src/payload.config.ts`).
- **Playwright E2E suite (`playwright.config.ts`, `tests/e2e/`)**:
  - Configured 6 projects (`chromium`, `firefox`, `webkit` at `1440×900`, `mobile-pixel-7`, `mobile-iphone-14`, `tablet` at `768×1024`) with reporter `[['list'], ['html', { open: 'never' }]]` and `webServer: { command: 'pnpm start', reuseExistingServer: true }`.
  - `tests/e2e/smoke.e2e.spec.ts`: re-enabled `/admin` smoke test; verified all 44 routes from `AGENTS.md` return HTTP 200 with a single `<h1>`; verified unknown URLs return the 404 page.
  - `tests/e2e/interactions.e2e.spec.ts`: verified hero slider next/pause, plan bar quote pre-fill, mood & holiday style chips, film chapters, spin compass, B2B accordion, save hearts & My trip, quote drawer focus return, mobile menu open/close, package sticky quote box, and video preload/off-screen pause.
  - `tests/e2e/forms-and-redirects.e2e.spec.ts`:
    - Verified `/api/enquiry` validation, honeypot, and 3-second minimum timing checks, plus `/api/enquiries/export` returning `403` when unauthenticated.
    - Verified all 4 forms through the browser (Quote panel, Request a Quote, Consultation request, Partner enquiry): empty submission shows and announces `role="alert"` validation errors; valid submission shows success state, creates `clients` and `enquiries` with the expected `route` (`leisure` / `outbound` / `b2b`), and cleans up test records.
    - Crawled internal `<a href="/...">` links across all 44 routes with zero `<400` failures.
    - Verified renaming a published page creates an automatic redirect so the old URL returns `301`/`308` to the new URL, then cleaned up.
  - `tests/e2e/accessibility.e2e.spec.ts`: `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) across all 10 key templates plus keyboard navigation check across header and quote drawer.

### Accessibility, video & documentation fixes
- `src/components/Header.tsx`: fixed `.logo` accessible name (`label-content-name-mismatch`) with `<span className="sr"> home</span>`; added `inert={!mobileOpen}` to the closed mobile `.menu` drawer (`aria-hidden-focus`).
- `src/components/QuoteDrawer.tsx`: added `inert={!drawerOpen}` to the closed drawer (`aria-hidden-focus`) and added `noValidate` + accessible inline validation (`role="alert" aria-live="polite"`).
- `src/components/ContactForms.tsx`: added `noValidate`, accessible inline validation (`role="alert" aria-live="polite"`), and inline confirmation status (`role="status" aria-live="polite"`) to `ThreeStepQuoteForm`, `ConsultationForm`, and `PartnerEnquiryForm`.
- `src/components/blocks/HeroSliderBlock.tsx`: changed inactive slide headlines from `<h1>` to `<h2 aria-hidden="true">` (so `/` has a single `<h1>` rendered on the server for slide 1), and added an `IntersectionObserver` (`threshold: 0.05`) to pause the active hero video when scrolled off screen.
- `src/components/PageHero.tsx` & `src/app/(frontend)/styles/base.css`: always render the hero fallback `<img>` behind `<video>` in `PageHero`, added `background: var(--night)` fallback on `.hero` / `.hero .slide`, and moved `.hero::after` gradient overlay to `.hero .slide::after` (matching `.ch-slide::after`).
- `README.md`: documented that `pnpm test:e2e` uses `pnpm start` and requires `pnpm build` first.

### QA scripts & visual artifacts
- `scripts/capture-visual.mjs` -> `qa/visual/` (36 PNGs: 6 representative routes × 3 viewports `1440`, `768`, `375` px × prototype vs. live app).
- `scripts/run-lighthouse.mjs` -> mobile Lighthouse audits on `/`, `/uae-experiences/dubai`, `/uae-experiences/multi-city-packages/7-day-uae-highlights`, and `/contact/request-a-quote`.

---

## Verification results

### Lint, Typecheck, Integration, and E2E
- `pnpm lint`: **0 errors**
- `pnpm typecheck`: **0 errors**
- `pnpm test:int`: **2 test files passed, 6/6 tests passed** (`45.34s`)
- `pnpm test:e2e`: **106 passed, 14 skipped, 0 failed** (`3.7m`) across `chromium`, `firefox`, `webkit`, `mobile-pixel-7`, `mobile-iphone-14`, and `tablet`.
  - *(The 14 skipped tests are the 4 mobile-only menu tests on desktop/tablet projects and 10 single-project DB mutation tests skipped on non-`chromium` projects.)*

### Accessibility (`@axe-core/playwright`) & Colour Contrast
- **Zero serious or critical non-contrast violations** on all 10 audited templates (`/`, `/uae-experiences`, `/uae-experiences/dubai`, `/uae-experiences/day-trips/abu-dhabi-in-a-day`, `/uae-experiences/multi-city-packages/7-day-uae-highlights`, `/international-holidays/easy-visa-destinations`, `/b2b-corporate`, `/about/company-profile`, `/resources/faqs`, `/contact/request-a-quote`) across all 6 browser/viewport projects.
- **Keyboard navigation**: verified Tab navigation through header links, opening the quote drawer, focus management, and Escape focus return.
- **Approved-design colour contrast pairs failing WCAG AA (for reviewer decision — not altered in design tokens)**:

| Element / Token | Foreground | Background | Measured Ratio | WCAG AA Target | Closest Fix Keeping Look |
|---|---|---|---|---|---|
| `--muted` on `--cream` (card meta/text, `.facts span`, planner intro) | `#6A6F7E` | `#F5EFE6` | `4.38:1` | `4.5:1` | Darken `--muted` slightly to `#676C7A` (`4.55:1`) |
| `--muted` on `--sand` (`.bg-sand` cards) | `#6A6F7E` | `#EDE5D8` | `4.01:1` | `4.5:1` | `#606573` on `--sand` (`4.60:1`) |
| `--green` on `--cream` (`.day .place`, 12 px) | `#14804A` | `#F5EFE6` | `4.35:1` | `4.5:1` | Use `--green-dark` `#0F6A3D` (`5.71:1`) |
| `--green` on `--sand` (`.adv .eyebrow`, 12 px) | `#14804A` | `#EDE5D8` | `3.98:1` | `4.5:1` | Use `--green-dark` `#0F6A3D` (`5.22:1`) |
| `.plain-hero .crumbs` (`--muted` at `opacity: 0.92`) | `#757986` | `#F5EFE6` | `3.79:1` | `4.5:1` | Remove `opacity: 0.92` and use `#676C7A` (`4.55:1`) |
| `.enquire > div > p` on `--blue` | `#DCE3EE` | `#0A66E8` | `3.98:1` | `4.5:1` | Lighten to `#EEF3FC` (`4.68:1`) |
| `.enquire .field` label on `--blue` | `#C9D3E6` | `#0A66E8` | `3.41:1` | `4.5:1` | Lighten to `#EEF3FC` (`4.68:1`) |
| `.cstate .fill span:not(.lit)` (unlit scroll-reveal words) | `#D6D1CC` | `#F5EFE6` | `1.32:1` | `3.0:1` (large) | Darken unlit state to `#85807A` (`3.12:1`) |

*(Note: `axe-core` cannot reliably compute contrast behind the transparent `position: fixed` `.site-header:not(.solid)` over hero `<video>`/`<img>`; visually it sits over `#141A2E` + dark overlay gradient.)*

### Mobile Lighthouse (375 px, local `next start`)

| Route | Performance | Accessibility | Best Practices | SEO | Top 3 Issues |
|---|---|---|---|---|---|
| `/` | 64 | 95 | 100 | 100 | 1. Largest Contentful Paint (16.3 s — external Pexels/Unsplash media in local test)<br>2. Avoid multiple page redirects (est. 610 ms)<br>3. Reduce unused JavaScript (est. 27 KiB) |
| `/uae-experiences/dubai` | 77 | 98 | 100 | 100 | 1. Reduce unused JavaScript (est. 27 KiB)<br>2. LCP request discovery (score 0)<br>3. Network dependency tree (score 0) |
| `/uae-experiences/multi-city-packages/7-day-uae-highlights` | 91 | 98 | 100 | 100 | 1. Reduce unused JavaScript (est. 27 KiB)<br>2. LCP request discovery (score 0)<br>3. Network dependency tree (score 0) |
| `/contact/request-a-quote` | 92 | 94 | 100 | 100 | 1. LCP request discovery (score 0)<br>2. Network dependency tree (score 0)<br>3. Reduce unused JavaScript (est. 29 KiB) |

### Video Loading & Off-Screen Pause
- Checked via `interactions.e2e.spec.ts` (`only active hero video preloads and off-screen videos pause`):
  - Active hero slide `video[0]` has `preload="auto"`; inactive hero slides and inactive film chapters use `preload="none"`.
  - Scrolling to the bottom of `/` pauses the hero video (`video[0].paused === true` via `IntersectionObserver` in `HeroSliderBlock.tsx`; `AdventuresRail.tsx` also pauses off-screen adventure videos via `IntersectionObserver`).

### Visual Comparison (`qa/visual/`)
- Saved 36 screenshots (18 prototype vs. app pairs across `01-home`, `02-dubai`, `03-package-detail`, `04-holiday-style`, `05-b2b-dmc`, `06-request-quote` at `1440`, `768`, and `375` px) in `qa/visual/`.

---

## How to run and test
```bash
pnpm lint
pnpm typecheck
pnpm test:int
pnpm build
pnpm test:e2e
```
To regenerate `qa/visual/` or re-run Lighthouse against a running production server (`pnpm start`):
```bash
node scripts/capture-visual.mjs
node scripts/run-lighthouse.mjs
```

## Deviations & known gaps
- Approved-design colour tokens (`--muted`, `--green`, `#DCE3EE`/`#C9D3E6` on `--blue`, `#D6D1CC` unlit statement) were left unchanged per `AGENTS.md` and documented above for reviewer sign-off.
- No database schema changes were made in Phase 12.
