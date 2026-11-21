# Phase 04 — Content collections report

## What was built

### Shared field groups (`src/fields/`) & rich text
- `src/fields/richText.ts`: Lexical editor configured with paragraphs, H2–H4 headings, bold, italic, ordered/unordered lists, links, blockquotes, and `media` upload nodes (no raw HTML).
- `src/fields/slug.ts`: Lower-case, hyphenated, unique, indexed URL slug suggested from the title/name via `beforeValidate`.
- `src/fields/price.ts`: `priceType` (`from` / `onRequest`), `amountAED` (conditional & required when `from`), and `priceNote` (`per person` default).
- `src/fields/faqs.ts`: Sortable `hasMany` relationship to `faqs`.
- `src/fields/sectionControls.ts`: Per-section `hidden`, `heading`, and `intro` overrides for typed templates.
- `src/fields/extraSections.ts`: Blocks field (`blocks: []`, populated with the Phase 05 block library).
- `src/fields/market.ts`: Hidden `market` select defaulting to `'UAE'`.

### Collections (13 added; 15 total with `users` and `media`)
All 13 collections are grouped under `"Content"` in `/admin`, use `contentCollectionAccess` (`read: () => true`, `create: isAdminOrEditor`, `update: isAdminOrEditor`, `delete: isAdmin`), and have `useAsTitle` + `defaultColumns` set:
- `emirates` (`src/collections/Emirates.ts`)
- `dayTrips` (`src/collections/DayTrips.ts`)
- `packages` (`src/collections/Packages.ts`)
- `tickets` (`src/collections/Tickets.ts`)
- `holidayStyles` (`src/collections/HolidayStyles.ts`)
- `destinations` (`src/collections/Destinations.ts`)
- `b2bServices` (`src/collections/B2BServices.ts`)
- `adventures` (`src/collections/Adventures.ts`)
- `partners` (`src/collections/Partners.ts`)
- `testimonials` (`src/collections/Testimonials.ts`)
- `guides` (`src/collections/Guides.ts`)
- `blogPosts` (`src/collections/BlogPosts.ts`)
- `faqs` (`src/collections/FAQs.ts`)

*(Note: `pages` is built in Phase 05; `clients` and `enquiries` are built in Phase 09; SEO fields are added via `@payloadcms/plugin-seo` in Phase 10.)*

## Content request forms (04–12) → CMS field mapping

| Form | Form item | Collection / Global | Field | Notes / Gaps |
|---|---|---|---|---|
| **04 Emirate pages** | Cover photo | `emirates` | `coverImage` | |
| 04 | Cover video | `emirates` | `coverVideo` | Fallback to `coverImage` |
| 04 | One-line intro | `emirates` | `intro` | |
| 04 | Homepage card photo | `emirates` | `cardImage` | |
| 04 | Story heading | `emirates` | `storyHeading` | |
| 04 | Story text | `emirates` | `story` | Lexical rich text |
| 04 | Story photo | `emirates` | `storyImage` | |
| 04 | Best time to visit | `emirates` | `bestTime` | |
| 04 | Getting there | `emirates` | `gettingThere` | |
| 04 | Visa note | `emirates` | `visaNote` | |
| 04 | Transfers | `emirates` | `transfers` | |
| 04 | FAQs 1–3 | `emirates` | `faqs` → `faqs` | Reusable `faqs` relation |
| 04 | Enquiry band heading | `emirates` | `enquiryBandHeading` | |
| 04 | Include Ajman? | — | — | Decision pending (`docs/decisions.md`); if Yes, add as an `emirates` document |
| **05 Day trips** | Day Trips list page (cover photo, cover video, title, intro, enquiry band) | `pages` (Phase 05) | `layout` blocks | List page is a `pages` document built in Phase 05 |
| 05 | Title | `dayTrips` | `title` | |
| 05 | Emirate | `dayTrips` | `emirate` | Relation to `emirates` |
| 05 | Short description | `dayTrips` | `shortDescription` | |
| 05 | Card photo | `dayTrips` | `cardImage` | |
| 05 | Duration and transport | `dayTrips` | `durationAndTransport` | |
| 05 | Pickup | `dayTrips` | `pickup` | |
| 05 | Highlights | `dayTrips` | `highlights[].text` | |
| 05 | Included | `dayTrips` | `included[].text` | |
| 05 | Price | `dayTrips` | `price` (`priceType`, `amountAED`, `priceNote`) | |
| 05 | Gallery | `dayTrips` | `gallery[].image` | |
| **06 Multi-city packages** | Packages list page (cover photo, title, intro, enquiry band) | `pages` (Phase 05) | `layout` blocks | List page is a `pages` document built in Phase 05 |
| 06 | Title | `packages` | `title` | |
| 06 | Days and style | `packages` | `days`, `style` | |
| 06 | Route | `packages` | `route` | Ordered relation to `emirates` |
| 06 | Intro | `packages` | `intro` | |
| 06 | Main photo | `packages` | `mainImage` | |
| 06 | Summary | `packages` | `summary` | |
| 06 | Days 1–7 (place, title, text, optional photo) | `packages` | `itinerary[].{place, title, text, image}` | |
| 06 | Included | `packages` | `included[].text` | |
| 06 | Shaped around you | `packages` | `shapedAroundYou[].text` | |
| 06 | Price | `packages` | `price` | |
| 06 | Itinerary PDF | `packages` | `itineraryPdf` | |
| 06 | FAQs 1–3 | `packages` | `faqs` → `faqs` | |
| **07 Attraction tickets** | Tickets list page (cover photo, title, intro, note) | `pages` (Phase 05) | `layout` blocks | List page is a `pages` document built in Phase 05 |
| 07 | Name | `tickets` | `name` | |
| 07 | Emirate | `tickets` | `emirate` | Relation to `emirates` |
| 07 | Photo | `tickets` | `image` | |
| 07 | What's included | `tickets` | `whatsIncluded[].text` | |
| 07 | Ticket types | `tickets` | `ticketTypes[].{name, description}` | |
| 07 | Price | `tickets` | `price` | |
| **08 International holidays** | Cover photo | `holidayStyles` | `coverImage` | |
| 08 | Page title | `holidayStyles` | `title` | |
| 08 | Intro | `holidayStyles` | `intro` | |
| 08 | Price or visa note | `holidayStyles` | `cardNote` | |
| 08 | Destinations (name, photo, description, included, best season, price) | `destinations` | `name`, `image`, `shortDescription`, `included[].text`, `bestSeason`, `price`, `visaNote`, `holidayStyles` (read-only `join`) | `holidayStyles.destinations` is the single editable, sortable source of truth; `destinations.holidayStyles` uses Payload's `join` field (`on: 'destinations'`, `allowCreate: false`) as a read-only reverse view |
| 08 | Enquiry band heading | `holidayStyles` | `enquiryBandHeading` | |
| 08 | Bespoke section heading | `holidayStyles` | `sectionControls.destinations.heading` | Uses `sectionControls` override |
| 08 | Bespoke four steps | `holidayStyles` | `bespokeSteps[].{name, line}` | Shown when `variant === 'bespoke'` |
| **09 B2B & corporate** | Cover photo | `b2bServices` | `coverImage` | |
| 09 | Page title | `b2bServices` | `title` | |
| 09 | Intro | `b2bServices` | `intro` | |
| 09 | Service description | `b2bServices` | `serviceDescription` | Lexical rich text |
| 09 | What we handle | `b2bServices` | `whatWeHandle[].text` | |
| 09 | Section photo | `b2bServices` | `sectionImage` | |
| 09 | Enquiry band heading | `b2bServices` | `enquiryBandHeading` | |
| 09 | Link to AB Transport | `b2bServices` | `externalLink.{label, url}` | |
| 09 | How we work (four steps) | — | — | Shared template defaults (or editable via `extraSections` / Phase 05 blocks) |
| **10 About Us** | Company Profile, Why AB Tours | `pages` (Phase 05) | `layout` blocks | Built as `pages` in Phase 05 |
| 10 | Strategic Partners (name, logo, group, website, permission) | `partners` | `name`, `logo`, `group`, `website`, `permissionConfirmed`, `showOnHomepage` | |
| 10 | Testimonials (quote, name, country/company, consent) | `testimonials` | `quote`, `name`, `countryOrCompany`, `consentGiven`, `relatedItem` | |
| **11 Resources** | Travel Guides list intro | `pages` (Phase 05) | `layout` blocks | List page is a `pages` document |
| 11 | Guides (title, tag, cover photo, article text) | `guides` | `title`, `tag`, `coverImage`, `intro`, `body`, `relatedItems`, `publishedDate`, `author` | |
| 11 | Blog list intro | `pages` (Phase 05) | `layout` blocks | List page is a `pages` document |
| 11 | Blog posts (title, date, category, cover photo, summary, body) | `blogPosts` | `title`, `publishedDate`, `category`, `coverImage`, `summary`, `body`, `author` | |
| 11 | FAQs (question, answer, group) | `faqs` | `question`, `answer`, `group`, `sortOrder` | |
| **12 Contact & forms** | Contact page | `pages` (Phase 05) | `layout` blocks | Built as `pages` in Phase 05 |
| 12 | Form options & thank-you message | `form-settings` (Phase 03) | `quotePlanningOptions`, `budgetLevels`, `preferredContactMethods`, `consultationTopics`, `consultationMethods`, `timeSlots`, `partnerTypes`, `partnerInterests`, `thankYouHeading`, `thankYouText` | Already built in Phase 03 |

## Verification results
- `pnpm generate:types`: **Pass** (`src/payload-types.ts` updated and committed)
- `pnpm payload migrate:create phase_04_content_collections`: **Pass** (`src/migrations/20261121_080828_phase_04_content_collections.ts`)
- `pnpm payload migrate:create holiday_style_destinations`: **Pass**
- `pnpm lint`: **Pass** (0 errors, 0 warnings)
- `pnpm typecheck`: **Pass** (`tsc --noEmit` exited with code 0)
- `pnpm build`: **Pass**

## Review fix applied
- Replaced the duplicate `destinations.holidayStyles` relationship with a Payload 3.94.1 `join` field (`collection: 'holidayStyles'`, `on: 'destinations'`, `allowCreate: false`) so `holidayStyles.destinations` is the single editable, sortable source of truth. Created migration `holiday_style_destinations`.

## Known gaps & deviations
- `extraSections` (`src/fields/extraSections.ts`) currently has `blocks: []` and will be wired to the shared block library in Phase 05.
- `Testimonials.consentGiven` validates `val === true` on save; when drafts are enabled in Phase 10, this check can be scoped to published documents (`_status === 'published'`).
