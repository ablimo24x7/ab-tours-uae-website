# Content request forms vs prototypes — field check

Checked 25 November 2026, after AB Tours (Mark) asked whether everything in the forms will appear on the website.

**What was compared**
- The 13 forms in `Content Request Forms/` (Word, 19 Nov). The Markdown copies in `docs/content-request-forms/` have the same content: every "Now" value in them is in the Word files.
- `design/prototype-c6.html` (the approved design; identical to `AB_Tours_UAE_Prototype_C6.html`).
- The older prototypes: v1–v4, the base prototype, B, C, C2–C5, and `Wireframes source/*.dc.html`.
- For reference, the built site after phase 12 (`src/collections`, `src/templates`).

**Method**
- 688 form rows were parsed.
- 467 rows show current prototype text ("Now: …"). Every one of those texts is in C6. Some are built from templates there (for example "`{emirate}`, our way") or split into list items, so the match was confirmed by hand.
- The other 221 rows ask for new content (photos, files, lists, prices). Each was checked against the page that is meant to show it.

## Summary

| Form | In C6? | Gaps |
|---|---|---|
| 01 Header, footer, site-wide | Mostly | Social media links, office hours, legal pages (privacy, terms, cookie notice), white logo, favicon: **no place in C6** |
| 02 Homepage | Yes | — |
| 03 Section overview pages | Yes | — |
| 04 Emirate pages | Yes, with a limit | "Good to know" is four **one-line** fact tiles; the form doesn't say so, and Mark wrote paragraphs. No Ajman page (open decision). |
| 05 Day trips | **Partly** | **Pickup, Highlights, Included, Price, Gallery: no place in C6.** There is no day-trip detail page. The duration on cards is the same fixed text for every trip. |
| 06 Multi-city packages | Yes, except one | **Itinerary PDF**: no download button in C6. |
| 07 Attraction tickets | **Partly** | **What's included, Ticket types, Price: no place in C6.** No ticket detail page. |
| 08 International holidays | **Partly** | Per destination: **description, inclusions, best season and price** appear only as one placeholder line on the card, and price only as a note shared by the whole style. No destination detail page. |
| 09 B2B and corporate | Yes | — |
| 10 About Us | Yes | Partner logos are on the Strategic Partners page and the homepage strip, not on Company Profile, which is where Mark looked. |
| 11 Resources | **Partly** | **Guide article text** (600–1,200 words) and **blog post full text**: no article or post page in C6. Cards link back to the list. |
| 12 Contact | Mostly | **Map link and office hours**: no place in C6. |

## Detail of the gaps

### 05 Day trips — 8 trips, 5 fields each
| Field | C6 | Older prototypes |
|---|---|---|
| Pickup | None | v1 "Things to do" detail and the Activity wireframe have a Pickup fact. Both are the OTA-style designs that were not approved. |
| Highlights (3–6) | None | None |
| Included | None | v1 and the Activity wireframe ("What's included") |
| Price ("From AED …") | None | Activity wireframe ("From AED [price] per person") |
| Gallery (3–6 photos) | None | None |
| Duration and transport | Shown on cards, but the same text is hard-coded for every trip | — |

The C6 day-trip card links to the emirate page, not to the trip. That is the click path Mark described: emirate → Day trips → only "Request a quote".

### 07 Attraction tickets — 6 tickets, 3 fields each
| Field | C6 | Older prototypes |
|---|---|---|
| What's included | None | None |
| Ticket types | None | None |
| Price | None | None |

### 08 International holidays — about 15 destinations
The form asks, for each destination: name, photo, 2–3 line description, what is included, best season and price. C6 shows the name, the photo and the placeholder "[Short description, inclusions and best season from the CMS]". Price exists only as one note for the whole style (for example "From AED [price] per person"). No older prototype has a destination detail.

### 04 Emirate pages — Good to know
Best time, Getting there, Visa and Transfers appear in C6 as four short fact tiles (`[Months]`, `[From Dubai: time]`). The form only says "Text", so a paragraph looks acceptable to whoever fills it in.

### 06 Packages — a C6 sample-data issue the form copied
C6 uses one shared list of days for every package. The 6-day East Coast & Mountains package therefore shows Abu Dhabi and Sharjah days, and the form repeats them as "Now" text. AB Tours should write each package's real days rather than "Keep".

### 01, 11, 12 — site-wide and resources
| Field | C6 | Older prototypes |
|---|---|---|
| Social media links | None | Design B footer (Instagram, Facebook, TikTok) |
| Privacy policy, Terms | None | Footer wireframe ("Privacy · Terms") |
| Cookie notice | None | None |
| Office hours, map link | None | None |
| White logo, favicon | C6 uses a text logo | — |
| Guide article text, blog post text | No article or post page | — |
| Default sharing image, GA ID, enquiry email addresses | Not visible on any page, used behind the scenes | — |

## Where the built site stands (phases 01–12)
- The CMS **stores every form field**. Phase 04 followed the rule that every form field must exist in the CMS.
- A **day trip detail page** already exists at `/uae-experiences/day-trips/{trip}` (decision of 20 Nov). It shows pickup, highlights, included, price and gallery. Day-trip cards link to it.
- **Tickets**: `whatsIncluded`, `ticketTypes` and `price` are stored but **not shown on any page**. The collection has no slug, so there is no detail page.
- **Destinations**: `included`, `bestSeason`, `visaNote` and `price` are stored, but the cards show only `shortDescription`. There is no slug and no detail page.
- **Emirates**: `bestTime`, `gettingThere`, `visaNote` and `transfers` are single-line text fields shown in the fact tiles. A paragraph will not fit.
- Guide article and blog post templates exist (`GuideArticleTemplate`, `BlogPostTemplate`).
- Packages: the itinerary PDF field and download button exist (phase 07).
- Contact details: `socialLinks`, `officeHours` and `mapLink` exist in the `ContactDetails` global, but no front-end component renders them.

The prompts `12A`–`12E` close these gaps and add Mark's requested changes.
