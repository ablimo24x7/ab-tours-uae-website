# Phase 12F — Load AB Tours' content from the filled forms

## Summary
- Parsed all 14 `.docx` files in `docs/client-content/2026-11-24/` into `docs/client-content/2026-11-24/parsed/*.json` (without modifying the source `.docx` files).
- Built `pnpm import:client-content` (`scripts/import-client-content.ts` + `scripts/import-client-helpers.ts`) with `--dry-run` support, section/heading/slug matching (never positional), complete-phrase shortening (no `"…"` truncation), and draft saving (`draft: true` without `_status: "draft"` so existing published `dev` records remain live while client edits wait as drafts).
- Ran `pnpm import:client-content` against Neon `dev`: **204 recorded change(s)** across 10 CMS targets, and **101 shortened field(s)** recorded in `docs/client-content/2026-11-24/parsed/overflow.json`.

## Recorded CMS changes by target (from `import-audit.json`)

| CMS target | Changes | Sample / updated records & fields |
|---|---|---|
| `emirates` | 18 | `dubai / bestTime`, `dubai / gettingThere`, `abu-dhabi / bestTime`, `abu-dhabi / gettingThere`, `abu-dhabi / transfers` (+13 more) |
| `faqs` | 25 | `dubai-faq-1 / answer`, `dubai-faq-2 / answer`, `dubai-faq-3 / answer`, `dubai-faq-4 / create`, `dubai-faq-5 / create` (+20 more) |
| `dayTrips` | 22 | `abu-dhabi-in-a-day / pickup`, `abu-dhabi-in-a-day / highlights`, `abu-dhabi-in-a-day / included`, `abu-dhabi-in-a-day / price`, `dubai-in-a-day / create` (+17 more) |
| `packages` | 5 | `page-uae-experiences-multi-city-packages-7-day-uae-highlights / create`, `page-uae-experiences-multi-city-packages-5-day-dubai-abu-dhabi-family / create`, `page-uae-experiences-multi-city-packages-4-day-desert-and-heritage / create`, `page-uae-experiences-multi-city-packages-6-day-east-coast-and-mountains / create`, `new / create` |
| `tickets` | 26 | `burj-khalifa-observation-deck / whatsIncluded`, `burj-khalifa-observation-deck / price`, `dubai-frame / whatsIncluded`, `dubai-frame / price`, `dubai-aquarium-underwater-zoo-and-penguin-cove / create` (+21 more) |
| `activities` | 2 | `test / price`, `test-26 / price` |
| `destinations` | 58 | `georgia-easy-visa-destinations / create`, `azerbaijan-easy-visa-destinations / create`, `armenia-easy-visa-destinations / create`, `kazakhstan-easy-visa-destinations / create`, `sri-lanka-easy-visa-destinations / create` (+53 more) |
| `holidayStyles` | 5 | `easy-visa-destinations / destinations`, `budget-packages / destinations`, `midrange-packages / destinations`, `premium-packages / destinations`, `cruises / destinations` |
| `b2bServices` | 15 | `dmc-services / intro`, `dmc-services / serviceDescription`, `dmc-services / whatWeHandle`, `transportation-services / title`, `transportation-services / intro` (+10 more) |
| `pages` | 28 | `company-profile / editorialTextImage.body`, `company-profile / keyFacts.Founded`, `company-profile / keyFacts.Licences`, `company-profile / linkCards.AB Group`, `why-ab-tours / numberedCards[0].title` (+23 more) |

## Full change log (from `import-audit.json`)

### `emirates` (18)
- emirates / dubai / bestTime: [Months] → November – March
- emirates / dubai / gettingThere: [From Dubai: time] → Direct flights into Dubai International
- emirates / abu-dhabi / bestTime: [Months] → November – March
- emirates / abu-dhabi / gettingThere: [From Dubai: time] → Direct flights into Zayed International
- emirates / abu-dhabi / transfers: AB Transport → Private Chauffeur & Fleet Services
- emirates / sharjah / bestTime: [Months] → November – March
- emirates / sharjah / gettingThere: [From Dubai: time] → Direct flights into Sharjah
- emirates / sharjah / transfers: AB Transport → Private Chauffeur & Fleet Services
- emirates / ras-al-khaimah / bestTime: [Months] → November – March
- emirates / ras-al-khaimah / gettingThere: [From Dubai: time] → Direct flights into Ras Al Khaimah
- emirates / ras-al-khaimah / transfers: AB Transport → Private Chauffeur & Fleet Services
- emirates / fujairah / bestTime: [Months] → November – March
- emirates / fujairah / gettingThere: [From Dubai: time] → From Dubai: ~1 hr 15 mins to 1 hr 30
- emirates / fujairah / transfers: AB Transport → Private Chauffeur & Fleet Services
- emirates / umm-al-quwain / bestTime: [Months] → November – March
- emirates / umm-al-quwain / gettingThere: [From Dubai: time] → From Dubai: ~45 to 60 minutes by road
- emirates / umm-al-quwain / transfers: AB Transport → Private Chauffeur & Fleet Services
- emirates / ajman / create: none → Ajman

### `faqs` (25)
- faqs / dubai-faq-1 / answer: existing → Four to five days is the sweet spot to experience Dubai’s hi
- faqs / dubai-faq-2 / answer: existing → November through March offers the best weather, with sunny s
- faqs / dubai-faq-3 / answer: existing → Yes—our UAE team handles every ground detail, from 24/7 priv
- faqs / dubai-faq-4 / create: none → Can you tailor a Dubai itinerary for families or private groups?
- faqs / dubai-faq-5 / create: none → Do I need a visa to visit Dubai, and can you assist?
- faqs / dubai-faq-6 / create: none → Can you combine Dubai with Abu Dhabi or other emirates?
- faqs / dubai-faq-7 / create: none → What should I wear when exploring Dubai?
- faqs / abu-dhabi-faq-1 / answer: existing → Two to three days is ideal to experience Abu Dhabi at a rela
- faqs / abu-dhabi-faq-2 / answer: existing → November through March is the most comfortable time to visit
- faqs / abu-dhabi-faq-3 / answer: existing → Yes—our UAE team arranges private door-to-door transfers fro
- faqs / sharjah-faq-1 / answer: existing → One to two days is ideal to explore Sharjah’s cultural highl
- faqs / sharjah-faq-2 / answer: existing → November – March (Warm, sunny winter weather ideal for explo
- faqs / sharjah-faq-3 / answer: existing → Yes—our UAE team arranges private door-to-door transfers fro
- faqs / ras-al-khaimah-faq-1 / answer: existing → Two to three days is ideal to experience Ras Al Khaimah’s mi
- faqs / ras-al-khaimah-faq-2 / answer: existing → November through March offers the best conditions, with mild
- faqs / ras-al-khaimah-faq-3 / answer: existing → Yes—our UAE team arranges private door-to-door transfers fro
- faqs / fujairah-faq-1 / answer: existing → Two to three days is ideal to unwind along Fujairah’s Gulf o
- faqs / fujairah-faq-2 / answer: existing → November through March offers the best conditions, with mild
- faqs / fujairah-faq-3 / answer: existing → Yes—our UAE team arranges private door-to-door transfers fro
- faqs / umm-al-quwain-faq-1 / answer: existing → One to two days is ideal to enjoy Umm Al Quwain’s unhurried 
- faqs / umm-al-quwain-faq-2 / answer: existing → November through March offers the best conditions, with comf
- faqs / umm-al-quwain-faq-3 / answer: existing → Yes—our UAE team arranges private door-to-door transfers fro
- faqs / ajman-faq-1 / create: none → Answer in 1–3 sentences.
Now: “How many days do I need in Ajman?”
- faqs / ajman-faq-2 / create: none → “When is the best time to visit Ajman?”
- faqs / ajman-faq-3 / create: none → “Can you arrange transfers and guides?”

### `dayTrips` (22)
- dayTrips / abu-dhabi-in-a-day / pickup: Hotel pickup in Dubai or Abu Dhabi → Dubai, morning
- dayTrips / abu-dhabi-in-a-day / highlights: 3 → 4
- dayTrips / abu-dhabi-in-a-day / included: 3 → 8
- dayTrips / abu-dhabi-in-a-day / price: {"priceType":"onRequest","amountAED":null,"priceNote":"per person"} → {"priceType":"from","amountAED":1450,"priceNote":"per vehicle (up to 3 guest)"}
- dayTrips / dubai-in-a-day / create: none → Dubai in a day
- dayTrips / al-ain-oasis / title: Al Ain oasis → Al Ain in day
- dayTrips / al-ain-oasis / shortDescription: Date palms, old forts and the garden city. → Al Ain’s heritage sites, mountain views, and Emirati traditions.
- dayTrips / al-ain-oasis / pickup: Hotel pickup in Dubai or Abu Dhabi → Dubai, Morning
- dayTrips / al-ain-oasis / highlights: 3 → 5
- dayTrips / al-ain-oasis / included: 2 → 10
- dayTrips / al-ain-oasis / price: {"priceType":"onRequest","amountAED":950,"priceNote":"per vehicle (up to 3 guest → {"priceType":"from","amountAED":1520,"priceNote":"per vehicle (up to 3 guests)"}
- dayTrips / sharjah-heritage / shortDescription: Heritage area, museums and the waterfront. → Uncover Sharjah’s rich Islamic heritage, vibrant souqs, and iconic landmarks.
- dayTrips / sharjah-heritage / durationAndTransport: Half or full day · private transport → Half day · Private Transport
- dayTrips / sharjah-heritage / pickup: Hotel pickup in Dubai or Sharjah → Dubai, Morning
- dayTrips / sharjah-heritage / included: 2 → 8
- dayTrips / sharjah-heritage / price: {"priceType":"onRequest","amountAED":1520,"priceNote":"per vehicle (up to 3 gues → {"priceType":"from","amountAED":950,"priceNote":"per vehicle (up to 3 guests)"}
- dayTrips / ras-al-khaimah-day / create: none → Ras Al Khaimah in a day
- dayTrips / east-coast-and-fujairah / pickup: Hotel pickup in Dubai or Fujairah → Dubai, Morning
- dayTrips / east-coast-and-fujairah / highlights: 3 → 4
- dayTrips / east-coast-and-fujairah / included: 2 → 9
- dayTrips / east-coast-and-fujairah / price: {"priceType":"onRequest","amountAED":1350,"priceNote":"per vehicle (up to 3 gues → {"priceType":"from","amountAED":1450,"priceNote":"per vehicle (up to 3 guests)"}
- dayTrips / more-day-trips / create: none → More day trips

### `packages` (5)
- packages / page-uae-experiences-multi-city-packages-7-day-uae-highlights / create: none → Dubai Shopping Escape
- packages / page-uae-experiences-multi-city-packages-5-day-dubai-abu-dhabi-family / create: none → Dubai Shopping & Heritage Experience
- packages / page-uae-experiences-multi-city-packages-4-day-desert-and-heritage / create: none → Family Fun in the Emirate
- packages / page-uae-experiences-multi-city-packages-6-day-east-coast-and-mountains / create: none → Heritage Trails of the Emirates
- packages / new / create: none → Urban Icon & Culture

### `tickets` (26)
- tickets / burj-khalifa-observation-deck / whatsIncluded: 2 → 1
- tickets / burj-khalifa-observation-deck / price: {"priceType":"onRequest","amountAED":23,"priceNote":"Tickets arranged for you"} → {"priceType":"from","amountAED":180,"priceNote":"per person"}
- tickets / dubai-frame / whatsIncluded: 6 → 5
- tickets / dubai-frame / price: {"priceType":"onRequest","amountAED":39,"priceNote":"Tickets arranged for you"} → {"priceType":"from","amountAED":50,"priceNote":"per person"}
- tickets / dubai-aquarium-underwater-zoo-and-penguin-cove / create: none → Dubai Aquarium Underwater Zoo and Penguin Cove
- tickets / dubai-miracle-garden / whatsIncluded: 1 → 5
- tickets / dubai-miracle-garden / price: {"priceType":"onRequest","amountAED":180,"priceNote":"Tickets arranged for you"} → {"priceType":"from","amountAED":80,"priceNote":"per person"}
- tickets / butterfly-garden-dubai / create: none → Butterfly Garden - Dubai
- tickets / global-village / create: none → Global Village
- tickets / img-worlds-of-adventure / create: none → IMG Worlds of Adventure
- tickets / ski-dubai-tickets / create: none → Ski Dubai Tickets
- tickets / dubai-safari-park / create: none → Dubai Safari Park
- tickets / atlantis-aquaventure-waterpark / create: none → Atlantis Aquaventure Waterpark
- tickets / louvre-abu-dhabi / price: {"priceType":"onRequest","amountAED":58,"priceNote":"Tickets arranged for you"} → {"priceType":"from","amountAED":58,"priceNote":"per person"}
- tickets / ferrari-world-abu-dhabi / whatsIncluded: 4 → 2
- tickets / ferrari-world-abu-dhabi / price: {"priceType":"onRequest","amountAED":142,"priceNote":"Tickets arranged for you"} → {"priceType":"from","amountAED":295,"priceNote":"per person"}
- tickets / warner-bros-world-day-pass / create: none → Warner Bros. World - Day Pass
- tickets / sea-world-yas-island / create: none → Sea World – Yas Island
- tickets / qasr-al-watan-abu-dhabi / create: none → Qasr Al Watan Abu Dhabi
- tickets / natural-history-museum-abu-dhabi / create: none → Natural History Museum Abu Dhabi
- tickets / teamlab-phenomena / create: none → TeamLab Phenomena
- tickets / the-national-aquarium-abu-dhabi / create: none → The National Aquarium Abu Dhabi
- tickets / snow-abu-dhabi / create: none → Snow Abu Dhabi
- tickets / pearls-kingdom-water-park / create: none → Pearls Kingdom Water Park
- tickets / al-ain-zoo-abu / create: none → Al Ain Zoo Abu
- tickets / al-ain-zoo / create: none → Al Ain Zoo

### `activities` (2)
- activities / test / price: {"priceType":"onRequest","amountAED":null,"priceNote":"per person"} → {"priceType":"onRequest"}
- activities / test-26 / price: {"priceType":"onRequest","amountAED":null,"priceNote":"per person"} → {"priceType":"onRequest"}

### `destinations` (58)
- destinations / georgia-easy-visa-destinations / create: none → Georgia
- destinations / azerbaijan-easy-visa-destinations / create: none → Azerbaijan
- destinations / armenia-easy-visa-destinations / create: none → Armenia
- destinations / kazakhstan-easy-visa-destinations / create: none → Kazakhstan
- destinations / sri-lanka-easy-visa-destinations / create: none → Sri Lanka
- destinations / thailand-easy-visa-destinations / create: none → Thailand
- destinations / azerbaijan-budget-packages / create: none → Azerbaijan
- destinations / sri-lanka-budget-packages / create: none → Sri Lanka
- destinations / georgia-budget-packages / create: none → Georgia
- destinations / thailand-budget-packages / create: none → Thailand
- destinations / egypt-budget-packages / create: none → Egypt
- destinations / malaysia-budget-packages / create: none → Malaysia
- destinations / vietnam-budget-packages / create: none → Vietnam
- destinations / armenia-budget-packages / create: none → Armenia
- destinations / kazakhstan-budget-packages / create: none → Kazakhstan
- destinations / sri-lanka-midrange-packages / create: none → Sri Lanka
- destinations / thailand-midrange-packages / create: none → Thailand
- destinations / singapore-midrange-packages / create: none → Singapore
- destinations / malaysia-midrange-packages / create: none → Malaysia
- destinations / indonesia-midrange-packages / create: none → Indonesia
- destinations / vietnam-midrange-packages / create: none → Vietnam
- destinations / turkey-midrange-packages / create: none → Turkey
- destinations / eastern-europe-midrange-packages / create: none → Eastern Europe
- destinations / jordan-midrange-packages / create: none → Jordan
- destinations / morocco-midrange-packages / create: none → Morocco
- destinations / south-korea-midrange-packages / create: none → South Korea
- destinations / maldives-premium-packages / create: none → Maldives
- destinations / seychelles-premium-packages / create: none → Seychelles
- destinations / mauritius-premium-packages / create: none → Mauritius
- destinations / switzerland-premium-packages / create: none → Switzerland
- destinations / france-premium-packages / create: none → France
- destinations / italy-premium-packages / create: none → Italy
- destinations / greece-premium-packages / create: none → Greece
- destinations / spain-premium-packages / create: none → Spain
- destinations / united-kingdom-premium-packages / create: none → United Kingdom
- destinations / norway-premium-packages / create: none → Norway
- destinations / finland-premium-packages / create: none → Finland
- destinations / iceland-premium-packages / create: none → Iceland
- destinations / india-premium-packages / create: none → India
- destinations / japan-premium-packages / create: none → Japan
- destinations / indonesia-premium-packages / create: none → Indonesia
- destinations / south-africa-premium-packages / create: none → South Africa
- destinations / kenya-premium-packages / create: none → Kenya
- destinations / tanzania-premium-packages / create: none → Tanzania
- destinations / arabian-gulf-cruises / shortDescription: [Short description, inclusions and best season from the CMS] → Arabian Gulf - 7 nights Starting from AED 2,399 Sailing dates: (November 2027 - 
- destinations / arabian-gulf-cruises / longDescription: "" → Arabian Gulf - 7 nights
Starting from AED 2,399
Sailing dates: (November 2027 - 
- destinations / arabian-gulf-cruises / tripLength: "" → 7 nights
- destinations / arabian-gulf-cruises / bestSeason: [Cruise line and dates from the CMS] → November 2027 - April 2028
- destinations / arabian-gulf-cruises / included: 0 → 5
- destinations / arabian-gulf-cruises / price: {"priceType":"onRequest","amountAED":null,"priceNote":"per person"} → {"priceType":"from","amountAED":2399,"priceNote":"per person"}
- destinations / western-mediterranean-cruises / create: none → Western Mediterranean
- destinations / eastern-mediterranean-and-greek-isles-cruises / create: none → Eastern Mediterranean & Greek Isles
- destinations / norwegian-fjords-cruises / create: none → Norwegian Fjords
- destinations / southeast-asia-cruises / create: none → Southeast Asia
- destinations / japan-and-east-asia-cruises / create: none → Japan & East Asia
- destinations / alaska-and-pacific-northwest-cruises / create: none → Alaska & Pacific Northwest
- destinations / caribbean-and-bahamas-cruises / create: none → Caribbean & Bahamas
- destinations / european-river-cruises-cruises / create: none → European River Cruises

### `holidayStyles` (5)
- holidayStyles / easy-visa-destinations / destinations: 3 → 9
- holidayStyles / budget-packages / destinations: 3 → 12
- holidayStyles / midrange-packages / destinations: 3 → 14
- holidayStyles / premium-packages / destinations: 3 → 21
- holidayStyles / cruises / destinations: 3 → 11

### `b2bServices` (15)
- b2bServices / dmc-services / intro: Ground handling in the UAE for travel agencies and tour operators. → Ground Handling Solutions for Travel Partners
- b2bServices / dmc-services / serviceDescription: existing → AB.TOURS UAE delivers comprehensive destination management and ground handling a
- b2bServices / dmc-services / whatWeHandle: 4 → 7
- b2bServices / transportation-services / title: Transportation Services → Transportation & Chauffeur Services
- b2bServices / transportation-services / intro: Chauffeur, airport and group transport, delivered with our sister company AB Tra → Private chauffeur transfers, airport meet-and-greet, and group coaches
- b2bServices / transportation-services / serviceDescription: existing → AB.TOURS UAE provides reliable ground transportation across Dubai, Abu Dhabi, an
- b2bServices / transportation-services / whatWeHandle: 4 → 5
- b2bServices / mice / intro: Meetings, incentives, conferences and exhibitions across the UAE. → Bespoke meetings, incentive programs, conferences, and exhibitions across the UA
- b2bServices / mice / serviceDescription: existing → AB.TOURS UAE delivers end-to-end MICE management across Dubai, Abu Dhabi, and gl
- b2bServices / mice / whatWeHandle: 4 → 5
- b2bServices / visa-services / serviceDescription: existing → AB.TOURS UAE provides end-to-end UAE visa assistance for leisure guests, corpora
- b2bServices / visa-services / whatWeHandle: 4 → 5
- b2bServices / corporate-travel / intro: Business trips to and within the UAE, handled end to end. → Seamless business travel across the UAE and international destinations, managed 
- b2bServices / corporate-travel / serviceDescription: existing → AB.TOURS UAE manages corporate travel programs for regional enterprises, visitin
- b2bServices / corporate-travel / whatWeHandle: 4 → 5

### `pages` (28)
- pages / company-profile / editorialTextImage.body: existing → Operating under ABT Travel and Tourism LLC, AB.TOURS UAE is a fully licensed des
- pages / company-profile / keyFacts.Founded: [Year] → 2026
- pages / company-profile / keyFacts.Licences: [UAE licences] → 1069637
- pages / company-profile / linkCards.AB Group: [Group description] → AB Group is a leading regional mobility enterprise operating across the UAE, Sau
- pages / why-ab-tours / numberedCards[0].title: A local team → UAE-Based Local Specialists
- pages / why-ab-tours / numberedCards[0].description: Planned and guided by people based in the UAE. → Dubai-based travel experts.
- pages / why-ab-tours / numberedCards[1].title: Licensed DMC → Fully Licensed UAE DMC
- pages / why-ab-tours / numberedCards[1].description: [UAE tourism licences]. → DET-accredited tour operations.
- pages / why-ab-tours / numberedCards[2].title: Own transport → Owned Fleet Synergy
- pages / why-ab-tours / numberedCards[2].description: Transfers by our sister company AB Transport. → Mobility via AB Transport.
- pages / why-ab-tours / numberedCards[3].title: One contact → Single Point of Contact
- pages / why-ab-tours / numberedCards[3].description: A travel designer from first message to last transfer. → One specialist, start to finish
- pages / why-ab-tours / numberedCards[4].title: Tailored, not off a shelf → Bespoke, Never Off-the-Shelf
- pages / why-ab-tours / numberedCards[4].description: Every package adjusted to you. → Tailored to your goals.
- pages / why-ab-tours / numberedCards[5].title: Business ready → Full-Spectrum B2B Capabilities
- pages / why-ab-tours / numberedCards[5].description: DMC, MICE, visa and corporate support. → DMC, MICE, corporate, visas.
- pages / homepage / heroSlider.slides[0].locationLabel: Dubai · The desert → Dubai Heritage Express
- pages / homepage / heroSlider.slides[0].headline: Feel the dunes → Discover Dubai's Living Heritage.
- pages / homepage / thingsToDo.eyebrow: Day trips & tickets → Day trips, activities, & tickets
- pages / homepage / thingsToDo.intro: What’s your travel mood? Pick one — every idea is arranged by our UAE team. → Pick your travel mood. Our UAE team handles the rest.
- pages / homepage / adventuresRail.eyebrow: Bucket-list adventures → Bucket-list activities
- pages / homepage / adventuresRail.intro: Skies, dunes, mountains and sea — the experiences guests talk about for years. → Skies, dunes, mountains, and sea — curated UAE experiences that leave a lasting 
- pages / homepage / holidayStylesFilter.eyebrow: International Outbound Holidays → International Holiday Packages
- pages / homepage / holidayStylesFilter.intro: Holidays for UAE residents, from easy-visa escapes to premium journeys — planned → Bespoke holidays, from effortless visa-friendly escapes to luxury journeys — all
- pages / homepage / statement.prefixText: Desert, mountains, sea and city.  → From desert dunes and rugged mountains to vibrant cities and tranquil seas —
- pages / homepage / statement.highlightedPhrase: Every journey planned by locals → Every journey is curated by local experts
- pages / homepage / statement.suffixText:  — and every request answered by a real person. → , and every detail is handled by a dedicated specialist.
- pages / homepage / emiratesRail.intro: Each emirate has its own character. Most guests combine two or three. Tap the he → Every emirate offers a distinct character, and most travelers combine two or thr

## Questions and decisions for Beetrix360

| Form | Item | Client note / question |
|---|---|---|
| `01 Header, Footer and Site-wide Details.docx` | Office hours | Where is the contact page? |
| `01 Header, Footer and Site-wide Details.docx` | Privacy policy | Pls suggest a standard norm website privacy policy |
| `01 Header, Footer and Site-wide Details.docx` | Terms and conditions | Pls suggest a standard norm website terms & conditions |
| `01 Header, Footer and Site-wide Details.docx` | Cookie notice | Pls suggest a standard norm cookie notice as we dont have any from our end |
| `04 Emirate Pages.docx` | Include Ajman? | Yes |
| `10 About Us Pages.docx` | Company profile PDF | Remove this option |
| `10 About Us Pages.docx` | Team size | Remove team size and replace with Location: Dubai, UAE |

## Image and video file names listed by AB Tours (for next media phase)

| Form | Item | File / instruction |
|---|---|---|
| `01 Header, Footer and Site-wide Details.docx` | Logo — full colour | Replace the current logo with AB.Tours logo and keep the caption UAE below the logo |
| `02 Homepage.docx` | Slide 1 — video | Video: from Dubai Heritage Express Dubai Heritage Express Video.mp4 |
| `02 Homepage.docx` | Slide 6 — video | Video: Generated thru Gemini AI gemini_dubai marina sail_video.mp4 |
| `02 Homepage.docx` | Thrill 2 | Hot Air Balloon adventure (Dubai) Image: Generated thru Gemini AI Gemini_Dubai Hot Air Balloon_Generated_Image.jpg |
| `02 Homepage.docx` | Thrill 3 | Action Flight (Ras Al Khaimah) Image: Generated thru Gemini AI Gemini_ActionFLight_RAK_Generated_Image.jpg |
| `02 Homepage.docx` | Thrill 4 | Desert Safari (Dubai or Abu Dhabi) Image: Generated thru Gemini AI Gemini_Dubai Desert Safari_Generated_Image.jpg |
| `02 Homepage.docx` | Culture 4 | Heritage Express Tour (Dubai) Image: Provided by Dubai Heritage Express Dubai Heritage Express HX Bus.png |
| `02 Homepage.docx` | Relax 1 | Image: Generated thru Gemini AI Gemini_Dubai Sunset Yacht Cruise_Generated_Image.jpg |
| `02 Homepage.docx` | Relax 2 | Image: Generated thru Gemini AI Gemini_Fujairah East Coast Beaches_Generated_Image.jpg |
| `02 Homepage.docx` | Relax 4 | Dhow Cruise Dinner (Dubai) Image: Provided by the supplier Al Seef Dhow Cruise Dubai Creek.jpg |
| `02 Homepage.docx` | Family 1 | Dubai Parks Resort (Dubai) Image: Generated thru Gemini AI Gemini_Dubai Parks Resort_Generated_Image.jpg |
| `02 Homepage.docx` | Family 4 | SeaWorld Abu Dhabi ( Abu Dhabi) Image: Generated thru Gemini AI Gemini_Seaworld Abu Dhabi_Generated_Image.jpg |
| `02 Homepage.docx` | City lights 1 | Burj Khalifa (Dubai) Image: Generated thru Gemini AI Gemini_Burj Khalifa_Generated_Image.jpg |
| `02 Homepage.docx` | City lights 2 | Museum of the Future (Dubai) Image: Photo credit Image by Alexandru Manole from Pixabay Dubai Museum of the Future-alexman89-museum-7137749_1920.jpg |
| `02 Homepage.docx` | City lights 3 | Warner Bros. World (Abu Dhabi) Image: Generated thru Gemini AI Gemini_Warner Bros World Abu Dhabi_Generated_Image.jpg |
| `02 Homepage.docx` | City lights 4 | Louvre Abu Dhabi (Abu Dhabi) Image: Photo credit Image by Tasos Lekkas from Pixabay Louvre Abu Dhabi-tasos_lekkas-architecture-3321261_1920.jpg |
| `04 Emirate Pages.docx` | Homepage card photo | change |
| `04 Emirate Pages.docx` | Homepage card photo | change |
| `04 Emirate Pages.docx` | Homepage card photo | change |
| `04 Emirate Pages.docx` | Cover photo | change |
| `04 Emirate Pages.docx` | Homepage card photo | change |
| `04 Emirate Pages.docx` | Cover photo | change |
| `04 Emirate Pages.docx` | Homepage card photo | change |
| `05 Day Trips.docx` | Card photo | Image: Generated thru Gemini AI Gemini_Dubai in a Day Tour_Generated_Image.jpg |
| `05 Day Trips.docx` | Card photo | Image: Generated thru Gemini AI Gemini_Hatta Day Trip_Generated_Image.jpg |
| `05 Day Trips.docx` | Card photo | Image: Generated thru Gemini AI Gemini_East Coast and Fujairah_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Main photo | Image: Generated thru Gemini AI Gemini_Dubai Shopping Escape_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 1 | Arrival in Dubai Upon arrival at Dubai International Airport, guests are greeted by a dedicated representative and transferred via private vehicle to their selected hotel. Express check-in is arranged to ensure a smooth and efficient arrival experience. The remainder of the day is at leisure, with the option to visit Dubai Mall for an introductory retail immersion and a first glimpse of the city’s luxury landscape. Overnight stay in Dubai. |
| `06 Multi-City Packages.docx` | Day 2 | Mall of the Emirates & Luxury Retail Guests begin the day with entry to Ski Dubai, choosing between the Snow Park or Slope Pass for a refreshing indoor adventure. This is followed by a curated walkthrough of high-end designer boutiques including Chanel, Gucci, and Louis Vuitton, enhanced by a pre-arranged personal shopper session. For those seeking a refined culinary break, lunch can be arranged at Emporio Armani Caffè. Overnight stay in Dubai. Image: Generated thru Gemii AI Gemini_Dubai Shopping Escape Day 2_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 3 | Premium Mall Circuit The itinerary continues with a full-day exploration of Dubai Mall, featuring Fashion Avenue, Galeries Lafayette, and Bloomingdale’s—offering a comprehensive luxury retail experience. Optional enhancements include access to Dubai Aquarium or the At The Top observation deck at Burj Khalifa. In the evening, guests may unwind at City Walk, known for its boutique shopping, upscale dining, and vibrant atmosphere. Overnight stay in Dubai. Image: Photo credit Pixabay Dubai Shopping Escape Day 3-12019-dubai-82438_1920.jpg |
| `06 Multi-City Packages.docx` | Day 4 | Outlet & Global Retail Experience Morning free for leisure or Shopping. In the evening, the itinerary shifts to Global Village, showcasing international retail pavilions, cultural exhibits, and diverse culinary offerings. Alternatively, guests may revisit Mall of the Emirates or explore Dubai Festival City for additional shopping and entertainment options. Overnight stay in Dubai. Image: Photo credit Image by Wian Juanico from Pixabay Dubai Shopping Escape Day 4 - wian-dubai-1235953_1920.jpg |
| `06 Multi-City Packages.docx` | Day 5 | Departure from Dubai Following breakfast at the hotel, guests receive VAT refund assistance before being transferred privately to Dubai International Airport for their onward journey. |
| `06 Multi-City Packages.docx` | Day 1 | Arrival & Cultural Immersion Upon arrival at Dubai International Airport, guests are welcomed and transferred via private vehicle to their selected hotel for check-in and leisure time. In the evening, guests visit the Al Seef heritage district, featuring Emirati street food tastings and cultural storytelling. The experience continues with a traditional dhow cruise dinner, offering panoramic nighttime views of Dubai’s skyline. Overnight stay in Dubai. Image: Downloaded from Canva Al Seef Dubai Day 1.jpg |
| `06 Multi-City Packages.docx` | Day 2 | Indoor Adventure & Luxury Retail The day begins with an immersive visit to Ski Dubai, where guests may choose between the Snow Park or Slope Pass experience. This is followed by a curated luxury retail walkthrough led by a personal shopper, highlighting flagship boutiques including Chanel, Gucci, and Louis Vuitton. Overnight stay in Dubai. Image: Downloaded from Dubai Economy & Tourism DET_Ski Dubai_1.jpg |
| `06 Multi-City Packages.docx` | Day 3 | Heritage Discovery & Desert Safari Guests embark on a half-day guided city tour, including visits to the Dubai Gold Souk and other historic landmarks. In the evening, a premium desert safari experience awaits—featuring dune bashing, sandboarding, camel rides, and a traditional BBQ dinner under the stars in a Bedouin-style camp. Overnight stay in Dubai. Image: Keep |
| `06 Multi-City Packages.docx` | Day 4 | Value Shopping & Global Village Showcase The morning is dedicated to outlet shopping at The Outlet Village, offering premium brands at attractive rates. Optional visits to Sky Views Observatory is  available for added experiential depth Or  In the afternoon, guests explore Dubai Mall’s Fashion Avenue, Dubai Aquarium, and may opt for the At The Top experience at Burj Khalifa. The day concludes with a visit to Global Village, featuring international retail, cultural pavilions, and live entertainment. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Dubai Global Village_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 5 | Departure & VAT Refund Support Following breakfast at the hotel, guests receive assistance with VAT refund procedures before being transferred privately to Dubai International Airport for onward travel. |
| `06 Multi-City Packages.docx` | Day 1 | Arrival & Leisure Upon arrival at Dubai International airport, guests will be welcomed with a private airport transfer followed by hotel check-in. In the evening, an optional visit to Dubai Festival City offers waterfront dining and the captivating IMAGINE light and water show. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Imagine Dubai Festival City_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 2 | Dubai Parks & Resorts Adventure Enjoy full-day access to either Motiongate Dubai or LEGOLAND Dubai, offering immersive entertainment for all ages. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Dubai Parks Resorts_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 3 | Wildlife & Wonder  Begin the day with an optional guided tram tour at Dubai Safari Park. In the afternoon, explore the vibrant displays at Dubai Miracle Garden. Overnight stay in Dubai. Image: Keep |
| `06 Multi-City Packages.docx` | Day 4 | Abu Dhabi Excursion  Embark on a day trip to Abu Dhabi, featuring visits to the Louvre Abu Dhabi and Emirates Park Zoo. Guests may opt to upgrade their experience with entry to Warner Bros. World. Overnight stay in Dubai. Image: Keep |
| `06 Multi-City Packages.docx` | Day 5 | Departure Following breakfast, guests will receive assistance with VAT refund procedures before their private airport transfer. |
| `06 Multi-City Packages.docx` | Day 1 | Arrival & Creekside Welcome Upon arrival at Dubai International airport, guests will be met with a private transfer and assisted with hotel check-in. In the evening, enjoy a leisurely walk through Al Seef, featuring authentic Emirati street food tastings. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Al Seef Dubai_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 2 | Dubai Heritage Circuit Embark on a guided cultural tour including Dubai Museum, Al Fahidi Historical District, and the Gold Souk. An optional visit to Dubai Frame is available for panoramic city views. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Al Fahidi Dubai_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 3 | Sharjah Cultural Capital Full-day excursion to Sharjah with visits to the Museum of Islamic Civilization, Heart of Sharjah heritage area, and Souq Al Arsah. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Souq Al Arsah Sharjah_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 4 | Al Ain Oasis & Forts Discover the heritage of Al Ain with stops at Al Jahili Fort, the lush Al Ain Oasis, and the traditional camel market. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Al Jahili Fort Al Ain_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 5 | Desert Traditions Experience an evening desert safari featuring falconry demonstrations, henna art, and a traditional BBQ dinner in a Bedouin-style camp. Overnight stay in Dubai. Image: Generated thru Gemini AI Gemini_Dubai Desert Safari_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 6 | Departure  Enjoy breakfast followed by VAT refund assistance prior to private airport transfer. |
| `06 Multi-City Packages.docx` | Day 1 | Arrival in Dubai Meet & greet at DXB airport. Private transfer to hotel. Evening leisure at Dubai Marina or optional Dhow Cruise Dinner. Overnight in Dubai. Image: Generated thru Gemini AI Gemini_Dubai Marina_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 2 | Dubai Highlights Half-day city tour: Jumeirah Mosque (photo stop), Burj Al Arab, Atlantis The Palm, and Souk Madinat. Afternoon optional visit to Dubai Mall & Burj Khalifa At The Top (non-prime hours). Overnight in Dubai. Image: Generated thru Gemini AI Gemini_Atlantis the Palm Dubai_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 3 | Desert Safari Experience Late afternoon desert safari with dune bashing, camel ride, henna, and BBQ dinner with live entertainment. Overnight in Dubai. Image: Generated thru Gemini AI Gemini_Dubai Desert Safari1_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 4 | Abu Dhabi Excursion Transfer to Abu Dhabi. Visit Sheikh Zayed Grand Mosque, and Corniche. Optional upgrade to Ferrari World or Louvre Abu Dhabi. Overnight in Abu Dhabi. Image: Generated thru Gemini AI Gemini_Grand Mosque Abu Dhabi_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 5 | Yas Island Leisure Free day for optional theme park access (Warner Bros., Yas Waterworld, or SeaWorld). Evening return to Dubai. Overnight in Dubai. Image: Generated thru Gemini AI Gemini_Yas WaterWorld Abu Dhabi_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 6 | Free at Leisure Breakfast at the hotel. Free at leisure or explore the city on your own. Overnight in Dubai. Image: Generated thru Gemini AI Gemini_Dubai_Generated_Image.jpg |
| `06 Multi-City Packages.docx` | Day 6 | Departure Breakfast and VAT refund assistance. Private transfer to DXB. |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Burj Khalifa observation deck_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Dubai Butterfly Garden_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Dubai Global Village_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_IMG Dubai_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Ski Dubai_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Dubai Safari Park_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Atlantis Aquaventure_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Keep: Generated thru AI Gemini_Louvre Museum Abu dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Ferrari World Abu Dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Warner Bros World Abu Dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_SeaWorld Abu Dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Qasr Al Watan Abu Dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_National Museum Abu Dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Team Lab Phenomena Abu dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_National Aquarium Abu dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Snow Abu Dhabi_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Pearls Kingdom Water Park_Generated_Image.jpg |
| `07 Attraction Tickets.docx` | Photo | Image: Generated thru AI Gemini_Al Ain Zoo_Generated_Image.jpg |
| `07.1 Activity.docx` | Cover photo | change |
| `07.1 Activity.docx` | Photo | Image: |
| `07.1 Activity.docx` | Photo | Image: Provided by the supplier Dubai Express Heritage Express 2.jpeg |
| `07.1 Activity.docx` | Photo | Image: Provided by the supplier Dubai Creek Dhow Cruise.jpeg |
| `07.1 Activity.docx` | Photo | Image: Provided by the supplier Dubai Marina Dhow Cruise.jpeg |
| `07.1 Activity.docx` | Photo | Image: Provided by the supplier Desert Safari Standard.jpeg |
| `07.1 Activity.docx` | Photo | Image: Provided by the supplier Dubai Desert Safari Premium.jpeg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Jet Ski Experience Dubai Harbour_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Dubai Kayaking_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Dubai Helicopter Tour_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Dubai Hot Air Balloon Flights_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Abu Dhabi City Tour_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Provided by supplier Abu Dhabi Desert Safari Standard2.jpeg |
| `07.1 Activity.docx` | Photo | Image: Provided by supplier Abu Dhabi Desert Safari_5.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Yellow Boats Abu Dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Jet Ski Abu Dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Rose Royale Mega Yacht Abu Dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Kayaking Experience in Abu Dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Donut Ride Abu Dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_banana boat abu dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Jet Ski Abu Dhabi_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Ras al Khaimah Desert Safari_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Hot Air Balloon Ras AL Khaimah_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_GForce Aerobatic Flight_Generated_Image.jpg |
| `07.1 Activity.docx` | Photo | Image: Generated thru AI Gemini_Al Suwaidi Pearl Farm_Generated_Image.jpg |
| `08 International Holidays.docx` | Destination: Georgia | Georgia (Tbilisi & Gudauri) – 5 Days Starting From: AED 980 per person Discover the best of Georgia in 5 days—from the charming streets of Old Tbilisi to the snow-capped peaks of Gudauri. Enjoy rich culture, dramatic Caucasus scenery, and great value. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Keep |
| `08 International Holidays.docx` | Destination: Azerbaijan | Azerbaijan (Baku) – 4 Days Starting From: AED 750 per person Short Description: Experience the captivating contrast of old and new in Baku over four unforgettable days. From the UNESCO-listed charm of the Old City to the iconic Flame Towers and scenic Caspian Sea promenade, enjoy a seamless cultural getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Keep |
| `08 International Holidays.docx` | Destination: Armenia | Armenia (Yerevan) – 4 Days Starting From: AED 1,280 per person Short Description: Discover the timeless charm of Yerevan over four unforgettable days. From the iconic pink tuff architecture of Republic Square and the Cascade Complex to sweeping views of Mount Ararat, enjoy a seamless blend of ancient heritage and vibrant café culture. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Tsvetelina Ivanova from Pixabay yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg |
| `08 International Holidays.docx` | Destination: Kazakhstan | Almaty, Kazakhstan – 5 Days Starting From: AED 1,350 per person Short Description: Experience the alpine beauty and vibrant cosmopolitan charm of Almaty over five unforgettable days.From the snow-dusted peaks of Shymbulak and the dramatic vistas of Charyn Canyon to lively green parks and rich Central Asian heritage, enjoy a seamless mountain-and-city escape. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by tom_aaa from Pixabay almaty-tom_aaa-kazakhstan-2726987_1920.jpg |
| `08 International Holidays.docx` | Destination: Sri Lanka | Sri Lanka (Kandy & Bentota) – 5 Nights Starting From: AED 1,550 per person Short Description: Experience the captivating contrast of misty cultural highlands and sun-drenched coastal relaxation over five unforgettable nights in Sri Lanka. From the sacred heritage and lush tea hills of Kandy to the golden beaches and tranquil river lagoons of Bentota, enjoy a seamless and enriching island getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Musthaq Nazeer kandy sri lanka-musthaqsms-temple-204803_pixabay.jpg |
| `08 International Holidays.docx` | Destination: Thailand | Thailand (Bangkok & Pattaya) – 5 Days Starting From: AED 1,100 per person Short Description: Experience the vibrant energy and coastal charm of Thailand over five unforgettable days. From the golden temples, bustling markets, and world-class shopping of Bangkok to the sun-drenched beaches and island adventures of Pattaya, enjoy a seamless and exciting tropical getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Tom from Pixabay analogicus-thailand-7997042_1920.jpg |
| `08 International Holidays.docx` | Cover photo | Image: Photo credit Image by Amanja Hemal from Pixabay amanjahemal-srilanka-2792097.jpg |
| `08 International Holidays.docx` | Destination: Azerbaijan | Azerbaijan (Baku) – 4 Days Starting From: AED 750 per person Short Description: Experience the captivating contrast of old and new in Baku over four unforgettable days. From the UNESCO-listed charm of the Old City to the iconic Flame Towers and scenic Caspian Sea promenade, enjoy a seamless cultural getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Ghazaleh Taeb from Pixabay Baku-ghazalehtaeb-baku-3513392_1920.jpg |
| `08 International Holidays.docx` | Destination: Sri Lanka | Sri Lanka (Colombo & Kandy) – 4 Days Starting From: AED 890 per person Short Description: Immerse yourself in the tropical charm and rich heritage of Sri Lanka over four unforgettable days.From the sacred temples and misty tea hills of Kandy to the vibrant coastal capital of Colombo, enjoy a seamless and enriching island escape. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo creditImage by lin2015 from Pixabay kandy-lin2015-tea-7331591.jpg |
| `08 International Holidays.docx` | Destination: Georgia | Georgia (Tbilisi & Gudauri) – 5 Days Starting From: AED 980 per person Discover the best of Georgia in 5 days—from the charming streets of Old Tbilisi to the snow-capped peaks of Gudauri. Enjoy rich culture, dramatic Caucasus scenery, and great value. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Ekaterina from Pixabay tbilisi-murrrphoto-buildings-5969549.jpg |
| `08 International Holidays.docx` | Destination: Thailand | Thailand (Bangkok & Pattaya) – 5 Days Starting From: AED 1,100 per person Short Description: Experience the vibrant energy and coastal charm of Thailand over five unforgettable days. From the golden temples, bustling markets, and world-class shopping of Bangkok to the sun-drenched beaches and island adventures of Pattaya, enjoy a seamless and exciting tropical getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Dean Moriarty from Pixabay bangkok-terimakasih0-fruits-1023722.jpg |
| `08 International Holidays.docx` | Destination: Malaysia | Malaysia (Kuala Lumpur & Genting Highlands) – 5 Days Starting From: AED 1,200 per person Short Description: Experience the vibrant skyline and cool mountain escapes of Malaysia over five unforgettable days.From the iconic Petronas Twin Towers, cultural landmarks, and bustling street markets of Kuala Lumpur to the misty highland resorts and entertainment of Genting Highlands, enjoy a seamless and memorable getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Pixabay kuala lumpur-1965937-twin-towers-1379220.jpg |
| `08 International Holidays.docx` | Destination: Vietnam | Vietnam (Ho Chi Minh & Mekong Delta) – 5 Days Starting From: AED 1,250 per person Short Description: Experience the dynamic energy and riverfront charm of Southern Vietnam over five unforgettable days. From the historic landmarks, bustling markets, and vibrant street cafés of Ho Chi Minh City to the lush waterways, floating markets, and tropical fruit orchards of the Mekong Delta, enjoy a seamless and enriching getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo creditImage by Ngo Minh Tuan from Pixabay ho chi minh-tuan86-ben-thanh-market-2203445.jpg |
| `08 International Holidays.docx` | Destination: Armenia | Armenia (Yerevan) – 4 Days Starting From: AED 1,280 per person Short Description: Discover the timeless charm of Yerevan over four unforgettable days. From the iconic pink tuff architecture of Republic Square and the Cascade Complex to sweeping views of Mount Ararat, enjoy a seamless blend of ancient heritage and vibrant café culture. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Tsvetelina Ivanova from Pixabay yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg |
| `08 International Holidays.docx` | Destination: Kazakhstan | Almaty, Kazakhstan – 5 Days Starting From: AED 1,350 per person Short Description: Experience the alpine beauty and vibrant cosmopolitan charm of Almaty over five unforgettable days.From the snow-dusted peaks of Shymbulak and the dramatic vistas of Charyn Canyon to lively green parks and rich Central Asian heritage, enjoy a seamless mountain-and-city escape. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by tom_aaa from Pixabay almaty-tom_aaa-kazakhstan-2726987_1920.jpg |
| `08 International Holidays.docx` | Cover photo | Image: Image by Pexels from Pixabay pexels-prague-1845560.jpg |
| `08 International Holidays.docx` | Destination: Sri Lanka | Sri Lanka (Kandy & Bentota) – 6 Days Starting From: AED 1,550 per person Short Description: Experience the captivating contrast of misty cultural highlands and sun-drenched coastal relaxation over six unforgettable days in Sri Lanka. From the sacred temples and lush tea hills of Kandy to the golden beaches and tranquil river lagoons of Bentota, enjoy a seamless and enriching island getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by DEZALB from Pixabay dezalb-sri-lanka-897819.jpg |
| `08 International Holidays.docx` | Destination: Thailand | Thailand (Phuket & Krabi) – 5 Days Starting From: AED 1,650 per person (land-only package) Short Description: Experience the tropical paradise of Southern Thailand over five unforgettable days. From the golden beaches, lively island atmosphere, and sunset viewpoints of Phuket to the dramatic limestone cliffs, turquoise lagoons,and tranquil shores of Krabi, enjoy a seamless and rejuvenating coastal getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Arek Socha from Pixabay phuket-qimono-beach-2084350.jpg |
| `08 International Holidays.docx` | Destination: Singapore | Singapore Discovery – 4 Days Starting From: AED 1,750 per person Short Description: Experience the futuristic skyline, vibrant cultural quarters, and world-class attractions of Singapore over four unforgettable days. From iconic city landmarks and a thrilling after-dark wildlife adventure at the Night Safari to a scenic cable car ride and coastal fun on Sentosa Island, enjoy a seamless and action-packed getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Graham Hobster from Pixabay graham-h-singapore-2358810.jpg |
| `08 International Holidays.docx` | Destination: Malaysia | Malaysia (Kuala Lumpur & Penang) – 6 Days Starting From: AED 1,800 per person Short Description: Experience the vibrant energy and cultural richness of Malaysia over six unforgettable days. From the iconic skyline and bustling markets of Kuala Lumpur to the heritage streets, coastal charm, and world-renowned culinary scene of Penang, enjoy a seamless and enriching getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Tracey Wong from Pixabay penang-foursummers-khoo-kongsi-2676193 |
| `08 International Holidays.docx` | Destination: Indonesia | Bali, Indonesia – 5 Days Starting From: AED 1,900 per person Short Description: Experience the enchanting beauty and serene island charm of Bali over five unforgettable days. From the lush terraced rice fields, sacred temples, and artistic heart of Ubud to the sun-drenched beaches, dramatic cliffside sunsets, and vibrant coastal atmosphere of South Bali, enjoy a seamless and rejuvenating tropical escape. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Agung Atmaja from Pixabay bali-agungatmaja-temple-7195520 |
| `08 International Holidays.docx` | Destination: Vietnam | Vietnam (Hanoi & Ha Long Bay) – 6 Days Starting From: AED 2,150 per person Short Description: Experience the timeless heritage and breathtaking natural wonders of Northern Vietnam over six unforgettable days. From the French-colonial charm, ancient temples, and bustling Old Quarter of Hanoi to a scenic cruise through the towering limestone karsts and emerald waters of Ha Long Bay, enjoy a seamless and enriching getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Thinh La from Pixabay thinhla-ha-long-4364342.jpg |
| `08 International Holidays.docx` | Destination: Turkey | Türkiye (Istanbul & Cappadocia) – 6 Days Starting From: AED 2,400 per person Short Description: Experience the timeless splendor and surreal landscapes of Türkiye over six unforgettable days. From the historic domes, grand bazaars, and Bosphorus views of Istanbul to the fairy chimneys, ancient cave dwellings, and sunrise hot-air balloons of Cappadocia, enjoy a seamless and enriching getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Mario Ceccherini from Pixabay cappadocia-mario555-uchisar-277031.jpg |
| `08 International Holidays.docx` | Destination: Eastern Europe | Eastern Europe (Prague & Budapest) – 7 Days Starting From: AED 2,800 per person Short Description: Experience the fairytale charm and imperial grandeur of Central Europe over seven unforgettable days. From the cobblestone lanes of Prague’s Old Town and the historic Charles Bridge to the majestic Danube riverfront,thermal baths, and grand architecture of Budapest, enjoy a seamless and enriching getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Image by Tamás from Pixabay giraffew-budapest-10498528.jpg |
| `08 International Holidays.docx` | Destination: Jordan | Jordan (Amman, Petra & Dead Sea) – 5 DaysStarting From: AED 2,875 per person (land-only package) Short Description: Experience the timeless wonders and natural marvels of Jordan over five unforgettable days. From the ancient citadel and vibrant streets of Amman to the rose-red rock-cut city of Petra and the therapeutic, mineral-rich waters of the Dead Sea, enjoy a seamless and enriching Middle Eastern escape. Image: Image by LoggaWiggler from Pixabay loggawiggler-ed-deir-3009.jpg |
| `08 International Holidays.docx` | Destination: Morocco | Morocco (Casablanca & Marrakech) – 7 Days Starting From: AED 2,900 per person Short Description: Experience the vibrant colors, royal heritage, and Atlantic charm of Morocco over seven unforgettable days. From the majestic Hassan II Mosque and coastal boulevards of Casablanca to the bustling souks,historic palaces, and sunset atmosphere of Marrakech’s Jemaa el-Fnaa, enjoy a seamless and captivating cultural escape. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Image by Sebastian from Pixabay marrakech-misebastian-market-10326681 |
| `08 International Holidays.docx` | Destination: South Korea | South Korea (Seoul & Nami Island) – 6 Days Starting From: AED 3,100 per person Short Description:Experience the dynamic blend of royal heritage, futuristic cityscapes, and scenic island charm in South Korea over six unforgettable days. From the grand palaces, traditional hanok villages, and bustling shopping districts of Seoul to the picturesque tree-lined avenues of Nami Island, enjoy a seamless and enriching getaway. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Image by huong nguyen from Pixabay seoul-huongnguyen123-korea-7366036 |
| `08 International Holidays.docx` | Destination: Maldives (Indian Ocean) | Maldives Short Description: Indulge in the ultimate private island luxury and crystal-clear turquoise lagoons of the Maldives. From secluded overwater sanctuaries, powder-white beaches, and vibrant coral reefs to bespoke beachfront dining and serene Indian Ocean sunsets, enjoy an effortless, first-class tropical retreat. Image: Photo credit Image by romaneau from Pixabay Maldives-romaneau-beach-666122.jpg |
| `08 International Holidays.docx` | Destination: Seychelles (Indian Ocean) | Seychelles Short Description: Discover secluded tropical prestige and untouched natural splendor across the Seychelles.From private hillside villas overlooking the granite peaks and turquoise bays of Mahé to powder-white beaches, lush palm sanctuaries, and crystalline waters in Praslin, enjoy a bespoke, first-class Indian Ocean retreat. Image: Photo credit Image by pascal OHLMANN from Pixabay Seychelles-scapin-sea-1404191_1920.jpg |
| `08 International Holidays.docx` | Destination: Mauritius (Indian Ocean) | Mauritius Short Description: Explore refined coastal elegance and dramatic volcanic beauty across Mauritius. From five-star beachfront sanctuaries, championship golf greens, and serene turquoise lagoons to private catamaran cruises and lush emerald mountain peaks, enjoy a bespoke, first-class Indian Ocean escape. Image: Photo credit Image by wurliburli from Pixabay mauritius-wurliburli-waterfall-5056207.jpg |
| `08 International Holidays.docx` | Destination: Switzerland (Europe) | Switzerland Short Description: Immerse yourself in the timeless prestige and breathtaking Alpine majesty of Switzerland. From five-star lakeside sophistication, private luxury boutiques, and historic elegance in Zurich to panoramic mountain vistas,serene private lake cruises, and bespoke hospitality in Lucerne, enjoy a curated, first-class European escape. Image: Photo credit Image by Julius Silver from Pixabay switzerland-julius_silver-schilthorn-3033448.jpg |
| `08 International Holidays.docx` | Destination: France (Europe) | France Short Description: Immerse yourself in timeless elegance, world-renowned art, and Mediterranean glamour across France. From iconic landmarks, haute couture avenues, and private Seine river cruises in Paris to sun-drenched coastal promenades and five-star seaside sophistication along the French Riviera, enjoy a curated, first-class European retreat. Image: Image by Pete Linforth from Pixabay france-thedigitalartist-eiffel-tower-3349075.jpg |
| `08 International Holidays.docx` | Destination: Italy (Europe) | Italy Short Description: Discover timeless artistry, Renaissance splendor, and romantic coastal charm across Italy. From private historical tours and haute couture avenues in Rome to Tuscan countryside elegance in Florence and private gondola glides along the Grand Canal in Venice, enjoy a bespoke, first-class European retreat. Image: Photo credit Image by zebby_ from Pixabay zebby-italy-8266783.jpg |
| `08 International Holidays.docx` | Destination: Greece (Europe) | Greece Short Description: Experience timeless classical heritage and iconic Aegean elegance across Greece. From private archaeological tours, boutique rooftop dining, and historic charm in Athens to cliffside infinity suites, private sunset catamaran cruises, and caldera views in Santorini, enjoy a bespoke, first-class European escape. Image: Image by Michelle Maria from Pixabay greece-michelle-maria-santorini-416136.jpg |
| `08 International Holidays.docx` | Destination: Spain (Europe) | Spain Short Description: Savor royal heritage, architectural brilliance, and Mediterranean sophistication across Spain. From grand boulevards, private art gallery tours, and refined dining in Madrid to modernist masterpieces, coastal elegance, and exclusive yacht charters in Barcelona, enjoy a bespoke, first-class European retreat. Image: Photo credit Image by Enrique from Pixabay spain-granada-elg21-church-7410428.jpg |
| `08 International Holidays.docx` | Destination: United Kingdom (Europe) | United Kingdom Short Description: Embrace royal heritage, timeless prestige, and aristocratic elegance across the United Kingdom. From private heritage tours, Mayfair boutiques, and exclusive Thames river cruises in London to historic castles, cobblestone streets, and bespoke Scottish hospitality in Edinburgh, enjoy a curated, first-class European escape. Image: Photo credit Image by Alfonso Cerezo from Pixabay uk-alfcermed-royal-guard-1815020.jpg |
| `08 International Holidays.docx` | Destination: Norway (Scandinavia) | Norway Short Description: Unveil dramatic coastal grandeur, serene Nordic elegance, and pristine natural beauty across Norway.From contemporary waterfront architecture, private gallery tours, and refined dining in Oslo to panoramic first-class rail journeys and private fjord cruises surrounded by towering cliffs and waterfalls, enjoy a bespoke, first-class Scandinavian escape. Image: Photo credit Image by Nico Grütter from Pixabay norway-nicos_fotowelt-landscape-9772229.jpg |
| `08 International Holidays.docx` | Destination: Finland (Scandinavia) | Finland Short Description: Step into serene Nordic design, snow-covered wilderness, and celestial Arctic wonder across Finland.From waterfront elegance, private architectural tours, and Michelin-starred dining in Helsinki to heated glass-igloo sanctuaries, private husky safaris, and Northern Lights viewing in Lapland, enjoy a bespoke, first-class Scandinavian escape. Image: Photo credit Image by 🌸♡💙♡🌸 Julita 🌸♡💙♡🌸 from Pixabay finland-pasja1000-sled-3953650.jpg |
| `08 International Holidays.docx` | Destination: Iceland (Scandinavia) | Iceland Short Description: Journey through dramatic volcanic landscapes, geothermal serenity, and untamed Arctic beauty across Iceland. From sleek boutique hospitality and refined Nordic gastronomy in Reykjavik to private super-jeep glacier expeditions, exclusive Blue Lagoon retreats, and Northern Lights viewing across the Golden Circle, enjoy a bespoke,first-class escape. Image: Photo credit Pixabay 12019-iceland-1768744.jpg |
| `08 International Holidays.docx` | Destination: India (Asia) | India Short Description: Delve into royal heritage, architectural grandeur, and timeless palatial splendor across India. From private monument tours and heritage dining in New Delhi to sunrise views of the Taj Mahal in Agra and five-star former royal palace stays in Jaipur, enjoy a bespoke, first-class escape. Image: Photo credit Image by يسرا توكل from Pixabay india-yosratawakol-cultural-tourism-5264542.jpg |
| `08 International Holidays.docx` | Destination: Japan (Asia) | Japan Short Description: Bask in refined aesthetics, centuries-old tradition, and serene natural beauty across Japan. From Michelin-starred gastronomy and Ginza boutiques in Tokyo to private open-air hot spring ryokans overlooking Mount Fuji in Hakone and tranquil tea ceremonies in Kyoto, enjoy a bespoke, first-class East Asian escape. Image: Photo credit Image by Nick115 from Pixabay Japan-nick115-heritage-5430081.jpg |
| `08 International Holidays.docx` | Destination: Indonesia (Asia) | Indonesia Short Description: Escape tropical serenity, lush jungle artistry, and coastal prestige across Indonesia. From secluded infinity-pool villas overlooking emerald rice terraces in Ubud to cliffside oceanfront sanctuaries, holistic wellness rituals,and private yacht charters in Bali, enjoy a tailored, first-class Southeast Asian escape. Image: Image by thibaultjugain from Pixabay indonesia-thibaultjugain-real-estate-4955086_1920.jpg |
| `08 International Holidays.docx` | Destination: South Africa (Africa) | South Africa Short Description: Delight in coastal elegance, dramatic mountain grandeur, and untamed wildlife prestige across South Africa. From secluded waterfront suites overlooking Table Mountain and private Cape Winelands estates to ultra-luxury bush lodges, sunset fine dining, and private Big Five game drives in Greater Kruger, enjoy a tailored, first-class African escape. Image: Photo credit Image by Albrecht Fietz from Pixabay south africa-capetown-fietzfotos-road-5904909_1920.jpg |
| `08 International Holidays.docx` | Destination: Kenya (Africa) | Kenya Short Description: Delight in sweeping savannah grandeur, timeless wildlife heritage, and understated bush elegance across Kenya. From boutique manor stays and private wildlife conservation encounters in Nairobi to ultra-luxury tented camps, champagne bush breakfasts, and private Big Five game drives across the Masai Mara, enjoy a tailored, first-class East African escape. Image: Photo credit Image by Pete Ball from Pixabay kenya-peterjohnball0-rhino-6065480_1920.jpg |
| `08 International Holidays.docx` | Destination: Tanzania (Africa) | Tanzania Short Description: Elevate your East African holiday with a seamless blend of iconic wildlife safaris and private Indian Ocean luxury across Tanzania. Pair rim-top suites overlooking the Ngorongoro Crater and exclusive tented camps in the Serengeti with beachfront pool villas in Zanzibar, supported by private bush flights, dedicated 4x4 game drives, and personalized concierge care from the UAE. Image: Photo credit Pixabay tanzania-ngorongoro-7523944-tribe-6758620_1920.jpg |
| `08 International Holidays.docx` | Destination: Arabian Gulf | Arabian Gulf - 7 nights Starting from AED 2,399 Sailing dates: (November 2027 - April 2028) Key ports of call: Dubai, Abu Dhabi, Sir Bani Yas Island, Doha, Bahrain & Muscat Image: Generated thru Gemini AI Gemini_Generated_MSC Arabian Cruise Image.jpg |
| `08 International Holidays.docx` | Destination: Western Mediterranean | Western Mediterranean - 7 nights Starting from AED 3,850 Sailing dates: (April 2027 - October 2027) Key ports of call: Rome, Barcelona, Marseille, Genoa & Palma de Mallorca Image: Generated thru Gemini AI Gemini_Generated_Western Mediterannean_Image.jpg |
| `08 International Holidays.docx` | Destination: Eastern Mediterranean & Greek Isles | Eastern Mediterranean & Greek Isles - 7 nights Starting from AED 4,150 Sailing dates: (May 2027 - October 2027) Key ports of call: Athens, Santorini, Mykonos, Kusadasi & Dubrovnik Image: Generated thru Gemini AI Gemini_Generated_Eastern Mediterannean_Image.jpg |
| `08 International Holidays.docx` | Destination: Norwegian Fjords | Eastern Norwegian Fjords - 7 nights Starting from AED 4,850 Sailing dates: (May 2027 - September 2027) Key ports of call: Oslo, Flåm, Geiranger, Bergen & Stavanger Image: Generated thru Gemini AI Gemini_Generated_Eastern Norwegian Fjords_Image.jpg |
| `08 International Holidays.docx` | Destination: Southeast Asia (Singapore Roundtrip) | Southeast Asia (Singapore Roundtrip) - 4 to 5 nights Starting from AED 2,750 Sailing dates: Year-round Key ports of call: Singapore, Penang, Kuala Lumpur & Phuket Image: Generated thru Gemini AI Gemini_Generated_South East Asia Cruise_Image.jpg |
| `08 International Holidays.docx` | Destination: Japan & East Asia | Japan & East Asia - 7 to 9 nights Starting from AED 5,400 Sailing dates: (March 2027 - November 2027) Key ports of call: Tokyo (Yokohama), Kyoto (Osaka), Hiroshima & Jeju Island Image: Generated thru Gemini AI Gemini_Generated_Japan and East Asia Cruise_Image.jpg |
| `08 International Holidays.docx` | Destination: Alaska & Pacific Northwest | Alaska & Pacific Northwest - 7 nights Starting from AED 5,200 Sailing dates: (May 2027 - September 2027) Key ports of call: Vancouver, Seattle, Juneau, Skagway & Ketchikan Image: Generated thru Gemini AI Gemini_Generated_Alaska and Pacific Northwest Cruise_Image.jpg |
| `08 International Holidays.docx` | Destination: Caribbean & Bahamas | Caribbean & Bahamas - 7 nights Starting from AED 3,450 Sailing dates: Year-round Key ports of call: Miami, Nassau, Cozumel & Private Cruise Line Islands Image: Generated thru Gemini AI Gemini_Generated_Caribbean and Bahamas Cruise_Image.jpg |
| `08 International Holidays.docx` | Destination: European River Cruises (Danube & Rhine) | European River Cruises (Danube & Rhine) - 7 nights Starting from AED 8,900 Sailing dates: (April 2027 - December 2027) Key ports of call: Vienna, Budapest, Passau, Amsterdam & Basel Image: Generated thru Gemini AI Gemini_Generated_European River Cruise_Image.jpg |
| `09 B2B and Corporate Services.docx` | Cover photo | Image: Generated thru Gemini AI Gemini_Generated_Transportation and Chaffeur Service_Image.jpg |
| `09 B2B and Corporate Services.docx` | Section photo | change |
| `09 B2B and Corporate Services.docx` | Section photo | change |

## Shortened text (101 fields — full originals in `docs/client-content/2026-11-24/parsed/overflow.json`)

| Field | Limit | Shortened | Original |
|---|---|---|---|
| `Emirate(dubai).gettingThere` | 40 | Direct flights into Dubai International | Direct flights into Dubai International Airport |
| `Emirate(abu-dhabi).gettingThere` | 40 | Direct flights into Zayed International | Direct flights into Zayed International Airport |
| `Emirate(abu-dhabi).transfers` | 40 | Private Chauffeur & Fleet Services | Private Chauffeur & Fleet Services by AB Transport |
| `Emirate(sharjah).gettingThere` | 40 | Direct flights into Sharjah | Direct flights into Sharjah International Airport |
| `Emirate(sharjah).transfers` | 40 | Private Chauffeur & Fleet Services | Private Chauffeur & Fleet Services by AB Transport |
| `Emirate(ras-al-khaimah).gettingThere` | 40 | Direct flights into Ras Al Khaimah | Direct flights into Ras Al Khaimah International Airport |
| `Emirate(ras-al-khaimah).transfers` | 40 | Private Chauffeur & Fleet Services | Private Chauffeur & Fleet Services by AB Transport |
| `Emirate(fujairah).gettingThere` | 40 | From Dubai: ~1 hr 15 mins to 1 hr 30 | From Dubai: ~1 hr 15 mins to 1 hr 30 mins by road |
| `Emirate(fujairah).transfers` | 40 | Private Chauffeur & Fleet Services | Private Chauffeur & Fleet Services by AB Transport |
| `Emirate(umm-al-quwain).transfers` | 40 | Private Chauffeur & Fleet Services | Private Chauffeur & Fleet Services by AB Transport |
| `Emirate(ajman).transfers` | 40 | Private Chauffeur & Fleet Services | Private Chauffeur & Fleet Services by AB Transport |
| `DayTrip(abu-dhabi-in-a-day).highlights[1]` | 80 | Waterfront & Palaces: Abu Dhabi Corniche, Emirates Palace & Qasr Al Watan | Waterfront & Palaces: Abu Dhabi Corniche, Emirates Palace & Qasr Al Watan drive-by |
| `DayTrip(ras-al-khaimah-day).highlights[1]` | 80 | Coastal & Local Heritage: Al Rams Fishing Village drive & optional Suwaidi | Coastal & Local Heritage: Al Rams Fishing Village drive & optional Suwaidi Pearls Farm |
| `Package(page-uae-experiences-multi-city-packages-7-day-uae-highlights).intro` | 90 | Immerse yourself in Dubai’s world-class retail scene—from luxury fashion and outlet | Immerse yourself in Dubai’s world-class retail scene—from luxury fashion and outlet bargains to curated mall experiences and VAT refund support. |
| `Package(page-uae-experiences-multi-city-packages-5-day-dubai-abu-dhabi-family).intro` | 90 | Uncover Dubai’s irresistible mix of world-class shopping, rich cultural heritage | Uncover Dubai’s irresistible mix of world-class shopping, rich cultural heritage, and thrilling experiences—all seamlessly packaged into a high-impact itinerary designed to captivate, convert, and deliver exceptional value. |
| `Package(page-uae-experiences-multi-city-packages-4-day-desert-and-heritage).intro` | 90 | A playful, memory-making itinerary designed for families with children—blending | A playful, memory-making itinerary designed for families with children—blending interactive attractions, wildlife encounters, and cultural touchpoints across Dubai and Abu Dhabi. |
| `Package(page-uae-experiences-multi-city-packages-6-day-east-coast-and-mountains).intro` | 90 | A curated journey through the UAE’s cultural heartlands—featuring Emirati traditions | A curated journey through the UAE’s cultural heartlands—featuring Emirati traditions, historic architecture, and UNESCO-recognized sites across Dubai, Sharjah, and Al Ain. |
| `Package(page-uae-experiences-multi-city-packages-6-day-east-coast-and-mountains).included[3]` | 80 | Heritage tours with private transfers in Dubai, Sharjah, and Al Ain as | Heritage tours with private transfers in Dubai, Sharjah, and Al Ain as mentioned in the itinerary |
| `Package(new).intro` | 90 | A seamless twin-city experience that showcases the UAE’s modern marvels and cultural | A seamless twin-city experience that showcases the UAE’s modern marvels and cultural depth. Ideal for first-time visitors, leisure groups, and FITs seeking a balanced mix of architecture, entertainment, and heritage. |
| `Ticket(img-worlds-of-adventure).whatsIncluded[5]` | 80 | IMG Tickets include access to Marvel / Lost Valley / Cartoon Network / IMG | IMG Tickets include access to Marvel / Lost Valley / Cartoon Network / IMG Boulevard / The Hunted Town. |
| `Ticket(ski-dubai-tickets).whatsIncluded[0]` | 80 | Single entry including unlimited Snow Cavern, Tobogganing, Giant Zorb Ball, Bob | Single entry including unlimited Snow Cavern, Tobogganing, Giant Zorb Ball, Bob Sleigh, Tube Run and Bumper Cars |
| `Ticket(ski-dubai-tickets).whatsIncluded[3]` | 80 | Winter Gear: jacket, trousers, disposable socks and snow boots. | Winter Gear: jacket, trousers, disposable socks and snow boots. Complimentary fleece gloves |
| `Ticket(dubai-safari-park).whatsIncluded[1]` | 80 | Access to 6 zones (African Village, Asian Village, Explorer Village, Arabian | Access to 6 zones (African Village, Asian Village, Explorer Village, Arabian Desert, Kids Farm and Alwadi). |
| `Ticket(ferrari-world-abu-dhabi).whatsIncluded[1]` | 80 | Note: these rides are not included in Ferrari day pass 1) Electric karting 2) | Note: these rides are not included in Ferrari day pass 1) Electric karting 2) Advanced Scuderia Challenge. |
| `Ticket(the-national-aquarium-abu-dhabi).whatsIncluded[1]` | 80 | A beautiful journey through the Aquarium, whilst exploring all sorts of aquatic | A beautiful journey through the Aquarium, whilst exploring all sorts of aquatic life. |
| `Ticket(al-ain-zoo-abu).whatsIncluded[1]` | 80 | Access to all the exhibits, zones, and attractions within Al Ain Zoo | Access to all the exhibits, zones, and attractions within Al Ain Zoo and an opportunity to observe a diverse range of animal species from around the world, including mammals,birds, reptiles, and more. |
| `Activity(dubai-half-day-city-tour).included[0]` | 80 | Pickup & Drop-off Service \| Pick-Up & Drop-Off in an air-conditioned vehicle | Pickup & Drop-off Service \| Pick-Up & Drop-Off in an air-conditioned vehicle from Dubai hotels (8:00 - 8:30 AM to 12:30 - 1:00 PM). |
| `Activity(dubai-half-day-city-tour).included[5]` | 80 | Burj Al Arab \| The Sail-shaped hotel & the world’s only seven-star hotel next | Burj Al Arab \| The Sail-shaped hotel & the world’s only seven-star hotel next to Jumeirah beach (15-20 minutes stop) |
| `Activity(dubai-half-day-city-tour).included[6]` | 80 | The Palm Island \| The Biggest man-made island on earth with incredible beaches | The Palm Island \| The Biggest man-made island on earth with incredible beaches, water sports activities, world-class accommodation (road trip) |
| `Activity(dubai-half-day-city-tour).included[8]` | 80 | Mall of Emirates \| Enjoy Ski Dubai & finest shopping, dining, and entertainment | Mall of Emirates \| Enjoy Ski Dubai & finest shopping, dining, and entertainment activities (road trip) |
| `Activity(heritage-express).included[3]` | 80 | Pass by key historical landmarks: Al Fahidi Neighbourhood, Al Seef, Al Fahidi | Pass by key historical landmarks: Al Fahidi Neighbourhood, Al Seef, Al Fahidi Fort, |
| `Activity(heritage-express).included[5]` | 80 | Discover the UAE’s history and key Dubai landmarks through live commentary | Discover the UAE’s history and key Dubai landmarks through live commentary by our Emirati Cultural Ambassador. |
| `Activity(heritage-express).included[6]` | 80 | Hop off at Jumeirah Mosque Majlis and the Once Upon a Time Museum for 30 | Hop off at Jumeirah Mosque Majlis and the Once Upon a Time Museum for 30 minutes, where you can enjoy Arabic snacks, play indoor games, visit the souvenir shop, and explore a collection of ancient artifacts. |
| `Activity(abu-dhabi-city-tour-full-day-sic).included[0]` | 80 | Guided tour of Abu Dhabi's key attractions, including Sheikh Zayed Grand | Guided tour of Abu Dhabi's key attractions, including Sheikh Zayed Grand Mosque, Emirates Palace and Corniche, |
| `Activity(desert-safari-with-bbq-dinner-premium-sic-13).included[0]` | 80 | Pick up and drop off by 4x4 vehicles (Land Cruiser, Toyota Sequoia, or Nissan | Pick up and drop off by 4x4 vehicles (Land Cruiser, Toyota Sequoia, or Nissan Patrol). |
| `Activity(desert-safari-with-bbq-dinner-premium-sic-13).included[12]` | 80 | Belly dancing show.(Belly dance will not be available during the month | Belly dancing show.(Belly dance will not be available during the month of Ramadan.) |
| `Activity[15].ticketTypes[0]` | 50 | Jet Ski 20 Minutes, Morning Ride at Abu Dhabi | Jet Ski 20 Minutes, Morning Ride at Abu Dhabi Corniche & Lulu Island |
| `Activity(desert-safari-with-dinner-in-ras-al-khaimah).included[10]` | 80 | Live entertainment, including Tanura dance, belly dance and fire show (subject | Live entertainment, including Tanura dance, belly dance and fire show (subject to availability) |
| `Activity(hot-air-balloon-ras-al-khaimah).included[0]` | 80 | Free transportation within the UAE (excluding Abu Dhabi & Al Ain) – Pickup | Free transportation within the UAE (excluding Abu Dhabi & Al Ain) – Pickup arranged after booking |
| `Activity(hot-air-balloon-ras-al-khaimah).included[2]` | 80 | Safety briefing by your pilot prior to launch (with great photo opportunities | Safety briefing by your pilot prior to launch (with great photo opportunities at the inflation) |
| `Activity(g-force-aerobatic-flight).included[2]` | 80 | Enjoy an exhilarating Aerobatic routine with our highly experienced pilots | Enjoy an exhilarating Aerobatic routine with our highly experienced pilots; featuring |
| `Activity(g-force-aerobatic-flight).included[3]` | 80 | staggering roll and climb rates at speeds up to 400KPH and real face-pulling | staggering roll and climb rates at speeds up to 400KPH and real face-pulling G-Forces |
| `Destination(georgia-easy-visa-destinations).shortDescription` | 90 | Georgia (Tbilisi & Gudauri) – 5 Days Starting From: AED 980 per person Discover the best | Georgia (Tbilisi & Gudauri) – 5 Days Starting From: AED 980 per person Discover the best of Georgia in 5 days—from the charming streets of Old Tbilisi to the snow-capped peaks of Gudauri. Enjoy rich culture, dramatic Caucasus scenery, and great value. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Keep |
| `Destination(azerbaijan-easy-visa-destinations).shortDescription` | 90 | Experience the captivating contrast of old and new in Baku over four unforgettable days. | Experience the captivating contrast of old and new in Baku over four unforgettable days. From the UNESCO-listed charm of the Old City to the iconic Flame Towers and scenic Caspian Sea promenade, enjoy a seamless cultural getaway. |
| `Destination(armenia-easy-visa-destinations).shortDescription` | 90 | Discover the timeless charm of Yerevan over four unforgettable days. | Discover the timeless charm of Yerevan over four unforgettable days. From the iconic pink tuff architecture of Republic Square and the Cascade Complex to sweeping views of Mount Ararat, enjoy a seamless blend of ancient heritage and vibrant café culture. |
| `Destination(kazakhstan-easy-visa-destinations).shortDescription` | 90 | Experience the alpine beauty and vibrant cosmopolitan charm of Almaty over five | Experience the alpine beauty and vibrant cosmopolitan charm of Almaty over five unforgettable days.From the snow-dusted peaks of Shymbulak and the dramatic vistas of Charyn Canyon to lively green parks and rich Central Asian heritage, enjoy a seamless mountain-and-city escape. |
| `Destination(sri-lanka-easy-visa-destinations).shortDescription` | 90 | Experience the captivating contrast of misty cultural highlands and sun-drenched coastal | Experience the captivating contrast of misty cultural highlands and sun-drenched coastal relaxation over five unforgettable nights in Sri Lanka. From the sacred heritage and lush tea hills of Kandy to the golden beaches and tranquil river lagoons of Bentota, enjoy a seamless and enriching island getaway. |
| `Destination(thailand-easy-visa-destinations).shortDescription` | 90 | Experience the vibrant energy and coastal charm of Thailand over five unforgettable days. | Experience the vibrant energy and coastal charm of Thailand over five unforgettable days. From the golden temples, bustling markets, and world-class shopping of Bangkok to the sun-drenched beaches and island adventures of Pattaya, enjoy a seamless and exciting tropical getaway. |
| `Destination(azerbaijan-budget-packages).shortDescription` | 90 | Experience the captivating contrast of old and new in Baku over four unforgettable days. | Experience the captivating contrast of old and new in Baku over four unforgettable days. From the UNESCO-listed charm of the Old City to the iconic Flame Towers and scenic Caspian Sea promenade, enjoy a seamless cultural getaway. |
| `Destination(sri-lanka-budget-packages).shortDescription` | 90 | Immerse yourself in the tropical charm and rich heritage of Sri Lanka over four | Immerse yourself in the tropical charm and rich heritage of Sri Lanka over four unforgettable days.From the sacred temples and misty tea hills of Kandy to the vibrant coastal capital of Colombo, enjoy a seamless and enriching island escape. |
| `Destination(georgia-budget-packages).shortDescription` | 90 | Georgia (Tbilisi & Gudauri) – 5 Days Starting From: AED 980 per person Discover the best | Georgia (Tbilisi & Gudauri) – 5 Days Starting From: AED 980 per person Discover the best of Georgia in 5 days—from the charming streets of Old Tbilisi to the snow-capped peaks of Gudauri. Enjoy rich culture, dramatic Caucasus scenery, and great value. Display inclusions as icons: hotel accommodation, breakfast, transfers, sightseeing, travel insurance. Image: Photo credit Image by Ekaterina from Pixabay tbilisi-murrrphoto-buildings-5969549.jpg |
| `Destination(thailand-budget-packages).shortDescription` | 90 | Experience the vibrant energy and coastal charm of Thailand over five unforgettable days. | Experience the vibrant energy and coastal charm of Thailand over five unforgettable days. From the golden temples, bustling markets, and world-class shopping of Bangkok to the sun-drenched beaches and island adventures of Pattaya, enjoy a seamless and exciting tropical getaway. |
| `Destination(egypt-budget-packages).shortDescription` | 90 | Step into thousands of years of timeless history over four unforgettable days in Cairo | Step into thousands of years of timeless history over four unforgettable days in Cairo and Giza. From standing in awe before the Great Pyramids and the Sphinx to exploring the vibrant alleys of Khan El Khalili Bazaar and the banks of the Nile, enjoy a seamless cultural escape. |
| `Destination(malaysia-budget-packages).shortDescription` | 90 | Experience the vibrant skyline and cool mountain escapes of Malaysia over five | Experience the vibrant skyline and cool mountain escapes of Malaysia over five unforgettable days.From the iconic Petronas Twin Towers, cultural landmarks, and bustling street markets of Kuala Lumpur to the misty highland resorts and entertainment of Genting Highlands, enjoy a seamless and memorable getaway. |
| `Destination(vietnam-budget-packages).shortDescription` | 90 | Experience the dynamic energy and riverfront charm of Southern Vietnam over five | Experience the dynamic energy and riverfront charm of Southern Vietnam over five unforgettable days. From the historic landmarks, bustling markets, and vibrant street cafés of Ho Chi Minh City to the lush waterways, floating markets, and tropical fruit orchards of the Mekong Delta, enjoy a seamless and enriching getaway. |
| `Destination(armenia-budget-packages).shortDescription` | 90 | Discover the timeless charm of Yerevan over four unforgettable days. | Discover the timeless charm of Yerevan over four unforgettable days. From the iconic pink tuff architecture of Republic Square and the Cascade Complex to sweeping views of Mount Ararat, enjoy a seamless blend of ancient heritage and vibrant café culture. |
| `Destination(kazakhstan-budget-packages).shortDescription` | 90 | Experience the alpine beauty and vibrant cosmopolitan charm of Almaty over five | Experience the alpine beauty and vibrant cosmopolitan charm of Almaty over five unforgettable days.From the snow-dusted peaks of Shymbulak and the dramatic vistas of Charyn Canyon to lively green parks and rich Central Asian heritage, enjoy a seamless mountain-and-city escape. |
| `Destination(sri-lanka-midrange-packages).shortDescription` | 90 | Experience the captivating contrast of misty cultural highlands and sun-drenched coastal | Experience the captivating contrast of misty cultural highlands and sun-drenched coastal relaxation over six unforgettable days in Sri Lanka. From the sacred temples and lush tea hills of Kandy to the golden beaches and tranquil river lagoons of Bentota, enjoy a seamless and enriching island getaway. |
| `Destination(thailand-midrange-packages).shortDescription` | 90 | Experience the tropical paradise of Southern Thailand over five unforgettable days. | Experience the tropical paradise of Southern Thailand over five unforgettable days. From the golden beaches, lively island atmosphere, and sunset viewpoints of Phuket to the dramatic limestone cliffs, turquoise lagoons,and tranquil shores of Krabi, enjoy a seamless and rejuvenating coastal getaway. |
| `Destination(singapore-midrange-packages).shortDescription` | 90 | Experience the futuristic skyline, vibrant cultural quarters, and world-class attractions | Experience the futuristic skyline, vibrant cultural quarters, and world-class attractions of Singapore over four unforgettable days. From iconic city landmarks and a thrilling after-dark wildlife adventure at the Night Safari to a scenic cable car ride and coastal fun on Sentosa Island, enjoy a seamless and action-packed getaway. |
| `Destination(malaysia-midrange-packages).shortDescription` | 90 | Experience the vibrant energy and cultural richness of Malaysia over six unforgettable | Experience the vibrant energy and cultural richness of Malaysia over six unforgettable days. From the iconic skyline and bustling markets of Kuala Lumpur to the heritage streets, coastal charm, and world-renowned culinary scene of Penang, enjoy a seamless and enriching getaway. |
| `Destination(indonesia-midrange-packages).shortDescription` | 90 | Experience the enchanting beauty and serene island charm of Bali over five unforgettable | Experience the enchanting beauty and serene island charm of Bali over five unforgettable days. From the lush terraced rice fields, sacred temples, and artistic heart of Ubud to the sun-drenched beaches, dramatic cliffside sunsets, and vibrant coastal atmosphere of South Bali, enjoy a seamless and rejuvenating tropical escape. |
| `Destination(vietnam-midrange-packages).shortDescription` | 90 | Experience the timeless heritage and breathtaking natural wonders of Northern Vietnam | Experience the timeless heritage and breathtaking natural wonders of Northern Vietnam over six unforgettable days. From the French-colonial charm, ancient temples, and bustling Old Quarter of Hanoi to a scenic cruise through the towering limestone karsts and emerald waters of Ha Long Bay, enjoy a seamless and enriching getaway. |
| `Destination(turkey-midrange-packages).shortDescription` | 90 | Experience the timeless splendor and surreal landscapes of Türkiye over six unforgettable | Experience the timeless splendor and surreal landscapes of Türkiye over six unforgettable days. From the historic domes, grand bazaars, and Bosphorus views of Istanbul to the fairy chimneys, ancient cave dwellings, and sunrise hot-air balloons of Cappadocia, enjoy a seamless and enriching getaway. |
| `Destination(eastern-europe-midrange-packages).shortDescription` | 90 | Experience the fairytale charm and imperial grandeur of Central Europe over seven | Experience the fairytale charm and imperial grandeur of Central Europe over seven unforgettable days. From the cobblestone lanes of Prague’s Old Town and the historic Charles Bridge to the majestic Danube riverfront,thermal baths, and grand architecture of Budapest, enjoy a seamless and enriching getaway. |
| `Destination(jordan-midrange-packages).shortDescription` | 90 | Experience the timeless wonders and natural marvels of Jordan over five unforgettable | Experience the timeless wonders and natural marvels of Jordan over five unforgettable days. From the ancient citadel and vibrant streets of Amman to the rose-red rock-cut city of Petra and the therapeutic, mineral-rich waters of the Dead Sea, enjoy a seamless and enriching Middle Eastern escape. |
| `Destination(morocco-midrange-packages).shortDescription` | 90 | Experience the vibrant colors, royal heritage, and Atlantic charm of Morocco over seven | Experience the vibrant colors, royal heritage, and Atlantic charm of Morocco over seven unforgettable days. From the majestic Hassan II Mosque and coastal boulevards of Casablanca to the bustling souks,historic palaces, and sunset atmosphere of Marrakech’s Jemaa el-Fnaa, enjoy a seamless and captivating cultural escape. |
| `Destination(south-korea-midrange-packages).shortDescription` | 90 | Experience the dynamic blend of royal heritage, futuristic cityscapes, and scenic island | Experience the dynamic blend of royal heritage, futuristic cityscapes, and scenic island charm in South Korea over six unforgettable days. From the grand palaces, traditional hanok villages, and bustling shopping districts of Seoul to the picturesque tree-lined avenues of Nami Island, enjoy a seamless and enriching getaway. |
| `Destination(maldives-premium-packages).shortDescription` | 90 | Indulge in the ultimate private island luxury and crystal-clear turquoise lagoons | Indulge in the ultimate private island luxury and crystal-clear turquoise lagoons of the Maldives. From secluded overwater sanctuaries, powder-white beaches, and vibrant coral reefs to bespoke beachfront dining and serene Indian Ocean sunsets, enjoy an effortless, first-class tropical retreat. |
| `Destination(seychelles-premium-packages).shortDescription` | 90 | Discover secluded tropical prestige and untouched natural splendor | Discover secluded tropical prestige and untouched natural splendor across the Seychelles.From private hillside villas overlooking the granite peaks and turquoise bays of Mahé to powder-white beaches, lush palm sanctuaries, and crystalline waters in Praslin, enjoy a bespoke, first-class Indian Ocean retreat. |
| `Destination(mauritius-premium-packages).shortDescription` | 90 | Explore refined coastal elegance and dramatic volcanic beauty across Mauritius. | Explore refined coastal elegance and dramatic volcanic beauty across Mauritius. From five-star beachfront sanctuaries, championship golf greens, and serene turquoise lagoons to private catamaran cruises and lush emerald mountain peaks, enjoy a bespoke, first-class Indian Ocean escape. |
| `Destination(switzerland-premium-packages).shortDescription` | 90 | Immerse yourself in the timeless prestige and breathtaking Alpine majesty of Switzerland. | Immerse yourself in the timeless prestige and breathtaking Alpine majesty of Switzerland. From five-star lakeside sophistication, private luxury boutiques, and historic elegance in Zurich to panoramic mountain vistas,serene private lake cruises, and bespoke hospitality in Lucerne, enjoy a curated, first-class European escape. |
| `Destination(france-premium-packages).shortDescription` | 90 | Immerse yourself in timeless elegance, world-renowned art, and Mediterranean glamour | Immerse yourself in timeless elegance, world-renowned art, and Mediterranean glamour across France. From iconic landmarks, haute couture avenues, and private Seine river cruises in Paris to sun-drenched coastal promenades and five-star seaside sophistication along the French Riviera, enjoy a curated, first-class European retreat. |
| `Destination(italy-premium-packages).shortDescription` | 90 | Discover timeless artistry, Renaissance splendor, and romantic coastal charm | Discover timeless artistry, Renaissance splendor, and romantic coastal charm across Italy. From private historical tours and haute couture avenues in Rome to Tuscan countryside elegance in Florence and private gondola glides along the Grand Canal in Venice, enjoy a bespoke, first-class European retreat. |
| `Destination(greece-premium-packages).shortDescription` | 90 | Experience timeless classical heritage and iconic Aegean elegance across Greece. | Experience timeless classical heritage and iconic Aegean elegance across Greece. From private archaeological tours, boutique rooftop dining, and historic charm in Athens to cliffside infinity suites, private sunset catamaran cruises, and caldera views in Santorini, enjoy a bespoke, first-class European escape. |
| `Destination(spain-premium-packages).shortDescription` | 90 | Savor royal heritage, architectural brilliance, and Mediterranean sophistication | Savor royal heritage, architectural brilliance, and Mediterranean sophistication across Spain. From grand boulevards, private art gallery tours, and refined dining in Madrid to modernist masterpieces, coastal elegance, and exclusive yacht charters in Barcelona, enjoy a bespoke, first-class European retreat. |
| `Destination(united-kingdom-premium-packages).shortDescription` | 90 | Embrace royal heritage, timeless prestige, and aristocratic elegance across the United | Embrace royal heritage, timeless prestige, and aristocratic elegance across the United Kingdom. From private heritage tours, Mayfair boutiques, and exclusive Thames river cruises in London to historic castles, cobblestone streets, and bespoke Scottish hospitality in Edinburgh, enjoy a curated, first-class European escape. |
| `Destination(norway-premium-packages).shortDescription` | 90 | Unveil dramatic coastal grandeur, serene Nordic elegance, and pristine natural beauty | Unveil dramatic coastal grandeur, serene Nordic elegance, and pristine natural beauty across Norway.From contemporary waterfront architecture, private gallery tours, and refined dining in Oslo to panoramic first-class rail journeys and private fjord cruises surrounded by towering cliffs and waterfalls, enjoy a bespoke, first-class Scandinavian escape. |
| `Destination(finland-premium-packages).shortDescription` | 90 | Step into serene Nordic design, snow-covered wilderness, and celestial Arctic wonder | Step into serene Nordic design, snow-covered wilderness, and celestial Arctic wonder across Finland.From waterfront elegance, private architectural tours, and Michelin-starred dining in Helsinki to heated glass-igloo sanctuaries, private husky safaris, and Northern Lights viewing in Lapland, enjoy a bespoke, first-class Scandinavian escape. |
| `Destination(iceland-premium-packages).shortDescription` | 90 | Journey through dramatic volcanic landscapes, geothermal serenity, and untamed Arctic | Journey through dramatic volcanic landscapes, geothermal serenity, and untamed Arctic beauty across Iceland. From sleek boutique hospitality and refined Nordic gastronomy in Reykjavik to private super-jeep glacier expeditions, exclusive Blue Lagoon retreats, and Northern Lights viewing across the Golden Circle, enjoy a bespoke,first-class escape. |
| `Destination(india-premium-packages).shortDescription` | 90 | Delve into royal heritage, architectural grandeur, and timeless palatial splendor | Delve into royal heritage, architectural grandeur, and timeless palatial splendor across India. From private monument tours and heritage dining in New Delhi to sunrise views of the Taj Mahal in Agra and five-star former royal palace stays in Jaipur, enjoy a bespoke, first-class escape. |
| `Destination(japan-premium-packages).shortDescription` | 90 | Bask in refined aesthetics, centuries-old tradition, and serene natural beauty | Bask in refined aesthetics, centuries-old tradition, and serene natural beauty across Japan. From Michelin-starred gastronomy and Ginza boutiques in Tokyo to private open-air hot spring ryokans overlooking Mount Fuji in Hakone and tranquil tea ceremonies in Kyoto, enjoy a bespoke, first-class East Asian escape. |
| `Destination(indonesia-premium-packages).shortDescription` | 90 | Escape tropical serenity, lush jungle artistry, and coastal prestige across Indonesia. | Escape tropical serenity, lush jungle artistry, and coastal prestige across Indonesia. From secluded infinity-pool villas overlooking emerald rice terraces in Ubud to cliffside oceanfront sanctuaries, holistic wellness rituals,and private yacht charters in Bali, enjoy a tailored, first-class Southeast Asian escape. |
| `Destination(south-africa-premium-packages).shortDescription` | 90 | Delight in coastal elegance, dramatic mountain grandeur, and untamed wildlife prestige | Delight in coastal elegance, dramatic mountain grandeur, and untamed wildlife prestige across South Africa. From secluded waterfront suites overlooking Table Mountain and private Cape Winelands estates to ultra-luxury bush lodges, sunset fine dining, and private Big Five game drives in Greater Kruger, enjoy a tailored, first-class African escape. |
| `Destination(kenya-premium-packages).shortDescription` | 90 | Delight in sweeping savannah grandeur, timeless wildlife heritage, and understated bush | Delight in sweeping savannah grandeur, timeless wildlife heritage, and understated bush elegance across Kenya. From boutique manor stays and private wildlife conservation encounters in Nairobi to ultra-luxury tented camps, champagne bush breakfasts, and private Big Five game drives across the Masai Mara, enjoy a tailored, first-class East African escape. |
| `Destination(tanzania-premium-packages).shortDescription` | 90 | Elevate your East African holiday with a seamless blend of iconic wildlife safaris | Elevate your East African holiday with a seamless blend of iconic wildlife safaris and private Indian Ocean luxury across Tanzania. Pair rim-top suites overlooking the Ngorongoro Crater and exclusive tented camps in the Serengeti with beachfront pool villas in Zanzibar, supported by private bush flights, dedicated 4x4 game drives, and personalized concierge care from the UAE. |
| `Destination(arabian-gulf-cruises).shortDescription` | 90 | Arabian Gulf - 7 nights Starting from AED 2,399 Sailing dates: (November 2027 - April | Arabian Gulf - 7 nights Starting from AED 2,399 Sailing dates: (November 2027 - April 2028) Key ports of call: Dubai, Abu Dhabi, Sir Bani Yas Island, Doha, Bahrain & Muscat Image: Generated thru Gemini AI Gemini_Generated_MSC Arabian Cruise Image.jpg |
| `Destination(western-mediterranean-cruises).shortDescription` | 90 | Western Mediterranean - 7 nights Starting from AED 3,850 Sailing dates: (April 2027 | Western Mediterranean - 7 nights Starting from AED 3,850 Sailing dates: (April 2027 - October 2027) Key ports of call: Rome, Barcelona, Marseille, Genoa & Palma de Mallorca Image: Generated thru Gemini AI Gemini_Generated_Western Mediterannean_Image.jpg |
| `Destination(eastern-mediterranean-and-greek-isles-cruises).shortDescription` | 90 | Eastern Mediterranean & Greek Isles - 7 nights Starting from AED 4,150 Sailing dates | Eastern Mediterranean & Greek Isles - 7 nights Starting from AED 4,150 Sailing dates: (May 2027 - October 2027) Key ports of call: Athens, Santorini, Mykonos, Kusadasi & Dubrovnik Image: Generated thru Gemini AI Gemini_Generated_Eastern Mediterannean_Image.jpg |
| `Destination(norwegian-fjords-cruises).shortDescription` | 90 | Eastern Norwegian Fjords - 7 nights Starting from AED 4,850 Sailing dates: (May 2027 | Eastern Norwegian Fjords - 7 nights Starting from AED 4,850 Sailing dates: (May 2027 - September 2027) Key ports of call: Oslo, Flåm, Geiranger, Bergen & Stavanger Image: Generated thru Gemini AI Gemini_Generated_Eastern Norwegian Fjords_Image.jpg |
| `Destination(southeast-asia-cruises).shortDescription` | 90 | Southeast Asia (Singapore Roundtrip) - 4 to 5 nights Starting from AED 2,750 Sailing | Southeast Asia (Singapore Roundtrip) - 4 to 5 nights Starting from AED 2,750 Sailing dates: Year-round Key ports of call: Singapore, Penang, Kuala Lumpur & Phuket Image: Generated thru Gemini AI Gemini_Generated_South East Asia Cruise_Image.jpg |
| `Destination(japan-and-east-asia-cruises).shortDescription` | 90 | Japan & East Asia - 7 to 9 nights Starting from AED 5,400 Sailing dates: (March 2027 | Japan & East Asia - 7 to 9 nights Starting from AED 5,400 Sailing dates: (March 2027 - November 2027) Key ports of call: Tokyo (Yokohama), Kyoto (Osaka), Hiroshima & Jeju Island Image: Generated thru Gemini AI Gemini_Generated_Japan and East Asia Cruise_Image.jpg |
| `Destination(alaska-and-pacific-northwest-cruises).shortDescription` | 90 | Alaska & Pacific Northwest - 7 nights Starting from AED 5,200 Sailing dates: (May 2027 | Alaska & Pacific Northwest - 7 nights Starting from AED 5,200 Sailing dates: (May 2027 - September 2027) Key ports of call: Vancouver, Seattle, Juneau, Skagway & Ketchikan Image: Generated thru Gemini AI Gemini_Generated_Alaska and Pacific Northwest Cruise_Image.jpg |
| `Destination(caribbean-and-bahamas-cruises).shortDescription` | 90 | Caribbean & Bahamas - 7 nights Starting from AED 3,450 Sailing dates: Year-round Key | Caribbean & Bahamas - 7 nights Starting from AED 3,450 Sailing dates: Year-round Key ports of call: Miami, Nassau, Cozumel & Private Cruise Line Islands Image: Generated thru Gemini AI Gemini_Generated_Caribbean and Bahamas Cruise_Image.jpg |
| `Destination(european-river-cruises-cruises).shortDescription` | 90 | European River Cruises (Danube & Rhine) - 7 nights Starting from AED 8,900 Sailing dates | European River Cruises (Danube & Rhine) - 7 nights Starting from AED 8,900 Sailing dates: (April 2027 - December 2027) Key ports of call: Vienna, Budapest, Passau, Amsterdam & Basel Image: Generated thru Gemini AI Gemini_Generated_European River Cruise_Image.jpg |
| `B2B(transportation-services).intro` | 90 | Private chauffeur transfers, airport meet-and-greet, and group coaches | Private chauffeur transfers, airport meet-and-greet, and group coaches across the UAE—delivered with our sister company, AB Transport. |
| `B2B(transportation-services).whatWeHandle[0]` | 80 | Airport Transfers & Meet-and-Greet: Seamless terminal pickups and drop-offs | Airport Transfers & Meet-and-Greet: Seamless terminal pickups and drop-offs with real-time flight tracking. |
| `B2B(transportation-services).whatWeHandle[1]` | 80 | Bespoke Transport Solutions: Custom routing, multi-stop schedules, and tailored | Bespoke Transport Solutions: Custom routing, multi-stop schedules, and tailored fleet planning. |
| `B2B(transportation-services).whatWeHandle[4]` | 80 | Group Coaches & Event Shuttles: Modern buses and dedicated logistics | Group Coaches & Event Shuttles: Modern buses and dedicated logistics for delegations. |
| `B2B(mice).intro` | 90 | Bespoke meetings, incentive programs, conferences, and exhibitions across the UAE | Bespoke meetings, incentive programs, conferences, and exhibitions across the UAE and international destinations. |
| `B2B(corporate-travel).intro` | 90 | Seamless business travel across the UAE and international destinations, managed end | Seamless business travel across the UAE and international destinations, managed end to end with dedicated support. |

## Verification
- `pnpm import:client-content`: passed (204 changes, 101 overflows)
- `pnpm lint`, `pnpm typecheck`, `pnpm build`: verified after all review fixes
- **Automated E2E tests:** Not run or modified in Phase 12F per the 30 Nov 2026 rule.
