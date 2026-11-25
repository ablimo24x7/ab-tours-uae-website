# 12D — Filter bar on long listings

Follow `00-Project-Rules.md`. Background: `prompts/12-Series-README.md`.

AB Tours asked (23 Nov 2026) for a **filter bar just below the banner image** on every page that shows many thumbnails. International packages, Dubai activities and Abu Dhabi activities may each grow to 20–40 items. Today the pages show three, so the need isn't visible yet.

## Where
| Page | Filters |
|---|---|
| `/uae-experiences/activities` | Emirate, Category |
| `/uae-experiences/day-trips` | Emirate |
| `/uae-experiences/uae-packages` | Emirate (route contains it), Style, Length (1–3, 4–6, 7+ days) |
| `/uae-experiences/attraction-tickets` | Emirate |
| `/international-holidays/{style}` | Region or country (from a new optional `region` select on destinations), Best season |

## Behaviour
- The bar sits directly under the page hero, inside the content width. It is styled from existing C6 parts: the homepage's "holiday style chips" and the plan-bar select. No new visual language.
- Each filter is a row of chips. "All" comes first. Options are taken from the items on the page; an option with no items is not shown.
- Filtering happens in the browser on the items already loaded, and the URL updates (`?emirate=dubai&category=water`), so a filtered view can be shared and a link from an emirate page ("All activities in Dubai") opens already filtered.
- Show a count: "Showing 12 of 34". Announce it with `aria-live="polite"`.
- When nothing matches, show "Nothing matches these filters" and a "Clear filters" button, never a blank area.
- The bar appears only when the page has **more than 6 items**. Editors can turn it off per page with a `showFilters` option on the `cardGrid` and `packageRows` blocks (default on).
- More than 12 matching items: show 12 and a "Show more" button that adds 12 more. All items stay in the HTML, so search engines see them.
- Keyboard and screen readers:
  - chips are buttons with `aria-pressed`;
  - focus stays where it was after filtering;
  - `prefers-reduced-motion` turns off the card transition.
- Without JavaScript, every item shows and the bar is hidden.

## Tests
- Filter by emirate on the activities page and check the count and the URL.
- Open a filtered URL directly.
- A filter combination with no matches shows the "nothing matches" state.
- Show more.
- Keyboard-only use.
- axe passes.

## Done when
- With 20 or more test items on the activities and packages pages, the filters work at 1440, 768 and 375 px. On phones the chip rows scroll sideways, with no page overflow.
- Lint, typecheck, build and `pnpm test:e2e` pass.
- Remove the extra test items before committing, or keep them out of the seed.
