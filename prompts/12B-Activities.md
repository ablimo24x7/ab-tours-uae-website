# 12B — Activities in each emirate

Follow `00-Project-Rules.md`. Background: `prompts/12-Series-README.md`.

AB Tours asked (23 Nov 2026) for the **"Day trips"** section on emirate pages to become **"Activities"**. It should cover everything to do in that emirate, such as desert safari, bungee jumping and dhow cruises. AB Tours is sending a separate **UAE activities file** with the top 10–15 activities for Dubai and for Abu Dhabi first, and more later.

## Before you start
Read AB Tours' activities file in `docs/client-content/2026-11-24/`.
- Build the Activities fields from **its** columns.
- Where it matches a field below, use the field below.
- Where it adds a column, add a field for it.
- Where it is missing one of the fields below, keep the field but make it optional.
- If the file is not in the repository, **stop and ask**. Do not guess its fields.

## Activities collection (`activities`)
Base fields, the same shape as `day-trips` so the components can be shared:
- title;
- slug (generated, unique);
- emirate (relation);
- category: select, editable list, starting with Adventure, Desert, Water, Culture, Family, Attractions, Food;
- short description (one line for the card);
- card photo;
- duration;
- pickup;
- highlights (list, 3–6);
- included (list);
- good to know (list, optional);
- price (shared `priceField`);
- gallery;
- FAQs;
- sort order;
- "featured on emirate page" (checkbox).

Add SEO fields, drafts and the access rules exactly as on `day-trips`.

## Pages
1. **Activity detail** at `/uae-experiences/activities/{activity}`. Use the **same template as the day trip detail**, with the labels changed:
   - hero;
   - key facts: duration, pickup, emirate, price;
   - highlights and included;
   - good to know;
   - gallery;
   - FAQs;
   - enquiry band pre-filled "Activity: {title}".
2. **Activities list** at `/uae-experiences/activities`. It is a Page using `cardGrid` with the new source "activities". The cards link to the detail pages. Phase 12D adds the filter bar.
3. **Emirate page:**
   - the section and its jump-bar link become **"Activities"**;
   - the heading is "Activities in {emirate}" (still overridable through `sectionControls`);
   - the section shows that emirate's activities first (featured first, then by sort order), then its day trips, as cards tagged "Activity" or "Day trip";
   - it shows at most 6 cards, then a link "All activities in {emirate}" to `/uae-experiences/activities?emirate={slug}`;
   - existing `sectionControls` values for the old day-trips section keep working. Map them; do not lose them.
4. Add "Activities" to the UAE Experiences menu, the overview page and the footer sitemap, next to Day Trips.
5. Homepage "Top things to do" and "Go big. The UAE does." cards can link to an activity. Add an optional relation; when it is set, the card links to the activity page.

Add the new URLs to `docs/decisions.md` (today's date). Do not edit `00-Project-Rules.md`.

## Rules
- Enquiry only: no booking, availability or checkout.
- Every card and fact shows only what was filled in. An empty field hides its row; never show an empty label.
- Run `pnpm payload migrate:create` for the new collection.

## Tests
Add to the phase 12 suite:
- the activity list and a detail page return 200;
- the emirate page shows the Activities section and jump link;
- an activity card's quote button pre-fills;
- axe shows no serious or critical issues on the new template.

## Done when
- With two test activities each in Dubai and Abu Dhabi, the emirate pages, the list and the detail pages render at 1440, 768 and 375 px.
- Lint, typecheck, build and `pnpm test:e2e` pass.
- The report includes the field list, mapped column by column to AB Tours' activities file.
