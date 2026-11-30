# Prompts 12A–12F — client changes after the 23 November review

Phases 01–12 are complete. On 23 November AB Tours (Mark) reviewed the content forms against the design and asked for the changes below. These prompts run **after phase 12 and before phase 13 (launch)**. The earlier prompts are not changed.

Background:
- `docs/form-field-check.md`: which form fields have no place on the site yet.
- The meeting notes of 23 Nov 2026 (Hammad and Mark).

## Order

| # | Prompt | Result |
|---|---|---|
| 12A | UAE Packages rename | "Multi-City Packages" becomes "UAE Packages", single-emirate packages are allowed, and the old URL redirects |
| 12B | Activities | New Activities collection, list and detail pages; the emirate page's "Day trips" section becomes "Activities" |
| 12C | Detail pages and full form data | Ticket and destination detail pages, prices on cards, longer "Good to know", text limits |
| 12D | Listing filters | Filter bar under the banner on every listing that can grow long |
| 12E | Partners strip and site-wide details | Partner logo strip with placeholder logos, plus social links, office hours, map link and legal links |
| 12F | Load AB Tours' content | The filled forms imported into the CMS |

Run them in order. Claude reviews each one with `REVIEW-Checklist-12-Series.md` before the next prompt is sent.

**Testing (decision of 30 Nov 2026):** these phases are a first draft for AB Tours' review, so they include **no Playwright or other automated tests**.
- Antigravity runs `pnpm lint`, `pnpm typecheck` and `pnpm build` only.
- Claude checks the pages in the browser during each review.
- The e2e suite from phase 12 stays in the repository, unused. It is not run in phase 13 either, unless Beetrix360 asks.

## Decisions these prompts rely on — approved by Beetrix360 on 25 November 2026

1. **URL change:** `/uae-experiences/multi-city-packages` → `/uae-experiences/uae-packages`, with a 301 redirect from the old URLs. The site is not live yet, so nothing external breaks.
2. **Activities get their own collection and URLs:** `/uae-experiences/activities` and `/uae-experiences/activities/{activity}`.
   - Day trips keep their own pages.
   - On emirate pages, one section called **"Activities in {emirate}"** shows that emirate's activities and day trips together.
   - Mark asked for this on the Dubai page; the prompts apply it to every emirate page so the pages stay consistent.
3. **New detail pages:**
   - tickets at `/uae-experiences/attraction-tickets/{ticket}`;
   - destinations at `/international-holidays/{style}/{destination}`.
   C6 has no design for these, so they are built from existing components, the same way as the day trip detail (decision of 20 Nov).
4. **Text limits** in the CMS protect the layout. Where AB Tours' text is longer, 12F shortens it in the same tone and lists each change for AB Tours to approve.
5. **Placeholder partner logos** are plain grey "Partner logo" tiles, clearly marked, until AB Tours sends real logos. No real company names or logos are invented.

Before 12B: Mark's **UAE activities file** must be in the repository (see 12F). 12B takes its field list from that file.

Before 12F: put AB Tours' filled forms in `docs/client-content/2026-11-24/`, as downloaded from the shared Google Drive folder.
