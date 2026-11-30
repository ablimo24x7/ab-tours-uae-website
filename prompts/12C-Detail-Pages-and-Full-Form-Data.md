# 12C — Show every form field: ticket and destination detail pages, prices, Good to know

Follow `00-Project-Rules.md`. Background: `prompts/12-Series-README.md` and `docs/form-field-check.md`.

AB Tours is filling in fields that the site stores but does not yet show:
- ticket inclusions, ticket types and price;
- destination description, inclusions, best season and price;
- paragraphs for "Best time" and "Getting there".

They asked (23 Nov 2026) that nothing they fill in goes unused. After this phase, every field in `docs/content-request-forms/` appears on a page, or is clearly used behind the scenes (for example SEO image, analytics ID, enquiry email routing).

## 1. Ticket detail page
- Add a generated, unique `slug` to `tickets`, with a migration that backfills the slug from the name.
- New template at `/uae-experiences/attraction-tickets/{ticket}`, built from existing components, like the day trip detail:
  - hero with photo, name and emirate;
  - key facts: emirate, price;
  - "What's included" list;
  - "Ticket types": each type's name and description, in the package detail's "Included" box style;
  - the note "Ticket requests are confirmed by our team with dates, times and the best combination for your group.";
  - FAQs (optional);
  - enquiry band pre-filled "Tickets: {name}".
- Ticket cards on the tickets page, the emirate pages and anywhere else link to the detail page. Their quote button stays.

## 2. Destination detail page
- Add a generated, unique `slug` to `destinations`, backfilled from the name.
- New template at `/international-holidays/{style}/{destination}`. A destination can belong to several styles; the style in the URL sets the breadcrumb, the eyebrow and the quote prefill. A destination with no relation to that style returns 404.
- Sections:
  - hero;
  - description (2–3 lines, plus an optional longer text field);
  - key facts: best season, visa note, price;
  - "What's included";
  - gallery (add an optional field);
  - enquiry band pre-filled "{style}: {destination}".
- Cards on the holiday style pages:
  - show the destination's own `shortDescription`;
  - show its price through the shared `price` renderer, falling back to the style's card note when the destination has no price;
  - link to the detail page.
- Add the new URL patterns to `docs/decisions.md`.

## 3. Prices and facts on cards
Where a card's item has a price, show it on the card in the existing C6 `meta` line, using the shared renderer only:
- day trips;
- activities;
- tickets;
- destinations.

Day-trip and activity cards show their own `durationAndTransport` or `duration`, not the fixed "Full day · private transport".

## 4. Emirate "Good to know"
- Keep the four C6 fact tiles with their short values.
- Add an optional `details` textarea under each of Best time, Getting there, Visa and Transfers. Add fields; do not change the existing ones.
- When any `details` is filled, show a "More about visiting {emirate}" block below the tiles, using the editorial text style, with a small heading per fact.
- Add an admin description on the short value: "Short value for the tile, up to 40 characters. Put longer text in Details."

## 5. Text limits (protect the layout)
On card and tile fields, add `maxLength` and an admin description that shows the limit:
- one-line intros and short descriptions: 90 characters;
- card titles: 50 characters;
- fact tile values: 40 characters;
- list items: 80 characters.

Do not cut text with CSS. Report any seed or test content that is now over its limit.

## Checks
**No Playwright or other automated tests in this phase** (decision of 30 Nov 2026). Do not write, change or run e2e tests. Claude checks these in the browser during review:
- ticket and destination detail pages load with one `h1`;
- cards link to them;
- a destination opened under a style it doesn't belong to returns 404;
- emirate details show only when filled in.

## Done when
- Every row of `docs/form-field-check.md` marked "no place" for forms 04, 05, 07 and 08 is visible on a page. The report shows a table of form field → page and section.
- `pnpm lint`, `pnpm typecheck` and `pnpm build` pass.
