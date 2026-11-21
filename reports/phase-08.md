# Phase 08 — International Holidays, B2B, About, Resources, Contact, legal and 404 report

## What was built
The front-end templates and blocks for International Holidays, B2B & Corporate, About Us, Resources, Contact, legal pages, and 404 were built in Phase 02A and extracted to `src/templates/` in the Phase 05 fixes. In Phase 08, they were wired to the CMS globals, `sectionControls`, `extraSections`, and related-item relationships:

1. **Globals wiring (`src/content/globals.ts`, `src/app/(frontend)/not-found.tsx`, `src/app/(frontend)/[[...segments]]/page.tsx`)**:
   - Added `getCMSSiteData()` in `src/content/globals.ts` to read `site-settings`, `contact-details`, and `form-settings` from Payload Local API (with static `siteData` fallbacks when empty).
   - Wired `/contact`, `/contact/request-a-quote`, `/contact/consultation-request`, `/contact/partner-enquiries`, and `GeneralBlockRenderer`'s `form` / `keyFacts` blocks to use `getCMSSiteData()`.
   - Updated `src/app/(frontend)/not-found.tsx` to read `notFoundTitle` and `notFoundText` from `site-settings` (`getCMSSiteData()`), displaying the `PlainHero` and four navigation cards (Homepage, UAE Experiences, International Holidays, B2B & Corporate).
2. **International Holidays (`src/templates/HolidayStyleTemplate.tsx`, `src/templates/BespokeTemplate.tsx`, `src/content/cmsMappers.ts`)**:
   - Wired `HolidayStyleTemplate` to `sectionControls` (`destinations`, `enquiryBand`), `enquiryBandHeading`, and `extraSections` via `GeneralBlockRenderer`.
   - Wired `BespokeTemplate` to read the `bespoke-itineraries` `HolidayStyle` document when present (`title`, `lead`, `heroImage`, `bespokeSteps`, `enquiryBandHeading`, `sectionControls`, `extraSections`), falling back to the 4 prototype steps when empty.
3. **B2B & Corporate (`src/templates/B2BServiceTemplate.tsx`, `src/content/cmsMappers.ts`)**:
   - Wired `B2BServiceTemplate` to `sectionControls` (`whatWeHandle`, `howWeWork`, `enquiryBand`), `enquiryBandHeading`, `externalLink` (e.g. `Visit AB Transport · ab.limo`), and `extraSections` via `GeneralBlockRenderer`.
4. **Resources (`src/templates/ResourcesTemplates.tsx`, `src/content/cmsMappers.ts`)**:
   - Updated `mapGuide` and `GuideArticleTemplate` to resolve `Guide.relatedItems` (`emirates`, `dayTrips`, `packages`, `destinations`) when populated in the CMS, falling back to `More travel guides` when empty.

## Pages with no prototype equivalent (design summary)
- **Day trip detail** (`/uae-experiences/day-trips/{trip}` — approved by Beetrix360 on 20 November 2026): Built using existing prototype components — `PageHero`, 4-column `.facts` bar (Duration & transport, Pickup, Emirate, Price), `.inc` two-column Highlights & Included boxes, `.cards` photo gallery, `FAQList`, and `EnquiryBand` pre-filled with `"Day trip: {title}"`.
- **Guide article** (`/resources/travel-guides/{guide}`): Reuses `PageHero` (tag eyebrow, title, intro), `Ornament` + editorial article container (`max-width: 820px`), `.cards` related items / more guides band on `bg-sand`, and `EnquiryBand`.
- **Blog post** (`/resources/blog/{post}`): Reuses `PageHero`, `Ornament` + mono date/category metadata + editorial article container (`max-width: 820px`), and a back link to `/resources/blog`.
- **Legal pages** (`/privacy-policy` and `/terms`): Reuse `PlainHero` (Legal eyebrow, title, lead, breadcrumbs) and a `max-width: 820px` editorial container (or `plainHero` + `richText` blocks when managed as `Pages` in `/admin`).

## Verification results
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass** (64 static/SSG pages generated)

## How to run and test
1. Run `pnpm dev` and verify every route in the URL table in `AGENTS.md` (`/international-holidays`, `/international-holidays/{style}`, `/international-holidays/bespoke-itineraries`, `/b2b-corporate`, `/b2b-corporate/{service}`, `/about`, `/about/company-profile`, `/about/why-ab-tours`, `/about/strategic-partners`, `/about/testimonials`, `/resources`, `/resources/travel-guides`, `/resources/travel-guides/{guide}`, `/resources/blog`, `/resources/blog/{post}`, `/resources/faqs`, `/contact`, `/contact/request-a-quote`, `/contact/consultation-request`, `/contact/partner-enquiries`, `/privacy-policy`, `/terms`, and `/unknown-url` for 404).
2. In `/admin`, update `Form Settings` or `Site Settings` (e.g. 404 title/text) and confirm the changes appear on the corresponding pages.

## Known gaps & deviations
- Form submission persistence and email notifications are deferred to Phase 09 as specified.
- Static fallback data in `src/content/static/` remains active only when a CMS collection has 0 documents (removed after Phase 11 seed).

## Phase 08 review fixes
1. **Placeholder image (`public/images/placeholders/uae-landscape.jpg`, `next.config.ts`, `reports/phase-07.md`)**:
   - Created `public/images/placeholders/uae-landscape.jpg` (1600 × 1200 brand cream/sand gradient, no text).
   - Added `{ pathname: '/images/**' }` to `images.localPatterns` in `next.config.ts` so `next/image` accepts the placeholder for CMS items without an uploaded photo.
   - Corrected `reports/phase-07.md` with the true cause of the dev-server 500.
2. **Holiday style card note (`src/templates/HolidayStyleTemplate.tsx`)**:
   - Updated destination cards to render `{style.cardNote || dest.cardNote}` so the Holiday Style's `cardNote` appears on every destination card as in the prototype.
