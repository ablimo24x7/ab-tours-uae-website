# Phase 11 — review by Claude (24 Nov 2026)

**Result: not passed yet. There's one real bug and two smaller fixes.** The seed fills the dev database well. All 61 routes return 200 with CMS content, and the text I spot-checked matches the prototype.

## How I tested
- Read `src/seed/` (index, pages, media helper, rich text) against prompt 11.
- Counted rows in the Neon `dev` branch with psql.
- Ran a review dev server on port 3100 and checked every route, plus the detail pages listed from the database.
- Ran `pnpm seed` again to check that a re-run creates no duplicates.

## Results
| Check | Result |
|---|---|
| 6 emirates, 8 day trips, 4 packages, 6 tickets, 8 adventures, 5 B2B services, 6 guides, 3 blog posts, 9 FAQs | Pass |
| 5 holiday styles + bespoke (6), 9 destinations | Pass |
| 18 partners (6 per group) | Pass |
| **6 testimonials** | **Fail: only 1 in the database** (see bug 1) |
| 143 media files, credit "Placeholder — Unsplash/Pexels", caption "Replace with AB Tours content", no duplicate filenames | Pass |
| 22 pages, all published, each with the right parent (`about/…`, `contact/…`, `resources/…`, `uae-experiences/…`) | Pass |
| Homepage blocks in C6 order | Pass |
| 40 section and page routes + 21 detail pages (8 trips, 4 packages, 6 guides, 3 posts) | Pass, all 200; `/nope` gives 404 |
| Seeded pages render from the CMS (`/api/media/file/…`), not the static files | Pass, apart from one homepage card (fix 3) |
| Text spot-checks (bespoke steps and intro, testimonial and name placeholders) | Pass, identical to the prototype |
| Re-run: no duplicates | Pass. Counts unchanged after a second run. A full re-run took **24 minutes** (1,446 s) against Neon, because every document is updated one by one; run it in the background. |
| Production guard: refuses without `--allow-production`; `--reset` blocked in production | Pass (code) |
| Admin and Editor only from `SEED_*` environment variables, never hard-coded | Pass |
| Lint, typecheck | Pass (Antigravity's run) |

## Bug 1: five of the six testimonials are lost
`src/seed/index.ts` upserts testimonials by `name`. In the prototype every author is the same placeholder, `[Name]`, so each testimonial overwrites the previous one. The database ends with one testimonial: "[Testimonial 6 from the CMS.]". The Testimonials page and the homepage show 1 instead of 6.

## Fix 2: remove the static fallbacks now that the seed exists
`src/content/index.ts` still falls back to `src/content/static/` when a collection has no published documents, **or when the database query throws** (the `catch` blocks). Phase 05 planned to remove this after phase 11. Without the fix:
- if AB Tours deletes or unpublishes all the placeholder testimonials, partners or FAQs, the prototype placeholders come back on the live site;
- a database error silently shows prototype content instead of failing visibly.

The static files must **stay**, because the seed reads them.

## Fix 3: homepage "Bespoke" card isn't editable
On the homepage holiday-styles filter, the Bespoke card comes from `def.bespokeCard` in `RenderBlocks.tsx`, with a hard-coded Unsplash photo. There's no CMS field for it. Build it from the `bespoke-itineraries` holiday style document (title, cover image, intro, link) so it changes when that document changes. No schema change.

## Smaller notes (no fix needed now)
- Re-running the seed **overwrites** any edits made in the CMS to seeded items (it updates by slug or name). That's fine for dev. On production, run it **once**, on the empty database, and never again after AB Tours starts editing.
- Blog posts get today's date on every run (`publishedDate: new Date()`).
- All six emirates show the same first three UAE FAQs; AB Tours can change these per emirate in the CMS.
- Partners and testimonials are seeded with `permissionConfirmed` / `consentGiven` set to true so the placeholders show. AB Tours must replace them with real, approved items before launch.
- The seed didn't create an Admin because `SEED_ADMIN_*` wasn't set. Your existing Admin and Editor are untouched.

## Fix list for Antigravity
> Phase 11 review fixes. Do only these, then return to phase 12:
> 1. **Testimonials (bug).** In `src/seed/index.ts`, stop upserting testimonials by `name`, because every placeholder author is `[Name]`. Upsert by `quote` instead (each placeholder quote is unique). Re-run `pnpm seed` on dev and confirm the database has 6 testimonials and `/about/testimonials` shows 6.
> 2. **Remove the static fallbacks in `src/content/index.ts`.**
>    - Loaders return only CMS documents: an empty list when there are none, and let database errors throw instead of falling back.
>    - Keep `src/content/static/` (the seed uses it).
>    - In `src/app/(frontend)/[[...segments]]/page.tsx`, a route whose seeded Page is missing or unpublished gives 404 instead of the static template.
>    - Check that every route still returns 200 with the seeded database.
> 3. **Homepage Bespoke card from the CMS.** Build the holiday-styles filter's Bespoke card from the `bespoke-itineraries` holiday style document (title, cover image, intro, link) instead of `def.bespokeCard`. No schema change.
> 4. Run lint, typecheck and build. Commit the phase 11 fixes **separately** from the phase 12 work already in the working tree, and add a "Fixes" section to `reports/phase-11.md`.

## For the developer
- Phase 12 work has already started: tests, Lighthouse scripts and small changes to `Header`, `PageHero`, `QuoteDrawer` and `payload.config.ts` are uncommitted in the working tree.
- `main` is now 13 commits ahead of GitHub. You can push phases 04–11 now; the seed doesn't run on Vercel by itself.
- To seed production later: point a terminal at the production database **only for that one command**, set `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` and `BLOB_READ_WRITE_TOKEN` (so the photos and videos go to Vercel Blob, not your disk), and run `pnpm seed -- --allow-production` with `NODE_ENV=production`. Do it once, before AB Tours starts editing.

---

# Phase 11 — re-check (24 Nov 2026)

**Result: passed.** Commit `76bd05a` fixes all three items. It's separate from the phase 12 work, which is still uncommitted.

| Fix | Result |
|---|---|
| 1. Testimonials upserted by `quote` | Pass. The dev database has **6** testimonials, and `/about/testimonials` shows all 6. |
| 2. Static fallbacks removed | Pass. `src/content/index.ts` no longer imports `static/` and has no `catch` fallbacks. The router no longer renders static templates: a missing or unpublished Page gives 404, and so does an empty homepage. |
| 3. Homepage Bespoke card from the CMS | Pass. Title, text and photo come from the `bespoke-itineraries` holiday style; the photo is served from `/api/media/file/…`. |

Tested on a review dev server (port 3100, now stopped):
- **60 routes all 200.** That's 39 section and page routes, 8 day trips, 4 packages, 6 guides and 3 blog posts.
- `/nope` gives 404.
- No direct Unsplash images on the homepage, Day Trips, Company Profile or Contact.
- One `h1` per page checked.
- Lint and typecheck pass.

## Notes (no fix needed now)
- **Connection resets:** while the dev server was starting, Neon reset one connection during Payload's schema check (`ECONNRESET`); it recovered by itself. Now that the fallbacks are gone, a database error shows an error page instead of prototype content. If a page errors right after `pnpm dev` starts, reload it.
- **Unused templates (phase 13 cleanup):** `DayTripsListTemplate`, `PackagesListTemplate`, `TicketsTemplate`, `AboutTemplates`, `ContactAndLegalTemplates` and `OverviewTemplate` are no longer used. Delete them.
- **Remaining static references:**
  - `BespokeTemplate` and the homepage Bespoke card still fall back to a prototype photo if the bespoke style has no cover image or is missing.
  - `RenderBlocks` uses the prototype's homepage text as defaults for empty block fields.

  Both are acceptable for launch.
