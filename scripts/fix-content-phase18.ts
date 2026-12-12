import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { lexicalToPlainText } from '../src/content/cmsMappers'
import { paragraphsToLexical } from '../src/seed/richText'

const LIVE_API_DEFAULT = 'https://ab-tours-uae-website.vercel.app'
type LexicalArg = Parameters<typeof lexicalToPlainText>[0]
const HOLIDAY_ASSETS_DIR = path.resolve(process.cwd(), 'scripts', 'assets', 'holidays')
const ADRENALINE_ASSETS_DIR = path.resolve(process.cwd(), 'scripts', 'assets', 'adrenaline')
const EXPERIENCE_ASSETS_DIR = path.resolve(process.cwd(), 'scripts', 'assets', 'experiences')

// B5: replacement photos Mark sent on 12 Dec (tickets use `image`, activities use `cardImage`)
const EXPERIENCE_IMAGES: Array<{
  collection: 'tickets' | 'activities'
  slug: string
  field: 'image' | 'cardImage'
  file: string
  alt: string
}> = [
  { collection: 'tickets', slug: 'dubai-miracle-garden', field: 'image', file: 'Dubai Miracle Garden_Generated_Image_gconnlgconnlgcon.jpg', alt: 'Dubai Miracle Garden' },
  { collection: 'tickets', slug: 'dubai-frame', field: 'image', file: 'Dubai Frame_Generated_Image_m5r1dym5r1dym5r1.jpg', alt: 'Dubai Frame' },
  { collection: 'tickets', slug: 'dubai-aquarium-underwater-zoo-and-penguin-cove', field: 'image', file: 'Dubai Aquarium_Generated_Image_wrckxbwrckxbwrck.jpg', alt: 'Dubai Aquarium and Underwater Zoo' },
  { collection: 'activities', slug: 'dubai-half-day-city-tour', field: 'cardImage', file: 'Dubai Half-Day City Tour_Generated_Image_90is3f90is3f90is.jpg', alt: 'Dubai Half-Day City Tour' },
  { collection: 'activities', slug: 'jet-ski-abu-dhabi-corniche-30-min', field: 'cardImage', file: 'Jet Ski Abu Dhabi Corniche_Generated_Image_dr3j68dr3j68dr3j.jpg', alt: 'Jet Ski on the Abu Dhabi Corniche' },
]

const EMIRATE_FAQ3_ANSWERS: Record<string, string> = {
  dubai:
    'Yes—our UAE team handles every ground detail, from 24/7 private airport pickups and chauffeur-driven vehicles via AB Transport to licensed local guides tailored to your language and interests.',
  'abu-dhabi':
    'Yes—our UAE team arranges private door-to-door transfers from Dubai or Abu Dhabi Airport via AB Transport, paired with licensed local guides tailored to your language and interests.',
  sharjah:
    'Yes—our UAE team arranges private door-to-door transfers from Dubai or Sharjah Airport via AB Transport, paired with licensed local guides tailored to your language and cultural interests.',
  'ras-al-khaimah':
    'Yes—our UAE team arranges private door-to-door transfers from Dubai or Ras Al Khaimah Airport via AB Transport, paired with licensed local guides and mountain adventure bookings tailored to your pace.',
  fujairah:
    'Yes—our UAE team arranges private door-to-door transfers from Dubai via AB Transport, paired with licensed local guides, snorkeling charters, and custom east coast itineraries tailored to your pace.',
  'umm-al-quwain':
    'Yes—our UAE team arranges private door-to-door transfers from Dubai via AB Transport, paired with licensed local guides, guided mangrove kayaking sessions, and custom northern emirates itineraries tailored to your schedule.',
  ajman:
    'Yes—our UAE team arranges private door-to-door transfers from Dubai via AB Transport, paired with licensed local guides, guided mangrove kayaking sessions, and custom northern emirates itineraries tailored to your schedule.',
}

const EMIRATE_ENQUIRY_INTRO =
  'Tell us your dates and travel style – our local UAE team will craft a custom itinerary around you.'

const FUJAIRAH_STORY =
  'On the Gulf of Oman side, Fujairah brings mountains, old forts and clear water for diving and snorkelling.'

const PACKAGE_FAQS: Record<string, Array<{ question: string; answer: string }>> = {
  'dubai-shopping-escape': [
    {
      question: 'Can I change the dates or hotels?',
      answer:
        'Yes. All AB Tours packages are fully flexible—you can customize your travel dates, extend your stay, or upgrade and swap hotels across our partner properties in Dubai to match your budget and preferred location.',
    },
    {
      question: 'Is it private or shared?',
      answer:
        'This itinerary includes private airport transfers and personalized retail arrangements for your group, while select attraction entries (such as Ski Dubai and Global Village) are shared public venues. Private chauffeur standby and exclusive guided tours can also be added upon request.',
    },
    {
      question: 'Do you help with the UAE visa?',
      answer:
        'Yes. Our Dubai team provides full UAE tourist visa processing and assistance—just share your passport copy and travel dates, and we will handle the application and requirements smoothly ahead of your trip.',
    },
  ],
  'dubai-shopping-heritage-experience': [
    {
      question: 'Can I change the dates or hotels?',
      answer:
        'Yes. All AB Tours packages are fully customizable—you can adjust your travel dates, extend your stay, or upgrade and switch hotels across our partner properties in Dubai to match your budget and preferred location.',
    },
    {
      question: 'Is it private or shared?',
      answer:
        'This package combines private airport transfers, a private city tour, and personalized shopping arrangements with shared public venues and group experiences (such as Ski Dubai, the dhow cruise dinner, desert safari, and Global Village).Private vehicles and exclusive guides for all activities can be arranged upon request.',
    },
    {
      question: 'Do you help with the UAE visa?',
      answer:
        'Yes. Our Dubai team provides full UAE tourist visa processing and assistance—just share your passport copy and travel dates, and we will handle the application and requirements smoothly ahead of your trip.',
    },
  ],
  'family-fun-in-the-emirate': [
    {
      question: 'Can I change the dates or hotels?',
      answer:
        'Yes. All AB Tours family packages are flexible—you can adjust your travel dates, extend your stay, or upgrade to family suites and connecting rooms across our partner hotels in Dubai to suit your schedule and budget.',
    },
    {
      question: 'Is it private or shared?',
      answer:
        'All airport transfers and your full-day Abu Dhabi excursion are private for your family, while theme parks, gardens, and attractions (Motiongate, LEGOLAND, Miracle Garden, Louvre Abu Dhabi, and Emirates Park Zoo) are shared public venues. Private round-trip transfers for all Dubai attractions can also be added upon request.',
    },
    {
      question: 'Do you help with the UAE visa?',
      answer:
        'Yes. Our Dubai team provides full UAE tourist visa processing and assistance—just share your passport copy and travel dates, and we will handle the application and requirements smoothly ahead of your trip.',
    },
  ],
  'heritage-trails-of-the-emirates': [
    {
      question: 'Can I change the dates or hotels?',
      answer:
        'Yes. All AB Tours packages are fully customizable—you can adjust your travel dates, extend your stay, or upgrade and switch hotels across our partner properties in Dubai to match your budget and preferred location.',
    },
    {
      question: 'Is it private or shared?',
      answer:
        'All airport transfers and your cultural excursions across Dubai, Sharjah, and Al Ain are private for your group, while museums, heritage districts, and the evening desert safari camp are shared public or group experiences. Exclusive private desert safari vehicles and dedicated licensed guides can also be arranged upon request.',
    },
    {
      question: 'Do you help with the UAE visa?',
      answer:
        'Yes. Our Dubai team provides full UAE tourist visa processing and assistance—just share your passport copy and travel dates, and we will handle the application and requirements smoothly ahead of your trip.',
    },
  ],
  'adrenaline-emirates': [
    {
      question: 'Can I change the dates or hotels?',
      answer:
        'Yes. All AB Tours packages are flexible—you can adjust your travel dates, extend your stay, or upgrade and swap hotels across our partner properties in Dubai and Abu Dhabi to match your schedule and budget.',
    },
    {
      question: 'Is it private or shared?',
      answer:
        'Airport transfers, inter-emirate transfers between Dubai and Abu Dhabi, and outdoor excursions (such as Eastern Mangroves kayaking or Corniche cycling) are arranged privately for your group, while public attractions and camps—including the desert camp, Aventura Parks, and SeaWorld Abu Dhabi—are shared venues. Private desert safari vehicles, dedicated guides, and private transfers for optional activities (such as Sky Views Observatory, iFLY Dubai, or Jet Ski tours) can also be arranged on request.',
    },
    {
      question: 'Do you help with the UAE visa?',
      answer:
        'Yes. Our Dubai team provides full UAE tourist visa processing and assistance—just share your passport copy and travel dates, and we will handle the application and requirements smoothly ahead of your trip.',
    },
  ],
  'adrenaline-northern-emirates': [
    {
      question: 'Can I change the dates or hotels?',
      answer:
        'Yes. All AB Tours packages are flexible—you can adjust your travel dates, extend your stay, or upgrade and swap hotels across our partner beachfront resorts and city properties in Ras Al Khaimah, Fujairah, and Sharjah to match your schedule and budget.',
    },
    {
      question: 'Is it private or shared?',
      answer:
        'Airport transfers, inter-emirate transfers across Ras Al Khaimah, Fujairah, and Sharjah, and scheduled sightseeing visits (such as Fujairah Fort, Wasit Wetland Centre, and Mleiha Archaeological Site) are arranged privately for your group. The Day 2 Desert Safari in Ras Al Khaimah is on a shared basis (as noted in the itinerary), and public attractions or optional water and adventure activities (such as Snoopy Island kayaking, dhow cruises, or Mleiha paragliding) are shared venues—with private desert safari vehicles and dedicated licensed guides available on request.',
    },
    {
      question: 'Do you help with the UAE visa?',
      answer:
        'Yes. Our Dubai team provides full UAE tourist visa processing and assistance—just share your passport copy and travel dates, and we will handle the application and requirements smoothly ahead of your trip.',
    },
  ],
}

const COMPANY_PROFILE_PARAGRAPHS = [
  'Operating under ABT Travel and Tourism LLC, AB.TOURS UAE is a fully licensed destination management company and tour operator led by seasoned travel-trade specialists. We manage bespoke UAE inbound itineraries, curated outbound holiday packages, contracted hotel programs, MICE events, corporate travel, and visa services for global trade partners and travelers.',
  'As the dedicated tourism division of AB Group, we work alongside our sister mobility company, AB Transport, and regional group offices in Saudi Arabia and Qatar. This integrated structure pairs local destination expertise with owned fleet logistics and global supplier partnerships for reliable, end-to-end travel management.',
]

export const HOLIDAY_DESTINATION_IMAGES: Record<string, string> = {
  // Cruises (9)
  'cruises-european-river-cruises-danube-rhine': 'Gemini_Generated_European River Cruise_Image.jpg',
  'cruises-caribbean-bahamas': 'Gemini_Generated_Caribbean and Bahamas Cruise_Image.jpg',
  'cruises-alaska-pacific-northwest': 'Gemini_Generated_Alaska and Pacific Northwest Cruise_Image.jpg',
  'cruises-japan-east-asia': 'Gemini_Generated_Japan and East Asia Cruise_Image.jpg',
  'cruises-southeast-asia-singapore-roundtrip': 'Gemini_Generated_South East Asia Cruise_Image.jpg',
  'cruises-eastern-norwegian-fjords': 'Gemini_Generated_Eastern Norwegian Fjords_Image.jpg',
  'cruises-eastern-mediterranean-greek-isles': 'Gemini_Generated_Eastern Mediterannean_Image.jpg',
  'cruises-western-mediterranean': 'Gemini_Generated_Western Mediterannean_Image.jpg',
  'cruises-arabian-gulf': 'Gemini_Generated_MSC Arabian Cruise Image.jpg',
  // Premium (18)
  'premium-packages-tanzania': 'tanzania-ngorongoro-7523944-tribe-6758620_1920.jpg',
  'premium-packages-kenya': 'kenya-peterjohnball0-rhino-6065480_1920.jpg',
  'premium-packages-south-africa': 'south africa-capetown-fietzfotos-road-5904909_1920.jpg',
  'premium-packages-indonesia': 'indonesia-thibaultjugain-real-estate-4955086_1920.jpg',
  'premium-packages-japan': 'Japan-nick115-heritage-5430081.jpg',
  'premium-packages-india': 'india-yosratawakol-cultural-tourism-5264542.jpg',
  'premium-packages-iceland': '12019-iceland-1768744.jpg',
  'premium-packages-finland': 'finland-pasja1000-sled-3953650.jpg',
  'premium-packages-norway': 'norway-nicos_fotowelt-landscape-9772229.jpg',
  'premium-packages-united-kingdom': 'uk-alfcermed-royal-guard-1815020.jpg',
  'premium-packages-spain': 'spain-granada-elg21-church-7410428.jpg',
  'premium-packages-greece': 'greece-michelle-maria-santorini-416136.jpg',
  'premium-packages-italy': 'zebby-italy-8266783.jpg',
  'premium-packages-france': 'france-thedigitalartist-eiffel-tower-3349075.jpg',
  'premium-packages-switzerland': 'switzerland-julius_silver-schilthorn-3033448.jpg',
  'premium-packages-mauritius': 'mauritius-wurliburli-waterfall-5056207.jpg',
  'premium-packages-seychelles': 'Seychelles-scapin-sea-1404191_1920.jpg',
  'premium-packages-maldives': 'Maldives-romaneau-beach-666122.jpg',
  // Comfort Holidays (11)
  'midrange-packages-south-korea-seoul-nami-island': 'seoul-huongnguyen123-korea-7366036.jpg',
  'midrange-packages-morocco-casablanca-marrakech': 'marrakech-misebastian-market-10326681.jpg',
  'midrange-packages-jordan-amman-petra-dead-sea': 'loggawiggler-ed-deir-3009.jpg',
  'midrange-packages-eastern-europe-prague-budapest': 'pexels-prague-1845560.jpg',
  'midrange-packages-t-rkiye-istanbul-cappadocia': 'cappadocia-mario555-uchisar-277031.jpg',
  'midrange-packages-vietnam-hanoi-ha-long-bay': 'thinhla-ha-long-4364342.jpg',
  'midrange-packages-bali-indonesia': 'bali-agungatmaja-temple-7195520.jpg',
  'midrange-packages-malaysia-kuala-lumpur-penang': 'penang-foursummers-khoo-kongsi-2676193.jpg',
  'midrange-packages-singapore-discovery': 'graham-h-singapore-2358810.jpg',
  'midrange-packages-thailand-phuket-krabi': 'phuket-qimono-beach-2084350.jpg',
  'midrange-packages-sri-lanka-kandy-bentota': 'dezalb-sri-lanka-897819.jpg',
  // Value Escapes (9)
  'budget-packages-almaty-kazakhstan': 'almaty-tom_aaa-kazakhstan-2726987_1920.jpg',
  'budget-packages-armenia-yerevan': 'yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg',
  'budget-packages-vietnam-ho-chi-minh-mekong-delta': 'ho chi minh-tuan86-ben-thanh-market-2203445.jpg',
  'budget-packages-malaysia-kuala-lumpur-genting-highlands': 'kuala lumpur-1965937-twin-towers-1379220.jpg',
  'budget-packages-egypt-cairo-giza': 'nadinedoerle-egypt-1179193.jpg',
  'budget-packages-thailand-bangkok-pattaya': 'bangkok-terimakasih0-fruits-1023722.jpg',
  'budget-packages-georgia-tbilisi-gudauri': 'tbilisi-murrrphoto-buildings-5969549.jpg',
  'budget-packages-sri-lanka-colombo-kandy': 'kandy-lin2015-tea-7331591.jpg',
  'budget-packages-azerbaijan-baku': 'Baku-ghazalehtaeb-baku-3513392_1920.jpg',
  // Easy Visa Destinations (6: 2 dedicated client files + 4 reusing budget photos)
  'easy-visa-destinations-thailand-bangkok-pattaya': 'analogicus-thailand-7997042_1920.jpg',
  'easy-visa-destinations-sri-lanka-kandy-bentota': 'kandy sri lanka-musthaqsms-temple-204803_pixabay.jpg',
  'easy-visa-destinations-almaty-kazakhstan': 'almaty-tom_aaa-kazakhstan-2726987_1920.jpg',
  'easy-visa-destinations-armenia-yerevan': 'yerevan-ivanovatsvetelina-armenia-5021630_1920.jpg',
  'easy-visa-destinations-azerbaijan-baku': 'Baku-ghazalehtaeb-baku-3513392_1920.jpg',
  'easy-visa-destinations-georgia-tbilisi-gudauri': 'tbilisi-murrrphoto-buildings-5969549.jpg',
}

async function fetchLiveCollection<T>(baseUrl: string, collection: string): Promise<T[]> {
  const sep = collection.includes('?') ? '&' : '?'
  const res = await fetch(`${baseUrl}/api/${collection}${sep}limit=200&depth=1`)
  if (!res.ok) {
    throw new Error(`Failed to fetch ${baseUrl}/api/${collection}: HTTP ${res.status}`)
  }
  const json = (await res.json()) as { docs?: T[] }
  return json.docs || []
}

async function ensureLocalImage(
  payload: Payload | null,
  dir: string,
  filename: string,
  alt: string,
  dryRun: boolean,
): Promise<number> {
  const absPath = path.join(dir, filename)
  if (!fs.existsSync(absPath)) {
    throw new Error(`[fix-content-phase18] Missing required asset: ${absPath}`)
  }
  if (dryRun || !payload) return 0

  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
    select: { filename: true },
    overrideAccess: true,
  })
  if (existing.docs[0]) {
    const doc = existing.docs[0]
    await payload.update({
      collection: 'media',
      id: doc.id,
      data: { alt },
      overrideAccess: true,
    })
    return doc.id
  }

  const buffer = fs.readFileSync(absPath)
  const created = await payload.create({
    collection: 'media',
    data: {
      alt: alt || 'AB Tours UAE',
      caption: 'Client content',
    },
    file: {
      data: buffer,
      mimetype: 'image/jpeg',
      name: filename,
      size: buffer.length,
    },
    overrideAccess: true,
  })
  return created.id
}

async function ensureFaqWithAnswer(
  payload: Payload | null,
  question: string,
  answer: string,
  group: 'UAE experiences' | 'International holidays' | 'B2B & corporate',
  sortOrder: number,
  dryRun: boolean,
): Promise<number> {
  if (dryRun || !payload) return 0
  const candidates = await payload.find({
    collection: 'faqs',
    where: { question: { equals: question } },
    limit: 20,
    depth: 0,
    overrideAccess: true,
  })
  for (const doc of candidates.docs) {
    if (lexicalToPlainText(doc.answer).trim() === answer.trim()) {
      return doc.id
    }
  }
  const created = await payload.create({
    collection: 'faqs',
    data: {
      question,
      answer: paragraphsToLexical([answer]),
      group,
      sortOrder,
      _status: 'published',
    },
    overrideAccess: true,
  })
  return created.id
}

async function run() {
  const args = process.argv.slice(2)
  const useLiveApi = args.includes('--live-api')
  const allowProduction = args.includes('--allow-production')
  const apply = args.includes('--apply') || allowProduction
  const dryRun = !apply || args.includes('--dry-run') || useLiveApi
  const liveBaseArg = args.find((a) => a.startsWith('--live-api='))
  const liveBaseUrl = liveBaseArg ? liveBaseArg.split('=')[1] : LIVE_API_DEFAULT

  const dbUri = process.env.DATABASE_URI || process.env.DATABASE_URL || ''
  const isProdDb =
    process.env.VERCEL_ENV === 'production' ||
    (process.env.NODE_ENV === 'production' && !dbUri.includes('localhost'))

  if (isProdDb && !allowProduction && !dryRun) {
    console.error(
      '[fix-content-phase18] Refusing to write to production without --allow-production.',
    )
    process.exit(1)
  }

  for (const file of Object.values(HOLIDAY_DESTINATION_IMAGES)) {
    const absPath = path.join(HOLIDAY_ASSETS_DIR, file)
    if (!fs.existsSync(absPath)) {
      throw new Error(`[fix-content-phase18] Missing holiday asset: ${absPath}`)
    }
  }
  for (const file of [
    'Gemini_Dubai Desert Safari1_Generated_Image.jpg',
    'Gemini_Dubai_Generated_Image.jpg',
  ]) {
    const absPath = path.join(ADRENALINE_ASSETS_DIR, file)
    if (!fs.existsSync(absPath)) {
      throw new Error(`[fix-content-phase18] Missing adrenaline asset: ${absPath}`)
    }
  }

  const payload = useLiveApi ? null : await getPayload({ config })

  // ---------------- B1. UAE Packages ----------------
  console.log('=== B1. UAE PACKAGES ===')
  const packageDocs = payload
    ? (await payload.find({ collection: 'packages', limit: 50, depth: 1, overrideAccess: true })).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        title: string
        style: string
        route?: Array<{ id?: number; name?: string; slug?: string }> | null
        extraStops?: Array<{
          id?: string | null
          name?: string | null
          emirate?: { id?: number; slug?: string } | number | null
        }> | null
        faqs?: Array<{ id?: number; question?: string; answer?: unknown }> | null
        itinerary?: Array<{
          id?: string | null
          place: string
          title: string
          text: string
          image?: { id?: number; filename?: string } | number | null
        }> | null
      }>(liveBaseUrl, 'packages')

  const emirateDocs = payload
    ? (await payload.find({ collection: 'emirates', limit: 20, depth: 1, overrideAccess: true })).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        name: string
        story?: unknown
        faqs?: Array<{ id?: number; question?: string; answer?: unknown }> | null
        sectionControls?: {
          enquiryBand?: { hidden?: boolean; heading?: string | null; intro?: string | null }
        }
      }>(liveBaseUrl, 'emirates')

  const abuDhabi = emirateDocs.find((e) => e.slug === 'abu-dhabi')

  for (const pkg of packageDocs) {
    if (pkg.slug === 'heritage-trails-of-the-emirates') {
      const existingStops = pkg.extraStops || []
      const hasAlAin = existingStops.some((s) => (s?.name || '').trim() === 'Al Ain')
      if (hasAlAin) {
        console.log('[B1] SKIP heritage-trails-of-the-emirates extraStops: already includes "Al Ain"')
      } else {
        console.log('[B1] heritage-trails-of-the-emirates extraStops: add "Al Ain" (emirate: abu-dhabi)')
        if (!dryRun && payload && abuDhabi) {
          const preservedStops = existingStops
            .filter((s): s is { id?: string | null; name: string; emirate?: { id?: number } | number | null } =>
              Boolean(s?.name),
            )
            .map((s) => ({
              id: s.id || undefined,
              name: s.name,
              emirate:
                s.emirate && typeof s.emirate === 'object' ? s.emirate.id : s.emirate || undefined,
            }))
          await payload.update({
            collection: 'packages',
            id: pkg.id,
            data: {
              extraStops: [...preservedStops, { name: 'Al Ain', emirate: abuDhabi.id }],
            },
            overrideAccess: true,
          })
        } else if (!abuDhabi) {
          console.log('[B1] NOTE: No "abu-dhabi" document found in emirates collection.')
        }
      }
    }

    if (pkg.slug === 'adrenaline-emirates' || pkg.slug === 'adrenaline-northern-emirates') {
      if (pkg.style === 'Adventure · Outdoor') {
        console.log(`[B1] SKIP ${pkg.slug} style: already "Adventure · Outdoor"`)
      } else {
        console.log(`[B1] ${pkg.slug} style: "${pkg.style}" -> "Adventure · Outdoor"`)
        if (!dryRun && payload) {
          await payload.update({
            collection: 'packages',
            id: pkg.id,
            data: { style: 'Adventure · Outdoor' },
            overrideAccess: true,
          })
        }
      }
    }

    const targetFaqs = PACKAGE_FAQS[pkg.slug]
    if (targetFaqs) {
      const curFaqs = (pkg.faqs || []).map((f) =>
        typeof f === 'object'
          ? {
              id: f.id,
              q: f.question || '',
              a: lexicalToPlainText(f.answer as LexicalArg),
            }
          : { id: undefined, q: '', a: '' },
      )
      const needsFaqFix =
        curFaqs.length !== targetFaqs.length ||
        targetFaqs.some((tf, idx) => (curFaqs[idx]?.a || '').trim() !== tf.answer.trim())

      if (needsFaqFix) {
        console.log(
          `[B1] ${pkg.slug} FAQs: [${curFaqs.map((f) => `${f.id}:${f.q}`).join(', ')}] -> create/link 3 doc-06 FAQ docs`,
        )
        if (!dryRun && payload) {
          const faqIds: number[] = []
          for (let i = 0; i < targetFaqs.length; i++) {
            const id = await ensureFaqWithAnswer(
              payload,
              targetFaqs[i].question,
              targetFaqs[i].answer,
              'UAE experiences',
              600 + i,
              dryRun,
            )
            faqIds.push(id)
          }
          await payload.update({
            collection: 'packages',
            id: pkg.id,
            data: { faqs: faqIds },
            overrideAccess: true,
          })
        }
      }
    }

    if (pkg.slug === 'urban-icon-culture' && Array.isArray(pkg.itinerary)) {
      const day3 = pkg.itinerary[2]
      const day6 = pkg.itinerary[5]
      const day3File =
        day3?.image && typeof day3.image === 'object' ? day3.image.filename || '' : ''
      const day6File =
        day6?.image && typeof day6.image === 'object' ? day6.image.filename || '' : ''

      const fixDay3 = !day3File || day3File.startsWith('unsplash-')
      const fixDay6 = !day6File || day6File.startsWith('unsplash-')

      if (fixDay3) {
        console.log(
          `[B1] urban-icon-culture Day 3 ("Desert Safari Experience") image: "${day3File || 'none'}" -> "Gemini_Dubai Desert Safari1_Generated_Image.jpg" (alt: "Desert Safari Experience")`,
        )
      }
      if (fixDay6) {
        console.log(
          `[B1] urban-icon-culture Day 6 ("Free at Leisure") image: "${day6File || 'none'}" -> "Gemini_Dubai_Generated_Image.jpg" (alt: "Free at Leisure")`,
        )
      }

      if ((fixDay3 || fixDay6) && !dryRun && payload) {
        const day3ImgId = fixDay3
          ? await ensureLocalImage(
              payload,
              ADRENALINE_ASSETS_DIR,
              'Gemini_Dubai Desert Safari1_Generated_Image.jpg',
              'Desert Safari Experience',
              dryRun,
            )
          : undefined
        const day6ImgId = fixDay6
          ? await ensureLocalImage(
              payload,
              ADRENALINE_ASSETS_DIR,
              'Gemini_Dubai_Generated_Image.jpg',
              'Free at Leisure',
              dryRun,
            )
          : undefined

        const nextItinerary = pkg.itinerary.map((d, idx) => {
          const curId =
            d.image && typeof d.image === 'object' && 'id' in d.image ? d.image.id : d.image
          return {
            id: d.id || undefined,
            place: d.place,
            title: d.title,
            text: d.text,
            image:
              idx === 2 && day3ImgId
                ? day3ImgId
                : idx === 5 && day6ImgId
                  ? day6ImgId
                  : (curId as number | undefined) || undefined,
          }
        })
        await payload.update({
          collection: 'packages',
          id: pkg.id,
          data: { itinerary: nextItinerary },
          overrideAccess: true,
        })
      }
    }
  }

  // ---------------- B2. Emirate Pages ----------------
  console.log('=== B2. EMIRATE PAGES ===')
  for (const em of emirateDocs) {
    const targetFaq3 = EMIRATE_FAQ3_ANSWERS[em.slug]
    const curFaqs = (em.faqs || []).map((f) =>
      typeof f === 'object'
        ? { id: f.id, q: f.question || '', a: lexicalToPlainText(f.answer as LexicalArg) }
        : { id: undefined, q: '', a: '' },
    )
    const faq3Idx = curFaqs.findIndex((f) => f.q === 'Can you arrange transfers and guides?')
    const curFaq3Ans = faq3Idx >= 0 ? curFaqs[faq3Idx].a.trim() : ''
    const needsFaq3 = Boolean(targetFaq3 && curFaq3Ans !== targetFaq3.trim())
    const curIntro = em.sectionControls?.enquiryBand?.intro || ''
    const needsIntro = curIntro.trim() !== EMIRATE_ENQUIRY_INTRO
    const curStory = em.slug === 'fujairah' ? lexicalToPlainText(em.story as LexicalArg).trim() : ''
    const needsStory = em.slug === 'fujairah' && curStory !== FUJAIRAH_STORY

    if (needsFaq3) {
      console.log(
        `[B2] ${em.slug} FAQ 3: "${curFaq3Ans.slice(0, 60)}..." -> "${targetFaq3.slice(0, 60)}..."`,
      )
    }
    if (needsIntro) {
      console.log(
        `[B2] ${em.slug} enquiryBand.intro: "${curIntro || '(empty)'}" -> "${EMIRATE_ENQUIRY_INTRO}"`,
      )
    }
    if (needsStory) {
      console.log(`[B2] fujairah story: "${curStory}" -> "${FUJAIRAH_STORY}"`)
    }

    if ((needsFaq3 || needsIntro || needsStory) && !dryRun && payload) {
      const updateData: Record<string, unknown> = {}
      if (needsFaq3 && targetFaq3) {
        const newFaq3Id = await ensureFaqWithAnswer(
          payload,
          'Can you arrange transfers and guides?',
          targetFaq3,
          'UAE experiences',
          700,
          dryRun,
        )
        const nextFaqIds = curFaqs
          .map((f, idx) => (idx === faq3Idx ? newFaq3Id : f.id))
          .filter((x): x is number => typeof x === 'number')
        if (faq3Idx < 0) nextFaqIds.push(newFaq3Id)
        updateData.faqs = nextFaqIds
      }
      if (needsIntro) {
        updateData.sectionControls = {
          ...(em.sectionControls || {}),
          enquiryBand: {
            ...(em.sectionControls?.enquiryBand || {}),
            intro: EMIRATE_ENQUIRY_INTRO,
          },
        }
      }
      if (needsStory) {
        updateData.story = paragraphsToLexical([FUJAIRAH_STORY])
      }
      await payload.update({
        collection: 'emirates',
        id: em.id,
        data: updateData,
        overrideAccess: true,
      })
    }
  }

  // ---------------- B3. Company Profile "Who we are" ----------------
  console.log('=== B3. COMPANY PROFILE ===')
  const companyPages = payload
    ? (
        await payload.find({
          collection: 'pages',
          where: { slug: { equals: 'company-profile' } },
          limit: 1,
          depth: 1,
          overrideAccess: true,
        })
      ).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        layout?: Array<Record<string, unknown>>
      }>(liveBaseUrl, 'pages?where[slug][equals]=company-profile')
  const companyPage = companyPages.find((p) => p.slug === 'company-profile')
  if (companyPage && Array.isArray(companyPage.layout)) {
    const hasWhoWeAre = companyPage.layout.some(
      (b) => b.blockType === 'editorialTextImage' && String(b.heading || '').includes('Who we are'),
    )
    if (!hasWhoWeAre) {
      console.log(
        `[B3] company-profile layout: [${companyPage.layout.map((b) => b.blockType).join(', ')}] -> insert editorialTextImage ("Who we are") after pageHero`,
      )
      if (!dryRun && payload) {
        const creekImg = await payload.find({
          collection: 'media',
          where: { filename: { like: 'unsplash-1582120042072' } },
          limit: 1,
          depth: 0,
          select: { filename: true },
          overrideAccess: true,
        })
        const nextLayout = [...companyPage.layout]
        const heroIdx = nextLayout.findIndex((b) => b.blockType === 'pageHero')
        nextLayout.splice(heroIdx + 1, 0, {
          blockType: 'editorialTextImage',
          heading: 'Who we are',
          body: paragraphsToLexical(COMPANY_PROFILE_PARAGRAPHS),
          image: creekImg.docs[0]?.id || undefined,
        })
        await payload.update({
          collection: 'pages',
          id: companyPage.id,
          data: { layout: nextLayout as never },
          overrideAccess: true,
        })
      }
    } else {
      console.log('[B3] SKIP company-profile: editorialTextImage ("Who we are") already present.')
    }
  }

  // ---------------- B4. Holiday Destination Images ----------------
  console.log('=== B4. HOLIDAY DESTINATION IMAGES ===')
  const destDocs = payload
    ? (await payload.find({ collection: 'destinations', limit: 100, depth: 1, overrideAccess: true })).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        name: string
        image?: { id?: number; filename?: string } | number | null
      }>(liveBaseUrl, 'destinations')

  let holidayUpdated = 0
  let holidaySkipped = 0
  for (const dest of destDocs) {
    const targetFile = HOLIDAY_DESTINATION_IMAGES[dest.slug]
    const curFile =
      dest.image && typeof dest.image === 'object' ? dest.image.filename || '' : ''
    if (!targetFile) {
      console.log(`[B4] SKIP ${dest.slug}: no client file (kept "${curFile || 'none'}")`)
      holidaySkipped++
      continue
    }
    if (curFile === targetFile) {
      console.log(`[B4] SKIP ${dest.slug}: already "${targetFile}"`)
      holidaySkipped++
      continue
    }
    console.log(`[B4] ${dryRun ? '[dry-run] ' : ''}REPLACE ${dest.slug}: "${curFile || 'none'}" -> "${targetFile}"`)
    if (!dryRun && payload) {
      const mediaId = await ensureLocalImage(
        payload,
        HOLIDAY_ASSETS_DIR,
        targetFile,
        dest.name,
        dryRun,
      )
      await payload.update({
        collection: 'destinations',
        id: dest.id,
        data: { image: mediaId },
        overrideAccess: true,
      })
    }
    holidayUpdated++
  }

  // ---------------- B5. Ticket and activity photos (Mark, 12 Dec) ----------------
  console.log('=== B5. TICKET AND ACTIVITY PHOTOS ===')
  let experienceUpdated = 0
  for (const item of EXPERIENCE_IMAGES) {
    const doc = payload
      ? (
          await payload.find({
            collection: item.collection,
            where: { slug: { equals: item.slug } },
            limit: 1,
            depth: 1,
            overrideAccess: true,
          })
        ).docs[0]
      : (
          await fetchLiveCollection<Record<string, unknown> & { id: number; slug: string }>(
            liveBaseUrl,
            `${item.collection}?where[slug][equals]=${item.slug}`,
          )
        )[0]
    if (!doc) {
      console.log(`[B5] SKIP ${item.collection}/${item.slug}: not found`)
      continue
    }
    const cur = (doc as Record<string, unknown>)[item.field]
    const curFile = cur && typeof cur === 'object' ? String((cur as { filename?: string }).filename || '') : ''
    if (curFile === item.file) {
      console.log(`[B5] SKIP ${item.collection}/${item.slug}: already "${item.file}"`)
      continue
    }
    console.log(
      `[B5] ${dryRun ? '[dry-run] ' : ''}REPLACE ${item.collection}/${item.slug} ${item.field}: "${curFile || 'none'}" -> "${item.file}"`,
    )
    const mediaId = await ensureLocalImage(payload, EXPERIENCE_ASSETS_DIR, item.file, item.alt, dryRun)
    if (!dryRun && payload) {
      await payload.update({
        collection: item.collection,
        id: doc.id,
        data: { [item.field]: mediaId },
        overrideAccess: true,
      })
    }
    experienceUpdated++
  }

  console.log(
    `[fix-content-phase18] Done (dryRun=${dryRun}). holidayUpdated=${holidayUpdated} holidaySkipped=${holidaySkipped} experienceUpdated=${experienceUpdated}`,
  )
  process.exit(0)
}

run().catch((err) => {
  console.error('[fix-content-phase18] Fatal error:', err)
  process.exit(1)
})
