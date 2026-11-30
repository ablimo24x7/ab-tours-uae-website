# Review checklist — phases 12A–12F

Use this together with "Checks for every phase" in `REVIEW-Checklist.md`.

**Testing (decision of 30 Nov 2026):** no Playwright or other automated tests in 12C–12F.
- Each phase passes on lint, typecheck and build.
- The reviewer then checks every item below in the browser on the dev server, at 1440, 768 and 375 px where layout matters.
- A phase that adds or changes e2e tests, or waits on a Playwright run, fails the "only what the prompt asked" check.

**12A UAE Packages rename**
- [ ] New URLs work. Old URLs return 301 to the new ones, both for the list and for a detail page.
- [ ] No visible "Multi-City" text remains on any page, menu, footer, form option or quote prefill.
- [ ] A single-emirate package renders without an empty route connector.
- [ ] Old enquiries still show their stored interest value. No data was lost and the collection slug is unchanged.
- [ ] The decision is added to `docs/decisions.md`. `00-Project-Rules.md` is untouched.

**12B Activities**
- [ ] The field list matches AB Tours' activities file column by column. The report shows the mapping.
- [ ] The activity detail reuses the day trip detail template; it is not a new design.
- [ ] Emirate pages: the section and jump link say "Activities", show activities before day trips, show at most 6 cards, and the "All activities in {emirate}" link opens the list already filtered.
- [ ] Old `sectionControls` for day trips still apply.
- [ ] Empty fields hide their rows. Nothing is booking-like.

**12C Detail pages and full form data**
- [ ] Ticket and destination detail pages exist. Slugs were backfilled by a migration. Cards link to the detail pages.
- [ ] A destination under the wrong style returns 404. The breadcrumb follows the style in the URL.
- [ ] Prices on cards come from the shared renderer only. Day-trip and activity cards show their own duration.
- [ ] The emirate "More about visiting" block shows only when a details field is filled.
- [ ] Text limits are on the card and tile fields, shown in the admin, and not enforced by cutting text with CSS.
- [ ] Every "no place" row in `docs/form-field-check.md` for forms 04, 05, 07 and 08 now shows on a page.

**12D Listing filters**
- [ ] The filter bar appears under the hero only when there are more than 6 items, and the block option can turn it off.
- [ ] Filter state is in the URL. A filtered URL opens filtered. The count is announced. "Nothing matches" and "Clear filters" work.
- [ ] Show more works, and every item is in the HTML.
- [ ] Keyboard use and `aria-pressed` work. Reduced motion is respected. On phones the chips scroll without page overflow.
- [ ] The look comes from existing C6 chips.

**12E Partners strip and site details**
- [ ] The strip is on Company Profile and About Us, pauses on hover and focus, and is static with reduced motion.
- [ ] Placeholders are clearly marked, seed-only, and use no real names or logos.
- [ ] Social links, office hours, map link and legal links show only when set, and are accessible.
- [ ] No cookie banner was built.

**12F Load AB Tours' content**
- [ ] Only the yellow column was used. "Keep" and blank cells kept the current values.
- [ ] Parsed JSON is committed. Dry-run output and the real run match.
- [ ] The import is idempotent. Changes went in as drafts. Production was not touched.
- [ ] Every shortened text is listed with its original. Nothing is published before AB Tours approves.
- [ ] No content was invented. Questions found in the forms are listed for Beetrix360.
- [ ] Spot check five pages in the dev server against the filled forms.
