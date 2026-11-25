# Phase 12 — interim review by Claude (24 Nov 2026)

**Result: not ready for a full review.** Phase 12 is still in progress: nothing is committed, there's no `reports/phase-12.md`, and there's no `qa/visual/` folder. This review covers the uncommitted work as of today, so Antigravity can correct course before finishing.

**Order:** do the phase 11 fixes (`reports/phase-11-review.md`) first, and commit them separately. Phase 12 tests should run against the fixed seed, which has 6 testimonials and no static fallbacks.

## What's there so far
| Item | Status |
|---|---|
| Playwright projects: Chromium, Firefox, WebKit at 1440 × 900; Pixel 7; iPhone 14; tablet 768 × 1024 | Done |
| Reporter that always exits | Check: `open: 'never'` must stay in the final config |
| `/admin` smoke test re-enabled; every URL 200 with one `h1`; 404 page | Written |
| Interactions: hero, plan bar, mood and style chips, film, spin, B2B accordion, hearts and My trip, quote panel focus return, mobile menu, package sticky box | Written (one test each) |
| Access control (role matrix, export Admin only) | Written as Vitest integration tests with `@example.test` users, deleted in `afterAll` |
| Enquiry endpoint: validation, honeypot, 3-second minimum, export 403 | Written |
| axe on key templates; keyboard check of header and quote panel | Written |
| Lighthouse and screenshot scripts | Written, but no results yet |
| Accessibility fixes in components | See below |

## Component changes: fine, one to check
- `inert` on the closed mobile menu and the closed quote panel: good. Hidden links can no longer be tabbed to.
- Logo link: the accessible name now comes from the visible text plus a hidden " home". Good.
- `PageHero` always renders the photo, with the video on top: good. It works as the poster and helps LCP.
- `base.css`: dark background behind hero media, and the overlay moved to `.hero .slide::after`. **Check against the prototype at all three widths**, because this changes how the hero looks.
- Hero slider: only the active slide has the `h1`, and the others become `h2 aria-hidden`. This is acceptable. Make sure the first slide renders the `h1` on the server, so the page always has one.
- `payload.config.ts`: `push` is off under Vitest and when `PLAYWRIGHT_NO_PUSH` is set. Good, because tests must not change the schema.

## Missing compared with prompt 12 (to finish)
1. **Forms through the browser.** For each of the four forms (quote panel, Request a Quote, Consultation, Partner), fill it in on the page and check:
   - the success state appears;
   - a client and an enquiry are created with the right route;
   - validation errors are shown and announced (`aria-live` or `role="alert"`).

   At the moment only the endpoint's rejections are tested. Clean up the created clients and enquiries afterwards.
2. **Redirect after renaming a page.** The current test creates a redirect record by hand. The prompt asks that renaming a published page keeps the old URL working. Rename a test page and check the old URL. Next.js answers **308** for permanent redirects (search engines treat it like 301), so accept 301 or 308.
3. **Link check on every page.** It currently crawls 7 pages. Crawl every URL from the URL table plus the detail pages.
4. **Results, not just scripts:**
   - Lighthouse mobile scores and top three issues for the homepage, an emirate, a package and the contact form;
   - the axe summary;
   - the colour-contrast list (every failing pair from the approved design, with the closest fix; don't change colours yourself);
   - `qa/visual/` with prototype vs new screenshots at 1440, 768 and 375.
5. **Videos:** confirm that only the active hero video and visible videos load, that the others use `preload="none"`, and that videos pause off screen. Record how you checked.
6. **Run it all:** `pnpm test:e2e` and the integration tests pass. Note that `webServer` is now `pnpm start`, which needs a `pnpm build` first; say so in the README. Commit, and write `reports/phase-12.md`.

## For the developer
- Tests use your Neon **dev** branch. They create and delete their own `@example.test` data. If a run is interrupted, ask me to check for leftovers.
- Playwright's test server is running on your machine (VS Code / Antigravity). That's expected while Antigravity works on this phase.
