# Phase 15A review (commit 450c2d7)

## Result: almost passed, with 2 fixes needed before pushing

Lint passes and typecheck passes (checked again by Claude).

## What was checked and is correct

| Item | Result |
|---|---|
| 1. Ticket and activity detail pages | Matches the C7 `itemDetail()` layout. It has two columns (`.wrap.detail`), key facts, the green "What's included" box and the sand "Ticket types / Options" box, the note, and a sticky "Request a quote" form on the right. The bottom form band is gone. Activities show "More in {Emirate}" like C7. Day trip pages are unchanged. |
| 1. Listing cards | Match C7 `itemCard`: a "Tickets" or "Activity" tag, the emirate, the price with the tag icon, and "See details" plus "Request a quote". The filler text is removed. |
| 2. Missing packages | "Adrenaline Emirates" and "Adrenaline Northern Emirates" are added with text from the client file. The script only creates packages that don't exist yet, never updates them, and supports `--dry-run`. |
| 3. Holiday JSON text | `longDescription` is removed everywhere. A day-by-day field (`days`) is added and shown as an accordion. |
| 4. Form message | "[response time]" is gone. A new **Form Settings → Messages** group lets the team edit each form's thank-you text, and `{name}` works in it. |
| 5. Search, filters, sort | There is a search box, dropdown filters, and a sort menu (Recommended, price low to high, price high to low, name A–Z). "Price on request" items go last. The URL keeps `q` and `sort`. Packages also get the toolbar. |
| Migration | Made with `migrate:create`. It only adds the `days` tables and the message columns, and drops `long_description`. **It does not touch `media._objectkey`.** |

## Fix 1 (must fix): new packages will get stock photos on the live site

`scripts/add-missing-packages.ts` reads the client photos from
`E:\AB Group Planning\AB Tours UAE Website Content\Images\...`.
That folder exists only on your PC. On Vercel the files are missing, so the script falls back to the shared stock photos (`IMG.dunes`, `IMG.jais`, `IMG.fujairah` twice, `IMG.sharjah` twice, and so on). That is the same duplicate-image problem the client complained about.

The client photos are also 2.2–5.2 MB each. After 15B adds the 2 MB limit, the server would reject them anyway.

**Fix:**
- Resize and compress the 12 photos (6 per package, the SeaWorld one included) to **under 2 MB each**, for example about 2000 px wide at JPEG quality 80.
- Commit them into the repo, for example `scripts/assets/adrenaline/`.
- Make the script read them from that folder relative to the repo, not from `E:\`.
- If a file is missing, the script must stop with an error, not fall back to stock photos.

## Fix 2 (should fix): the CMS "Form error message" is never shown

`errorMessage` is only sent back when the form **succeeds**, and no form reads it. When a form fails, visitors still see the hard-coded "Unable to submit enquiry." So editing that field in the dashboard does nothing.

**Fix:** use the Form Settings error message on the route's failure responses. Keep showing specific validation messages, such as a missing email, as they are now. Make every form show the message it receives.

## Fix 3 (should fix): the listing sort moves page elements behind React's back

`FilterableListing` sorts by moving the card elements with `appendChild`. React built those elements, and moving them can cause "removeChild / insertBefore" errors after re-renders or page changes.

**Fix:** don't move the elements. Set `style.order` on each card instead. `.cards` is already a grid. For the packages layout (`layout="rows"`), make the wrapper `display:flex; flex-direction:column`. The rest of the filter logic stays as it is.

## Notes (no code change)

- **Long description data:** the migration permanently deletes `long_description` on live. That is what was asked for, and that field only holds the broken JSON text.
- **Dev database not updated:** the dev database doesn't have the new columns yet. Running `pnpm dev` stops at a "delete long_description? (y/N)" prompt, and with that prompt skipped every page fails with a 500 error. So Claude couldn't check the pages in the browser. Antigravity should apply the migration to the **dev** database (`pnpm payload migrate`) and confirm that `pnpm dev` starts without the prompt.
- **Screenshots missing:** the report has no screenshots. Add the 1440 px and 375 px screenshots after the dev database is updated.
- **Deploy order:** after pushing, set `RUN_ADD_PACKAGES_ONCE=true` for one deploy and then remove it. Only do this after Fix 1, or live gets stock photos.

---

# Re-review of the fixes (not committed yet)

Lint passes and typecheck passes (checked by Claude).

| Fix | Result |
|---|---|
| 1. Package photos | **Passed.** The 12 client photos are compressed (170–600 KB each) and saved in `scripts/assets/adrenaline/`. The script reads them from the repo and stops with an error if one is missing. It no longer falls back to stock photos. |
| 2. Form error message | **Passed.** Failure responses now use the Form Settings error message (spam check, bad request, server error). Specific messages such as "check the required fields" and "too many submissions" stay as they were. The forms already show the message they receive. |
| 3. Sorting | **Passed.** Cards are no longer moved. Each card gets a CSS `order` instead, and package rows sit in a flex column. |

**Small note (cosmetic, OK to leave):** package rows alternate their image left and right based on their position in the page code. After sorting or filtering, two rows next to each other can have the image on the same side.

**Dev database:** Claude applied the 15A migration SQL to the dev database. The new columns and tables exist and `long_description` is gone. Don't run `payload migrate` on the dev database.

**Still to do:** commit the fixes, and add the 1440 px and 375 px screenshots.

## Browser check (Claude, dev server)

| Page | Result |
|---|---|
| Ticket detail (`/attraction-tickets/dubai-frame`) | Two columns at 1440 px (742 px + 380 px). The form is on the right, and there's no bottom band. Facts: Emirate Dubai · Ticket type Standard · Price From AED 50 per person. The included and ticket-types boxes are present. |
| Tickets list | 21 cards, all tagged "Tickets", each with a price line and "See details". |
| Activities list | 24 cards, all tagged "Activity", each with a price line and "See details". |
| UAE Packages | 7 packages, including Adrenaline Emirates and Adrenaline Northern Emirates. The rows use the new flex layout. |
| Cruise destination page | No more JSON text. The day-by-day accordion stays hidden until days are added in the CMS, as designed. |
| "[response time]" | Doesn't appear anywhere. |

**15A passes.** It's ready to push once the fixes are committed.
