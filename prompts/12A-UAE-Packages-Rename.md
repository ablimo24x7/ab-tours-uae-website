# 12A — Rename "Multi-City Packages" to "UAE Packages"

Follow `00-Project-Rules.md`. Phases 01–12 are complete and must keep passing. Background: `prompts/12-Series-README.md`.

AB Tours asked (23 Nov 2026) to rename **Multi-City Packages** to **UAE Packages**. This lets them also offer packages in a single emirate, such as Dubai only or Abu Dhabi only.

## Changes
1. **URL:** `/uae-experiences/multi-city-packages` → `/uae-experiences/uae-packages`, and `/uae-experiences/multi-city-packages/{package}` → `/uae-experiences/uae-packages/{package}`.
   - Add permanent (301) redirects from both old patterns, using the Redirects plugin set up in phase 10.
   - The URL table in `00-Project-Rules.md` is extended by this decision. Add a row for it, dated today, to `docs/decisions.md`. Do not edit `00-Project-Rules.md`.
2. **Every visible label** that says "Multi-City Packages" or "Multi-city package" becomes "UAE Packages" or "UAE package". Search the whole codebase and the seed, including:
   - the main menu link and its short line;
   - the UAE Experiences overview card;
   - the list page hero title, breadcrumbs and enquiry band;
   - package detail breadcrumbs;
   - the footer and sitemap;
   - the Request a Quote "What are you planning?" option;
   - quote-panel prefills;
   - the Clients and Enquiries "interest" or "route" values.
   Keep the C6 look; only the words change.
3. **Short lines** (copy only). Replace "Two or more emirates" with "One emirate or several". On the list page, the intro becomes "Packages in one emirate or across several, tailored to your dates, pace and budget." and the enquiry band line becomes "Tell us the emirates you want to see and we'll design it." AB Tours can change all of these in the CMS.
4. **Single-emirate packages:** the package `route` accepts **one or more** emirates. When the route has one stop, the route line on cards and the detail page shows that emirate on its own, with no connector.
5. **Enquiry data:** existing enquiries keep their stored values. If the interest or route value is a select option, add the new value and keep the old one as a hidden legacy option, so old records still display. Prefer adding over renaming (`00-Project-Rules.md`).
6. The admin collection label becomes "UAE Packages". The collection slug and database tables stay as they are, so no data migration is needed.

## Tests
Update the Playwright suite from phase 12:
- the new URLs return 200 with one `h1`;
- the old URLs redirect with 301 to the new ones;
- a single-emirate test package renders correctly;
- the link check still passes.

## Done when
- No visible "Multi-City" text remains (`grep -ri "multi-city"` finds only redirects, legacy options and migration files).
- Lint, typecheck, build and `pnpm test:e2e` pass.
- The report lists every changed label and file, any removed or renamed columns with the answers the developer should give in the dev terminal, and the new row in `docs/decisions.md`.
