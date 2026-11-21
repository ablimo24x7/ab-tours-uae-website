# Phase 07 — review by Claude (21 Nov 2026)

**Result: not passed yet — two fixes.** The templates work in the production build. The dev server, though, returns 500 as soon as the CMS has real content, and several "section controls" fields in the admin do nothing.

## How I tested
- I created a temporary emirate, day trip and package through the Local API, with a hidden section, heading overrides and an extra section on the emirate. I loaded their pages on a production build (port 3100) and on your dev server (port 3000), then deleted everything.
- The CMS is back to 0 emirates, day trips, packages and pages, and your dev server pages return 200 again.

## Results
| Check | Production build | Dev server |
|---|---|---|
| Emirate page from CMS: intro, day trip and package listed, extra section shown, the "{name} experience" quote pre-fill | Pass | Content renders, but **status 500** |
| Emirate: hidden "story" section is gone | Pass | same |
| Emirate: "day trips" heading override shown | Pass | same |
| Day trip detail: highlights, included, "From AED 1,234", "Day trip: {title}" pre-fill | Pass | **500** |
| Package detail: itinerary days, included, shaped around you, "on request" price | Pass | **500** |
| Day trips list shows the CMS trip | Pass | **500** |
| Homepage while CMS content exists | Pass (200) | **500** |
| An emirate that exists only in the static data (`/uae-experiences/dubai`) once the CMS has emirates | 404 — correct: the fallback switches off per collection | 404 |
| Lint, typecheck, build | Pass | — |
| Pushed | No. `main` is 6 commits ahead of GitHub. | — |

**Dev-server 500.** The page HTML contains the full content, followed by a Next.js error `NEXT_HTTP_ERROR_FALLBACK;404` thrown from `CatchAllPage`. That means a `notFound()` runs during the dev render after the page has already started streaming. It only happens when a collection has CMS documents. With the static fallback data, the same pages return 200. Your dev server started at 23:34, before the phase 07 commit, so a stale dev bundle is possible. But this has to be checked: after the seed in phase 11, every page will use CMS data.

**Section controls that do nothing.** The admin offers a heading and an intro override for every section, but the templates only use some of them:

| Template | Uses | Fields shown in the admin but never used |
|---|---|---|
| Emirate | headings: story, adventures, dayTrips, packages, tickets, faqs, enquiryBand. Intros: adventures, enquiryBand | goodToKnow heading; the intro on story, dayTrips, packages, tickets, goodToKnow, faqs |
| Day trip | headings: faqs, enquiryBand. Intro: enquiryBand | keyFacts, highlightsAndIncluded and gallery headings and intros; faqs intro |
| Package | heading: faqs | summary, itinerary and included headings and intros; faqs intro |

An editor who fills these in sees no change on the site.

## Fix list for Antigravity
> Phase 07 review fixes. Do only these:
> 1. **Dev server 500 with CMS content.**
>    - Ask the developer to restart `pnpm dev`, then create one Emirate in `/admin` (name and intro only) and open `/uae-experiences/{its-slug}` and `/`.
>    - If either returns 500 (check the browser Network tab, or ask the developer for the dev terminal output), find the `notFound()` that runs after rendering starts in `src/app/(frontend)/[[...segments]]/page.tsx` or what it calls, and fix it. Possible causes to check: metadata or params resolution that calls a loader returning nothing in dev; a branch that renders and then falls through to the final `notFound()`.
>    - The production build already returns 200 for the same content; the dev server must too.
>    - Tell the developer to delete the test Emirate afterwards.
> 2. **Section controls must match the template.**
>    - Change `sectionControlsField` so each section declares which overrides it supports (for example `{ key, label, heading: true, intro: false }`), and show only those fields in the admin.
>    - Where the prototype design shows a heading for a section, render the override (for example the day trip gallery or highlights headings, and the package itinerary heading if the template shows one).
>    - Where the design has no heading (key facts bar, package summary), offer **Hide** only.
>    - Check the migration impact. Removing fields drops their columns, which is fine because they're empty. Create a migration if the schema changes.
> 3. Run lint, typecheck and build, commit, and update `reports/phase-07.md` with the cause of fix 1.

## Before pushing
Push only after fix 1. Otherwise the same 500s could reach Vercel if they're not dev-only.
