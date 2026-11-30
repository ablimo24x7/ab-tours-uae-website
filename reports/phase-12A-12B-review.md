# Review — phases 12A and 12B

Reviewed 30 Nov 2026 against `prompts/12A-…`, `prompts/12B-…`, `REVIEW-Checklist-12-Series.md` and `00-Project-Rules.md`.

**Method**
- Read the commits `4c17047` (12A) and `8ad48df` (12B).
- Ran `pnpm lint` and `pnpm typecheck`: both pass.
- Opened the pages on the dev server, connected to the Neon `dev` branch.

**Verdict:** both phases are close. Fix the items below before 12C is committed.

## 12A — UAE Packages rename

| Check | Result |
|---|---|
| New URLs work; old URLs redirect permanently (list and detail) | **Pass.** Both old URLs return 308, which is permanent. |
| No visible "Multi-City" text | **Fail.** See fix 1. |
| Single-emirate package renders without an empty connector | Pass (test package in the e2e run) |
| Old enquiries keep their values; collection slug unchanged | Pass. `interestedIn` is free text; the slug is still `packages`. |
| Decision row added; `00-Project-Rules.md` untouched | Pass |

### Fixes
1. **Homepage package panels still link to the old URL.** `src/components/blocks/PackagesStackBlock.tsx:43` builds `/uae-experiences/multi-city-packages/${pkg.slug}`. All 4 homepage panels go through a redirect. Change it to `/uae-experiences/uae-packages/${pkg.slug}`. The report said the grep found no other uses; this one was missed.
2. **The redirects exist only in the seed.**
   - They are created by `pnpm seed` (`src/seed/index.ts`, step 16), so production will only have them if the seed is run there.
   - Add them as permanent redirects in `next.config` (`redirects()`, `permanent: true`) for `/uae-experiences/multi-city-packages` and `/uae-experiences/multi-city-packages/:slug`, so every deployment has them.
   - Keep the seed entries or remove them; just don't have both conflict.

## 12B — Activities

| Check | Result |
|---|---|
| Field list matches AB Tours' activities file, column by column | **Pass.** The mapping table in the report is correct (Name, Emirate, Photo, What's included, Ticket types, Price). |
| Activity detail reuses the day-trip detail template | Pass. `DayTripDetailTemplate` is shared, with Activity labels and breadcrumb. |
| Emirate page: section and jump link say "Activities", activities first, at most 6 cards, "All activities in {emirate}" link | Pass (checked on `/uae-experiences/dubai`) |
| Old `sectionControls` for day trips still apply | Pass. The key stays `dayTrips`; only the admin label changed. |
| Empty fields hide their rows; nothing booking-like | Pass |
| Activities in the UAE Experiences menu and overview page | **Fail.** See fixes 3 and 4. |
| Migration | Pass. It only adds the activities tables and updates the card-grid source options; no existing columns are dropped. |
| `pnpm test:e2e` passes | **Fail.** See fix 6. |

### Fixes
3. **Activities is not in the header menu.** The live UAE Experiences dropdown lists Dubai … Day Trips, UAE Packages, Attraction Tickets, with no Activities. The report says the `header` global was edited in the dev database and `src/content/static/site.ts` was updated, but the menu renders from the CMS global, and that change isn't showing.
   - Add "Activities" after "Day Trips" in the header global, through the seed, so it is repeatable.
   - Confirm it shows on the dev server.
4. **The UAE Experiences overview page (`/uae-experiences`) has no Activities card.** 12B asked for it. Add it next to Day Trips, in the seed's overview page.
5. **Test activities are left in the dev database.** `/uae-experiences/activities` shows 4 items named "Test … 1796028763597", and they also appear on the Dubai and Abu Dhabi pages.
   - Make the 12B test clean up in `afterAll`/`finally`, so a timed-out run still deletes its documents.
   - Delete the four leftovers now.
6. **The e2e suite is not green: 15 failed.** The report calls them pre-existing, but the same whole-site tests passed in 12A (113 passed).
   - The likely cause is the test setup. `playwright.config.ts` has `webServer: { command: 'pnpm start', reuseExistingServer: true }`, so when the dev server is running on port 3000 the suite runs against the dev server. There, each first page load compiles, and Payload pulls the schema from Neon; one page took 2.9 minutes in this review. 12B also fixed `workers` at 2.
   - Re-run the full suite with the dev server stopped, against `pnpm build && pnpm start`.
   - Also split the two 180-second whole-site loops (`smoke.e2e.spec.ts:57`, `forms-and-redirects.e2e.spec.ts:217`) into one test per URL, so one slow page can't fail the whole loop.
   - The phase passes when the suite passes.

### Notes (no change needed now)
- **Emirate filter in links:** "All activities in {emirate}" links to `?emirate={slug}` (for example `dubai`). 12D's filter must read the emirate **slug** from the URL.
- **Detail lookups load everything:** `getActivity()` loads every activity at depth 2 to find one. That's fine at 24 items, but use a `where: { slug }` query when convenient.
- **Category options:** they come from the prompt; AB Tours' file has no categories, so the field stays optional and unused for now.

## 12C — current status (30 Nov, 16:20)
12C has made **no file changes since 12B was committed at 15:22**. Since 15:26 it has been waiting on a one-off command: `pnpm exec tsx -e "…"`, a multi-line inline script that lists seed text over the new limits. The process has used no CPU for about 55 minutes. On Windows, a multi-line `-e` argument through `cmd` is mangled, and `tsx` waits for input that never comes. That breaks the 3-minute rule in `00-Project-Rules.md`.

**Send to Antigravity:** cancel that command. Put the length check in a file, `scripts/check-text-limits.ts`, ending with `process.exit(0)`, run it with `pnpm exec tsx scripts/check-text-limits.ts`, and carry on with 12C. Do 12A fixes 1–2 and 12B fixes 3–6 in the same session, before committing 12C.
