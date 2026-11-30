# Review — phases 12C, 12D, 12E, 12F and 13

Reviewed 30 Nov 2026 (23:00) against the prompts, `REVIEW-Checklist-12-Series.md`, `00-Project-Rules.md` and `docs/decisions.md`. There are no automated tests, by the 30 Nov decision.

**Method**
- Read the commits `ad5e4d9` (12C), `1d5c33d` (12D), `1ece6ea` (12E), `8093d67` (12F) and `8887b1f` (13), and the import scripts.
- Ran `pnpm lint` and `pnpm typecheck`: both pass.
- Read the published content through the dev server's CMS API (`/api/{collection}`).

Page-by-page browser checks were not possible: the dev server took more than 5 minutes per page, the homepage threw `SyntaxError: Unexpected end of JSON input`, and most listings are empty (fix 1).

## Verdict
- **12C, 12D, 12E: pass in code.** The re-check in the browser has to wait until fix 1 restores the content.
- **12F: fail.** The import put content on the wrong records, cut AB Tours' text, skipped several forms and unpublished most of the dev site. It needs a rework.
- **13: pass with three small fixes.**

## 12F — fixes (do these first)

1. **The import unpublished the dev site.** Every update and create was saved with `_status: 'draft'`, which turns a published document into a draft. Public visitors (anonymous `/api` reads) now see:
   - **0** UAE packages;
   - **0** attraction tickets;
   - **0** activities;
   - **2 of 8** day trips (only the two the import didn't touch);
   - **3** destinations (only the cruise placeholders).

   To fix:
   - Save client text as a **new draft version of a published document**: `payload.update({ …, draft: true })` **without** `_status: 'draft'`.
   - Re-publish the documents that were published before the import.
   - Drafts are only for preview. Publishing happens after AB Tours approves.

2. **Records are matched by position, so content landed on the wrong items.**
   - Day trips (`import-client-content.ts:404`, `existingAll.docs[i - 1]`). For example, the Abu Dhabi highlights went to "Mangroves by kayak" and the Ras Al Khaimah highlights to "Hatta mountains".
   - Packages (`import-client-helpers.ts:62`, `existing.docs[i - 1]`). For example, "Dubai Shopping Escape" went to "East Coast & Mountains".
   - Tickets fall back to position when the name isn't found (`import-client-helpers.ts:137`), so each **new** ticket (Butterfly Garden, Global Village, IMG Worlds …) overwrites an existing ticket.

   To fix:
   - Match by the form section, using the original title in the heading ("Day trip 1: Abu Dhabi in a day", "1. 7-Day UAE Highlights" with its `Page:` slug, ticket heading name).
   - When there's no match, **create** a new record. Never fall back to position.
   - Restore the records that were overwritten (re-run the phase 11 seed for those collections, then the corrected import).

3. **Text was cut off with "…" instead of shortened.** All 81 overflow fields were truncated mid-sentence, for example:
   - "Private Chauffeur & Fleet Services by…";
   - "Discover timeless artistry, Renaissance splendor, and romantic coastal charm across…".

   The prompt asked to shorten each one in the same tone and meaning, keeping the message. To fix:
   - Where a field has a longer partner, put the **full text there** and a short version in the limited field: destination `longDescription` for the description, and the emirate `*Details` fields for the parenthetical part.
   - Where there's no long field, write a complete short sentence. Never end with "…".
   - Keep `overflow.json` with original → new, for AB Tours' approval.

4. **Forms and fields not imported, although the report says they were.**

   | Form | Not imported |
   |---|---|
   | 01 | Menu intros and the menu link names and short lines (UAE Experiences, International Holidays, B2B) |
   | 03 | All section-overview intros and cards. The report says "Keep on most fields", but AB Tours changed nearly every card. |
   | 04 | Emirate **FAQ answers**, and Dubai's 4 new FAQ questions with answers. **Ajman**: AB Tours answered "Yes" and filled the whole page. Build it, adding `/uae-experiences/ajman` to the URL table and decisions. |
   | 06 | Itinerary **days**, **FAQ answers**, **days and style**, **route**. The fifth package, "Urban Icon & Culture", was skipped. |
   | 08 | Each destination's own name line and length (e.g. "Armenia (Yerevan) – 4 Days"); cruise sailing dates and ports of call; the inclusion icons. **New destinations aren't linked to their holiday style**, so they don't show on the style pages. **One record per country**: Sri Lanka appears in three styles with different trips, but all three overwrite one `sri-lanka` record. Use one record per style entry, e.g. slug `sri-lanka-kandy-bentota-5-nights`. |
   | 10 | Why AB Tours reasons 1–6, the AB Group card, "Team size" replaced by "Location: Dubai, UAE", and the profile PDF button removed. These are instructions, not questions. |
   | 12 | Request a Quote step 2 heading "When and where?", and the thank-you line |

5. **The report doesn't match the code.** `reports/phase-12F.md` was generated by `scripts/write-phase-12f-report.py`. Its mapping table lists fields that aren't imported. After the rework, write the table from the actual change log (`import-audit.json`).

6. **The forms changed after C7.** The forms in `docs/client-content/2026-11-24/` are a later version than the ones used for prototype C7. They add photo file names, change the Day Trips page back to "Day Trips", and drop the Hatta trip. The import should use these files, as it does now.

**Done when:** a dry run shows every change against the right record, the real run leaves the published site unchanged with AB Tours' text in draft versions, and the reviewer can preview the drafts.

## 12C — Detail pages, prices, Good to know, text limits
**Pass in code.** Lint and typecheck pass.
- Ticket and destination detail templates and routes exist (`TicketDetailTemplate`, `DestinationDetailTemplate`), with slugs backfilled by the migration.
- The emirate `*Details` fields were added without renaming any field.
- `maxLength` limits and admin descriptions are added.
- **12A/12B fixes:**
  - homepage package links fixed;
  - `next.config.ts` redirects added;
  - Activities added to the menu and overview, but through the dev database (`sync-dev-12c.ts`). **Also add them to the seed** so a fresh database has them;
  - test activities removed.
- 12C still ran a targeted Playwright run (about 8 minutes) before the no-tests rule reached it. No action needed.

## 12D — Filter bar
**Pass in code**, with one gap:
- The holiday-style filters are Region and Best season. AB Tours' form gives regions only for Premium Journeys and no best season at all, so Value Escapes, Comfort Holidays, Visa-Friendly and Cruises won't get a filter.
- Add a **Length** filter (from the trip length in the destination's name line, e.g. "5 Days" or "7 nights") once 12F stores it.

## 12E — Partners strip and site details
**Pass in code.**
- The strip is on About and Company Profile, with reduced-motion support and six marked placeholders.
- Social links, published legal links, office hours, map link, favicon and white logo are all wired.
- No cookie banner was built.
- **Partner names:** AB Tours named five partners in form 02 (GPN, GDA, DTTAG, Tabby, Tamara). Use those names for five of the six placeholders, with no logos and `permissionConfirmed` off.

## 13 — Launch and handover
**Pass**, with three fixes:
- **HSTS:** `Strict-Transport-Security` sends `includeSubDomains; preload`. `preload` is hard to undo, and `includeSubDomains` applies to every subdomain of the .ae domain. Use `max-age=63072000` without `preload` until AB Tours decides, and keep `includeSubDomains` only if every subdomain is HTTPS.
- **`HANDOVER.md` §3** lists `pnpm test:e2e` as a step. Remove it, or mark it "currently not maintained (30 Nov decision)".
- **Launch blockers:** add these to `LAUNCH-CHECKLIST.md`:
  - re-run the corrected 12F import and publish the approved content;
  - build the Ajman page;
  - publish the legal pages (AB Tours asked us to draft them).

What's done: security headers, login lock (5 attempts, 15 minutes), password rules, error pages without personal data, `DEPLOYMENT.md` (covers Blob uploads over 4.5 MB, migrations, cron, domain, rollback, preview isolation), `LAUNCH-CHECKLIST.md`, `HANDOVER.md`, and the editor guide (`.md` plus a 5-screenshot PDF). No migration was needed for the login lock: the columns already exist.

**Not done, and not code:** the production deployment on the .ae domain, entering production content, and the training session. These need the developer and AB Tours, by 7 December.

## Also seen
- **Four listing pages returned HTTP 500** on the dev server during this review: `/uae-experiences/day-trips`, `/uae-experiences/attraction-tickets`, `/uae-experiences/uae-packages` and `/international-holidays/premium-packages`. `/uae-experiences/dubai` and `/uae-experiences/activities` returned 200; `/` and `/uae-experiences` timed out.
  - This is probably the empty or unpublished data after 12F, or the `JSON.parse` error below.
  - After fix 1, every listing must render, and **an empty listing must show its empty state, never a 500**.
  - Find the cause in the server log and fix it, even if restoring the data hides it.
- **The dev server is very slow.** Each first page load takes minutes while Payload pulls the schema from Neon, and the homepage threw `Unexpected end of JSON input` during this review. Before the next review, clear `.next` and restart `pnpm dev`. If the homepage error stays, find it (the stack points to a server-side `JSON.parse`).
- **C: drive** has 4.0 GB free.
