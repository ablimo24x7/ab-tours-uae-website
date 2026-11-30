# 12E — Partner logo strip and site-wide details

Follow `00-Project-Rules.md`. Background: `prompts/12-Series-README.md` and `docs/form-field-check.md`.

## 1. Strategic partners (asked by AB Tours, 23 Nov 2026)
AB Tours looked for partner logos on the About Us / Company Profile page and found none. They asked for placeholder logos for now, so they can see the layout.

- Add a `partnersStrip` block that uses the homepage's C6 "Strategic Partners" strip:
  - eyebrow and optional heading;
  - logos from the `partners` collection, filtered by group or "show on homepage";
  - a gentle, continuous horizontal scroll that pauses on hover and focus;
  - with `prefers-reduced-motion`, a static wrapping row;
  - each logo links to the partner's website when one is set.
- Add the block, after the facts row, to:
  - the **Company Profile** page;
  - the **About Us** overview page.
- **Placeholder logos:**
  - create six partner records named "Partner logo 1"–"Partner logo 6";
  - give each a plain grey SVG tile that reads "Partner logo";
  - set their group to the first group;
  - leave the website empty;
  - leave `permissionConfirmed` off.
  - Mark them clearly in the admin, with the description "Placeholder — replace with real logo". **Never** use a real company's name or logo.
  - Load them through the seed only, so they can be deleted in one step.
- The Strategic Partners page keeps its three groups, each showing placeholders until real logos are added.

## 2. Site-wide fields the forms ask for that no page shows
They are stored in the `ContactDetails` global but not rendered:
- **Social media links:** a row of icons in the footer bottom bar. Use simple line icons in the C6 footer colour, with an `aria-label` per network. Show only the networks that have a link.
- **Office hours:** on the Contact page, as a fifth item in the C6 facts row.
- **Map link:** on the Contact page, a "View on map" link under the office address (opens in a new tab, `rel="noopener"`). Show it only when set.
- **Legal links:** "Privacy policy · Terms" in the footer bottom bar, linking to the legal Pages from phase 08. Show each only when its Page is published.
- **Favicon and white logo:** if the branding global has these uploads, use the favicon for the site icon and the white logo on the transparent header over heroes. If not, keep the C6 text logo and the current icon.

The cookie notice stays an open decision (`docs/decisions.md`). Do not build a cookie banner.

## Checks
**No Playwright or other automated tests in this phase** (decision of 30 Nov 2026). Do not write, change or run e2e tests. Claude checks these in the browser during review:
- the partner strip on Company Profile and About Us, static with reduced motion;
- social, office-hours and map items appear when filled and are hidden when empty;
- the footer legal links resolve.

## Done when
- The pages match the C6 strip and footer at 1440, 768 and 375 px.
- `pnpm lint`, `pnpm typecheck` and `pnpm build` pass.
- The report explains how an editor replaces a placeholder logo.
