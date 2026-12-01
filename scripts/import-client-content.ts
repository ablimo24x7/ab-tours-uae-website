import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { paragraphsToLexical } from '../src/seed/richText'
import {
  importAboutAndContact,
  importDestinations,
  importHeaderMenus,
  importHomepage,
  importPackages,
  importSectionOverviews,
  importTickets,
} from './import-client-helpers'

const PARSED_DIR = path.resolve(process.cwd(), 'docs/client-content/2026-11-24/parsed')
const SHORTENED_PATH = path.resolve(process.cwd(), 'docs/client-content/2026-11-24/shortened.json')
const SHORTENED_MAP: Record<string, string> = fs.existsSync(SHORTENED_PATH)
  ? (JSON.parse(fs.readFileSync(SHORTENED_PATH, 'utf-8')) as Record<string, string>)
  : {}
const DRY_RUN = process.argv.includes('--dry-run')

interface ParsedTable {
  type: 'table'
  tableIndex: number
  precedingText: string
  headers: string[]
  rows: string[][]
}

interface ParsedDoc {
  file: string
  sections: Array<{ type: 'paragraph'; text: string } | ParsedTable>
}

interface OverflowEntry {
  field: string
  limit: number
  original: string
  shortened: string
}

interface MediaNote {
  form: string
  item: string
  value: string
}

interface DecisionNote {
  form: string
  item: string
  value: string
}

const overflows: OverflowEntry[] = []
const mediaNotes: MediaNote[] = []
const decisionNotes: DecisionNote[] = []
const changeLog: string[] = []

function loadParsed(filename: string): ParsedDoc {
  const full = path.join(PARSED_DIR, filename)
  return JSON.parse(fs.readFileSync(full, 'utf-8')) as ParsedDoc
}

function getTables(doc: ParsedDoc): ParsedTable[] {
  return doc.sections.filter((s): s is ParsedTable => s.type === 'table')
}

function isKeepOrBlank(val: string | undefined): boolean {
  if (!val) return true
  const t = val.trim().toLowerCase()
  return t === '' || t === 'keep' || t === 'keep.' || t === 'n/a' || t === '-'
}

function isMediaOrInstruction(val: string): boolean {
  const t = val.trim().toLowerCase()
  return (
    t === 'change' ||
    t.startsWith('image:') ||
    t.startsWith('video:') ||
    t.startsWith('replace the current logo') ||
    t.startsWith('pls suggest') ||
    t.startsWith('remove ') ||
    t === 'where is the contact page?' ||
    t === 'yes' ||
    t === 'no'
  )
}

function cleanText(val: string): string {
  return val
    .replace(/\u00a0/g, ' ')
    .replace(/^[\s•*\-–—]+/gm, '')
    .replace(/\t+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim()
}

const TRAILING_STOPWORDS = new Set([
  'and',
  'or',
  'with',
  'across',
  'for',
  'of',
  'in',
  'to',
  'by',
  'the',
  'a',
  'an',
  'from',
  'over',
  'into',
  'including',
  'featuring',
])

function shorten(field: string, val: string, limit: number): string {
  const cleaned = val.replace(/\s+/g, ' ').trim()
  if (cleaned.length <= limit) return cleaned

  const manual = SHORTENED_MAP[field]
  if (manual) {
    const m = manual.replace(/\s+/g, ' ').trim()
    if (m.length <= limit) {
      overflows.push({ field, limit, original: cleaned, shortened: m })
      return m
    }
  }

  const candidate = cleaned.slice(0, limit)
  const periodIdx = candidate.lastIndexOf('. ')
  let cut = periodIdx >= limit * 0.45 ? candidate.slice(0, periodIdx + 1) : ''

  if (!cut) {
    const lastSpace = candidate.lastIndexOf(' ')
    cut = lastSpace > limit * 0.4 ? candidate.slice(0, lastSpace) : candidate
    cut = cut.replace(/[.,;:\s\-–—]+$/, '')
    const words = cut.split(/\s+/)
    while (words.length > 2 && TRAILING_STOPWORDS.has(words[words.length - 1].toLowerCase())) {
      words.pop()
    }
    cut = words.join(' ').replace(/[.,;:\s\-–—]+$/, '')
  }

  const shortened = cut.trim()
  overflows.push({ field, limit, original: cleaned, shortened })
  return shortened
}

function slugify(val: string): string {
  return val
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function splitParenthetical(val: string): { short: string; details?: string } {
  const idx = val.indexOf('(')
  if (idx <= 0) return { short: val.trim() }
  const short = val.slice(0, idx).trim()
  let details = val.slice(idx + 1).trim()
  if (details.endsWith(')')) details = details.slice(0, -1).trim()
  return { short, details: details || undefined }
}

function parsePrice(raw: string): {
  priceType: 'from' | 'onRequest'
  amountAED?: number
  priceNote?: string
} {
  const m = raw.match(/AED\s*([\d,]+)/i)
  if (!m) {
    return { priceType: 'onRequest', priceNote: raw.trim() || undefined }
  }
  const amountAED = Number(m[1].replace(/,/g, ''))
  const after = raw.slice((m.index || 0) + m[0].length).trim()
  return {
    priceType: 'from',
    amountAED: Number.isFinite(amountAED) ? amountAED : undefined,
    priceNote: after || 'per person',
  }
}

function splitListItems(raw: string, fieldPrefix: string, limit = 80): Array<{ text: string }> {
  const lines = raw
    .split(/\n+/)
    .map((l) => cleanText(l).replace(/^\d+\.\s*/, ''))
    .filter(Boolean)
  return lines.map((line, i) => ({
    text: shorten(`${fieldPrefix}[${i}]`, line, limit),
  }))
}

function logChange(scope: string, oldVal: unknown, newVal: unknown) {
  const o = typeof oldVal === 'string' ? oldVal : JSON.stringify(oldVal ?? '')
  const n = typeof newVal === 'string' ? newVal : JSON.stringify(newVal ?? '')
  if (o === n) return false
  const line = `${scope}: ${o.slice(0, 80)} → ${n.slice(0, 80)}`
  changeLog.push(line)
  if (DRY_RUN) {
    console.log(line)
  }
  return true
}

function recordAudits(doc: ParsedDoc) {
  for (const t of getTables(doc)) {
    const valIdx = t.headers.length - 1
    for (const r of t.rows) {
      if (r.length <= valIdx) continue
      const val = r[valIdx].trim()
      if (isKeepOrBlank(val)) continue
      const item = r[0] || ''
      const typ = (r[1] || '').toLowerCase()
      if (
        typ.includes('image') ||
        typ.includes('video') ||
        val.toLowerCase().startsWith('image:') ||
        val.toLowerCase().startsWith('video:') ||
        val.toLowerCase() === 'change' ||
        val.toLowerCase().startsWith('replace the current logo')
      ) {
        mediaNotes.push({ form: doc.file, item, value: val })
      } else if (
        typ.includes('note') ||
        val.toLowerCase().startsWith('pls suggest') ||
        val.toLowerCase().startsWith('remove ') ||
        val.toLowerCase() === 'where is the contact page?' ||
        val.toLowerCase() === 'yes' ||
        val.toLowerCase() === 'no'
      ) {
        decisionNotes.push({ form: doc.file, item, value: val })
      }
    }
  }
}

async function importGlobals(payload: Payload, form01: ParsedDoc) {
  const tables = getTables(form01)
  const rowVal = (tIdx: number, itemPrefix: string): string | undefined => {
    const t = tables[tIdx]
    if (!t) return undefined
    const valIdx = t.headers.length - 1
    const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(itemPrefix.toLowerCase()))
    if (!row || row.length <= valIdx) return undefined
    const v = row[valIdx].trim()
    if (isKeepOrBlank(v) || isMediaOrInstruction(v)) return undefined
    return v
  }

  const header = await payload.findGlobal({ slug: 'header', depth: 0, overrideAccess: true })
  const newTagline = rowVal(1, 'Tagline')
  if (newTagline && logChange('global:header / header / tagline', header.tagline, newTagline)) {
    if (!DRY_RUN) {
      await payload.updateGlobal({
        slug: 'header',
        data: { tagline: newTagline },
        overrideAccess: true,
      })
    }
  }

  const footer = await payload.findGlobal({ slug: 'footer', depth: 0, overrideAccess: true })
  const newDesc = rowVal(3, 'Company description')
  if (newDesc && logChange('global:footer / footer / description', footer.description, newDesc)) {
    if (!DRY_RUN) {
      await payload.updateGlobal({
        slug: 'footer',
        data: { description: newDesc },
        overrideAccess: true,
      })
    }
  }

  const contact = await payload.findGlobal({ slug: 'contact-details', depth: 0, overrideAccess: true })
  const contactUpdates: Record<string, string> = {}
  const wa = rowVal(1, 'WhatsApp number')
  if (wa && logChange('global:contact-details / contact / whatsappNumber', contact.whatsappNumber, wa)) {
    contactUpdates.whatsappNumber = wa
  }
  const addr = rowVal(3, 'Office address')
  if (addr && logChange('global:contact-details / contact / officeAddress', contact.officeAddress, addr)) {
    contactUpdates.officeAddress = addr
  }
  const phone = rowVal(3, 'Phone')
  if (phone && logChange('global:contact-details / contact / phone', contact.phone, phone)) {
    contactUpdates.phone = phone
  }
  const email = rowVal(3, 'Email')
  if (email && logChange('global:contact-details / contact / email', contact.email, email)) {
    contactUpdates.email = email
  }
  const licence = rowVal(3, 'Licence numbers')
  if (licence && logChange('global:contact-details / contact / licenceNumbers', contact.licenceNumbers, licence)) {
    contactUpdates.licenceNumbers = licence
  }
  if (!DRY_RUN && Object.keys(contactUpdates).length > 0) {
    await payload.updateGlobal({
      slug: 'contact-details',
      data: contactUpdates,
      overrideAccess: true,
    })
  }

  const formSettings = await payload.findGlobal({ slug: 'form-settings', depth: 0, overrideAccess: true })
  const formUpdates: Record<string, unknown> = {}
  const reply = rowVal(4, 'Reply time promise')
  if (reply && logChange('global:form-settings / form-settings / replyTimePromise', formSettings.replyTimePromise, reply)) {
    formUpdates.replyTimePromise = reply
  }
  const curRecipients = formSettings.recipients || {}
  const nextRecipients: Record<string, string | null | undefined> = { ...curRecipients }
  let recipientsChanged = false
  const leisureEmail = rowVal(4, 'Leisure UAE enquiries')
  if (leisureEmail && logChange('global:form-settings / form-settings / recipients.leisure', curRecipients.leisure, leisureEmail)) {
    nextRecipients.leisure = leisureEmail
    recipientsChanged = true
  }
  const outboundEmail = rowVal(4, 'International holidays')
  if (outboundEmail && logChange('global:form-settings / form-settings / recipients.outbound', curRecipients.outbound, outboundEmail)) {
    nextRecipients.outbound = outboundEmail
    recipientsChanged = true
  }
  const b2bEmail = rowVal(4, 'B2B & corporate')
  if (b2bEmail && logChange('global:form-settings / form-settings / recipients.b2b', curRecipients.b2b, b2bEmail)) {
    nextRecipients.b2b = b2bEmail
    recipientsChanged = true
  }
  if (recipientsChanged) {
    formUpdates.recipients = nextRecipients
  }
  if (!DRY_RUN && Object.keys(formUpdates).length > 0) {
    await payload.updateGlobal({
      slug: 'form-settings',
      data: formUpdates,
      overrideAccess: true,
    })
  }
}

async function importEmirates(payload: Payload, form04: ParsedDoc) {
  const tableConfigs: Array<{ slug: string; tableIdx: number; name: string }> = [
    { slug: 'dubai', tableIdx: 0, name: 'Dubai' },
    { slug: 'abu-dhabi', tableIdx: 1, name: 'Abu Dhabi' },
    { slug: 'sharjah', tableIdx: 2, name: 'Sharjah' },
    { slug: 'ras-al-khaimah', tableIdx: 3, name: 'Ras Al Khaimah' },
    { slug: 'fujairah', tableIdx: 4, name: 'Fujairah' },
    { slug: 'umm-al-quwain', tableIdx: 5, name: 'Umm Al Quwain' },
    { slug: 'ajman', tableIdx: 7, name: 'Ajman' },
  ]
  const tables = getTables(form04)

  for (const cfg of tableConfigs) {
    const t = tables[cfg.tableIdx]
    if (!t) continue
    const res = await payload.find({
      collection: 'emirates',
      where: { slug: { equals: cfg.slug } },
      limit: 1,
      depth: 1,
      draft: true,
      overrideAccess: true,
    })
    const doc = res.docs[0]

    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (isKeepOrBlank(v) || isMediaOrInstruction(v)) return undefined
      return v
    }

    const updates: Record<string, unknown> = {}
    const intro = getVal('One-line intro')
    if (intro) {
      const s = shorten(`Emirate(${cfg.slug}).intro`, intro, 90)
      if (!doc || logChange(`emirates / ${cfg.slug} / intro`, doc.intro, s)) updates.intro = s
    }

    const storyHead = getVal('Story heading')
    if (storyHead && (!doc || logChange(`emirates / ${cfg.slug} / storyHeading`, doc.storyHeading, storyHead))) {
      updates.storyHeading = storyHead
    }
    const storyText = getVal('Story text')
    if (storyText && (!doc || logChange(`emirates / ${cfg.slug} / story`, 'existing', storyText.slice(0, 60)))) {
      updates.story = paragraphsToLexical(storyText.split(/\n+/).filter(Boolean))
    }

    const factPairs: Array<[string, 'bestTime' | 'gettingThere' | 'visaNote' | 'transfers', 'bestTimeDetails' | 'gettingThereDetails' | 'visaNoteDetails' | 'transfersDetails']> = [
      ['Best time to visit', 'bestTime', 'bestTimeDetails'],
      ['Getting there', 'gettingThere', 'gettingThereDetails'],
      ['Visa note', 'visaNote', 'visaNoteDetails'],
      ['Transfers', 'transfers', 'transfersDetails'],
    ]
    for (const [label, shortKey, detailsKey] of factPairs) {
      const raw = getVal(label)
      if (!raw) continue
      const { short, details } = splitParenthetical(raw)
      const s = shorten(`Emirate(${cfg.slug}).${shortKey}`, short, 40)
      if (!doc || logChange(`emirates / ${cfg.slug} / ${shortKey}`, doc[shortKey], s)) {
        updates[shortKey] = s
      }
      if (details && (!doc || logChange(`emirates / ${cfg.slug} / ${detailsKey}`, doc[detailsKey], details))) {
        updates[detailsKey] = details
      }
    }

    const eb = getVal('Enquiry band heading')
    if (eb) {
      const firstLine = eb.split('|')[0].trim()
      if (firstLine && (!doc || logChange(`emirates / ${cfg.slug} / enquiryBandHeading`, doc.enquiryBandHeading, firstLine))) {
        updates.enquiryBandHeading = firstLine
      }
    }

    // Emirate FAQs (including Dubai's extra FAQs and Ajman's FAQs)
    const faqRows = t.rows.filter((r) => /^FAQ \d+/i.test(r[0] || ''))
    const existingFaqs = Array.isArray(doc?.faqs) ? doc.faqs : []
    const faqIds: number[] = []
    let faqsChanged = false

    for (let fIdx = 0; fIdx < faqRows.length; fIdx++) {
      const r = faqRows[fIdx]
      const ans = (r[valIdx] || '').trim()
      const qRaw = (r[2] || '')
        .replace(/^Answer in 1[–-]3 sentences\.\s*/i, '')
        .replace(/^Now:\s*/i, '')
        .replace(/^[“"]|[”"]$/g, '')
        .trim()
      const existingFaqItem = existingFaqs[fIdx]
      const existingFaqObj = typeof existingFaqItem === 'object' && existingFaqItem !== null ? existingFaqItem : null
      if (isKeepOrBlank(ans) || isMediaOrInstruction(ans)) {
        const curId = existingFaqObj ? existingFaqObj.id : existingFaqItem
        if (typeof curId === 'number') faqIds.push(curId)
        continue
      }
      if (existingFaqObj) {
        faqIds.push(existingFaqObj.id)
        if (logChange(`faqs / ${cfg.slug}-faq-${fIdx + 1} / answer`, 'existing', ans.slice(0, 60))) {
          if (!DRY_RUN) {
            await payload.update({
              collection: 'faqs',
              id: existingFaqObj.id,
              data: { answer: paragraphsToLexical([ans]) },
              draft: true,
              overrideAccess: true,
            })
          }
        }
      } else {
        const question = qRaw || `${cfg.name} question ${fIdx + 1}`
        if (logChange(`faqs / ${cfg.slug}-faq-${fIdx + 1} / create`, 'none', question)) {
          faqsChanged = true
          if (!DRY_RUN) {
            const createdFaq = await payload.create({
              collection: 'faqs',
              data: {
                question,
                answer: paragraphsToLexical([ans]),
                group: 'UAE experiences',
                _status: 'draft',
              },
              draft: true,
              overrideAccess: true,
            })
            faqIds.push(createdFaq.id)
          }
        }
      }
    }
    if (faqsChanged && faqIds.length > 0) {
      updates.faqs = faqIds
    }

    if (doc) {
      if (!DRY_RUN && Object.keys(updates).length > 0) {
        await payload.update({
          collection: 'emirates',
          id: doc.id,
          data: updates,
          draft: true,
          overrideAccess: true,
        })
      }
    } else if (cfg.slug === 'ajman') {
      logChange('emirates / ajman / create', 'none', 'Ajman')
      if (!DRY_RUN) {
        await payload.create({
          collection: 'emirates',
          data: {
            name: 'Ajman',
            slug: 'ajman',
            intro: (updates.intro as string) || 'Beaches, lagoons and old forts',
            storyHeading: (updates.storyHeading as string) || 'Ajman, our way',
            story: (updates.story as ReturnType<typeof paragraphsToLexical>) || paragraphsToLexical(['Ajman is a breezy coastal escape.']),
            bestTime: (updates.bestTime as string) || 'November – March',
            bestTimeDetails: updates.bestTimeDetails as string | undefined,
            gettingThere: (updates.gettingThere as string) || 'From Dubai: ~35 to 50 minutes',
            gettingThereDetails: updates.gettingThereDetails as string | undefined,
            visaNote: (updates.visaNote as string) || 'Depends on passport',
            visaNoteDetails: updates.visaNoteDetails as string | undefined,
            transfers: (updates.transfers as string) || 'Private Chauffeur by AB Transport',
            transfersDetails: updates.transfersDetails as string | undefined,
            faqs: faqIds,
            enquiryBandHeading: (updates.enquiryBandHeading as string) || 'Plan your Ajman experience',
            sortOrder: 7,
            _status: 'draft',
          },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }
}

async function importDayTrips(payload: Payload, form05: ParsedDoc) {
  const tables = getTables(form05)
  const existingAll = await payload.find({
    collection: 'dayTrips',
    limit: 100,
    draft: true,
    overrideAccess: true,
  })
  const emiratesRes = await payload.find({
    collection: 'emirates',
    limit: 20,
    overrideAccess: true,
  })
  const emirateMap = new Map(emiratesRes.docs.map((e) => [e.name.toLowerCase(), e.id]))
  const dubaiId = emirateMap.get('dubai')

  const headingSlugMap: Record<string, string> = {
    'abu dhabi in a day': 'abu-dhabi-in-a-day',
    'dubai in a day': 'dubai-in-a-day',
    'hatta mountains': 'hatta-mountains',
    'al ain oasis': 'al-ain-oasis',
    'sharjah heritage': 'sharjah-heritage',
    'east coast & fujairah': 'east-coast-and-fujairah',
    'mangroves by kayak': 'mangroves-by-kayak',
  }

  for (let i = 1; i < tables.length; i++) {
    const t = tables[i]
    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (isKeepOrBlank(v) || isMediaOrInstruction(v)) return undefined
      return v
    }

    const titleVal = getVal('Title')
    const headingTitle = t.precedingText.replace(/^Day trip \d+:\s*/i, '').trim()
    if (headingTitle.toLowerCase() === 'more day trips' && !titleVal) continue

    const lookupSlug = headingSlugMap[headingTitle.toLowerCase()] || slugify(headingTitle)
    const mappedSlug = titleVal ? slugify(titleVal) : lookupSlug
    const doc = existingAll.docs.find(
      (d) =>
        d.slug === lookupSlug ||
        (titleVal
          ? d.slug === slugify(titleVal) || d.title.toLowerCase() === titleVal.toLowerCase()
          : false) ||
        d.title.toLowerCase() === headingTitle.toLowerCase(),
    )
    if (!doc && !titleVal) continue
    const shortDesc = getVal('Short description')
    const dur = getVal('Duration and transport')
    const pickup = getVal('Pickup')
    const highlights = getVal('Highlights')
    const included = getVal('Included')
    const priceRaw = getVal('Price')
    const emirateRaw = getVal('Emirate')
    const emId = (emirateRaw && emirateMap.get(emirateRaw.toLowerCase())) || undefined

    if (doc) {
      const updates: Record<string, unknown> = {}
      if (titleVal) {
        const s = shorten(`DayTrip(${doc.slug}).title`, titleVal, 50)
        if (logChange(`dayTrips / ${doc.slug} / title`, doc.title, s)) updates.title = s
      }
      if (shortDesc) {
        const s = shorten(`DayTrip(${doc.slug}).shortDescription`, shortDesc, 90)
        if (logChange(`dayTrips / ${doc.slug} / shortDescription`, doc.shortDescription, s)) {
          updates.shortDescription = s
        }
      }
      if (dur) {
        const s = shorten(`DayTrip(${doc.slug}).durationAndTransport`, dur.replace(/\*/g, '·'), 40)
        if (logChange(`dayTrips / ${doc.slug} / durationAndTransport`, doc.durationAndTransport, s)) {
          updates.durationAndTransport = s
        }
      }
      if (pickup) {
        const s = shorten(`DayTrip(${doc.slug}).pickup`, pickup, 40)
        if (logChange(`dayTrips / ${doc.slug} / pickup`, doc.pickup, s)) updates.pickup = s
      }
      if (highlights) {
        const items = splitListItems(highlights, `DayTrip(${doc.slug}).highlights`, 80)
        if (items.length > 0 && logChange(`dayTrips / ${doc.slug} / highlights`, doc.highlights?.length, items.length)) {
          updates.highlights = items
        }
      }
      if (included) {
        const items = splitListItems(included, `DayTrip(${doc.slug}).included`, 80)
        if (items.length > 0 && logChange(`dayTrips / ${doc.slug} / included`, doc.included?.length, items.length)) {
          updates.included = items
        }
      }
      if (priceRaw) {
        const p = parsePrice(priceRaw)
        if (logChange(`dayTrips / ${doc.slug} / price`, doc.price, p)) updates.price = p
      }
      if (emId && emId !== (typeof doc.emirate === 'object' ? doc.emirate?.id : doc.emirate)) {
        if (logChange(`dayTrips / ${doc.slug} / emirate`, doc.emirate, emirateRaw)) updates.emirate = emId
      }

      if (!DRY_RUN && Object.keys(updates).length > 0) {
        await payload.update({
          collection: 'dayTrips',
          id: doc.id,
          data: updates,
          draft: true,
          overrideAccess: true,
        })
      }
    } else if ((titleVal || headingTitle) && dubaiId) {
      const newTitle = shorten(`DayTrip(${mappedSlug}).title`, titleVal || headingTitle, 50)
      logChange(`dayTrips / ${mappedSlug} / create`, 'none', newTitle)
      if (!DRY_RUN) {
        await payload.create({
          collection: 'dayTrips',
          data: {
            title: newTitle,
            slug: mappedSlug,
            emirate: emId || dubaiId,
            shortDescription: shorten(`DayTrip(${mappedSlug}).shortDescription`, shortDesc || newTitle, 90),
            durationAndTransport: dur ? shorten(`DayTrip(${mappedSlug}).durationAndTransport`, dur.replace(/\*/g, '·'), 40) : undefined,
            pickup: pickup ? shorten(`DayTrip(${mappedSlug}).pickup`, pickup, 40) : undefined,
            highlights: highlights ? splitListItems(highlights, `DayTrip(${mappedSlug}).highlights`, 80) : [],
            included: included ? splitListItems(included, `DayTrip(${mappedSlug}).included`, 80) : [],
            price: priceRaw ? parsePrice(priceRaw) : { priceType: 'onRequest' },
            _status: 'draft',
          },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }
}

async function importActivities(payload: Payload, form071: ParsedDoc) {
  const tables = getTables(form071)
  const emiratesRes = await payload.find({
    collection: 'emirates',
    limit: 20,
    overrideAccess: true,
  })
  const emirateMap = new Map(emiratesRes.docs.map((e) => [e.name.toLowerCase(), e.id]))
  const dubaiId = emirateMap.get('dubai')
  if (!dubaiId) return

  const seenSlugs = new Set<string>()

  for (let i = 1; i < tables.length; i++) {
    const t = tables[i]
    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (isKeepOrBlank(v) || isMediaOrInstruction(v)) return undefined
      return v
    }

    const rawName = getVal('Name') || t.precedingText.trim()
    if (!rawName || /^test\b/i.test(rawName)) continue
    const title = shorten(`Activity[${i}].title`, rawName, 50)
    const ticketTypesRaw = getVal('Ticket types')
    const ticketTypes = ticketTypesRaw
      ? ticketTypesRaw
          .split(/\n+/)
          .map((l) => cleanText(l))
          .filter(Boolean)
          .map((name, idx) => ({ name: shorten(`Activity[${i}].ticketTypes[${idx}]`, name, 50) }))
      : []

    let baseSlug = slugify(title)
    if (seenSlugs.has(baseSlug) && ticketTypes[0]?.name) {
      baseSlug = slugify(`${title}-${ticketTypes[0].name}`)
    }
    if (seenSlugs.has(baseSlug)) {
      baseSlug = `${baseSlug}-${i}`
    }
    seenSlugs.add(baseSlug)

    const emirateName = getVal('Emirate')
    const emirateId = (emirateName && emirateMap.get(emirateName.toLowerCase())) || dubaiId
    const includedRaw = getVal('What’s included') || getVal("What's included")
    const included = includedRaw ? splitListItems(includedRaw, `Activity(${baseSlug}).included`, 80) : []
    const priceRaw = getVal('Price')
    const price = priceRaw ? parsePrice(priceRaw) : { priceType: 'onRequest' as const }

    const existingRes = await payload.find({
      collection: 'activities',
      where: { slug: { equals: baseSlug } },
      limit: 1,
      draft: true,
      overrideAccess: true,
    })
    const existing = existingRes.docs[0]

    if (existing) {
      const updates: Record<string, unknown> = {}
      if (logChange(`activities / ${baseSlug} / title`, existing.title, title)) updates.title = title
      if (included.length > 0 && logChange(`activities / ${baseSlug} / included`, existing.included?.length, included.length)) {
        updates.included = included
      }
      if (ticketTypes.length > 0 && logChange(`activities / ${baseSlug} / ticketTypes`, existing.ticketTypes?.length, ticketTypes.length)) {
        updates.ticketTypes = ticketTypes
      }
      if (logChange(`activities / ${baseSlug} / price`, existing.price, price)) updates.price = price
      if (!DRY_RUN && Object.keys(updates).length > 0) {
        await payload.update({
          collection: 'activities',
          id: existing.id,
          data: updates,
          draft: true,
          overrideAccess: true,
        })
      }
    } else {
      logChange(`activities / ${baseSlug} / create`, 'none', title)
      if (!DRY_RUN) {
        await payload.create({
          collection: 'activities',
          data: {
            title,
            slug: baseSlug,
            emirate: emirateId,
            included,
            ticketTypes,
            price,
            sortOrder: i,
            featuredOnEmiratePage: i <= 6,
            _status: 'draft',
          },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }
}

async function importB2BServices(payload: Payload, form09: ParsedDoc) {
  const slugOrder = [
    'dmc-services',
    'transportation-services',
    'mice',
    'visa-services',
    'corporate-travel',
  ]
  const tables = getTables(form09)
  for (const slug of slugOrder) {
    const t = tables.find((tbl) => tbl.precedingText.toLowerCase().includes(slug))
    if (!t) continue
    const res = await payload.find({
      collection: 'b2bServices',
      where: { slug: { equals: slug } },
      limit: 1,
      draft: true,
      overrideAccess: true,
    })
    const doc = res.docs[0]
    if (!doc) continue

    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (isKeepOrBlank(v) || isMediaOrInstruction(v)) return undefined
      return v
    }

    const updates: Record<string, unknown> = {}
    const titleVal = getVal('Page title')
    if (titleVal) {
      const s = shorten(`B2B(${slug}).title`, titleVal, 50)
      if (logChange(`b2bServices / ${slug} / title`, doc.title, s)) updates.title = s
    }
    const introVal = getVal('Intro')
    if (introVal) {
      const s = shorten(`B2B(${slug}).intro`, introVal, 90)
      if (logChange(`b2bServices / ${slug} / intro`, doc.intro, s)) updates.intro = s
    }
    const descVal = getVal('Service description')
    if (descVal) {
      const paras = descVal.split(/\n+/).map((p) => p.trim()).filter(Boolean)
      if (paras.length > 0 && logChange(`b2bServices / ${slug} / serviceDescription`, 'existing', paras[0])) {
        updates.serviceDescription = paragraphsToLexical(paras)
      }
    }
    const handleVal = getVal('What we handle')
    if (handleVal) {
      const items = splitListItems(handleVal, `B2B(${slug}).whatWeHandle`, 80)
      if (items.length > 0 && logChange(`b2bServices / ${slug} / whatWeHandle`, doc.whatWeHandle?.length, items.length)) {
        updates.whatWeHandle = items
      }
    }

    if (!DRY_RUN && Object.keys(updates).length > 0) {
      await payload.update({
        collection: 'b2bServices',
        id: doc.id,
        data: updates,
        draft: true,
        overrideAccess: true,
      })
    }
  }
}

async function main() {
  if (process.env.VERCEL_ENV === 'production') {
    throw new Error('Refusing to run client content import against production.')
  }

  const docs = {
    f01: loadParsed('01-header-footer-and-site-wide-details.json'),
    f02: loadParsed('02-homepage.json'),
    f03: loadParsed('03-section-overview-pages.json'),
    f04: loadParsed('04-emirate-pages.json'),
    f05: loadParsed('05-day-trips.json'),
    f06: loadParsed('06-multi-city-packages.json'),
    f07: loadParsed('07-attraction-tickets.json'),
    f071: loadParsed('07-1-activity.json'),
    f08: loadParsed('08-international-holidays.json'),
    f09: loadParsed('09-b2b-and-corporate-services.json'),
    f10: loadParsed('10-about-us-pages.json'),
    f11: loadParsed('11-resources.json'),
    f12: loadParsed('12-contact-pages-and-forms.json'),
  }

  for (const d of Object.values(docs)) {
    recordAudits(d)
  }

  const payload = await getPayload({ config })

  const helperDeps = {
    loadParsed,
    isKeepOrBlank,
    isMediaOrInstruction,
    cleanText,
    shorten,
    slugify,
    parsePrice,
    splitListItems,
    logChange,
    dryRun: DRY_RUN,
  }

  console.log('[import] 1. Globals & header...')
  await importGlobals(payload, docs.f01)
  await importHeaderMenus(payload, helperDeps)
  console.log('[import] 2. Section overviews...')
  await importSectionOverviews(payload, helperDeps)
  console.log('[import] 3. Emirates...')
  await importEmirates(payload, docs.f04)
  console.log('[import] 4. Day trips...')
  await importDayTrips(payload, docs.f05)
  console.log('[import] 5. Packages...')
  await importPackages(payload, helperDeps)
  console.log('[import] 6. Tickets...')
  await importTickets(payload, helperDeps)
  console.log('[import] 7. Activities...')
  await importActivities(payload, docs.f071)
  console.log('[import] 8. Destinations...')
  await importDestinations(payload, helperDeps)
  console.log('[import] 9. B2B, About, Contact, Homepage...')
  await importB2BServices(payload, docs.f09)
  await importAboutAndContact(payload, helperDeps)
  await importHomepage(payload, helperDeps)

  fs.writeFileSync(
    path.join(PARSED_DIR, 'overflow.json'),
    JSON.stringify(overflows, null, 2),
    'utf-8',
  )
  fs.writeFileSync(
    path.join(PARSED_DIR, 'import-audit.json'),
    JSON.stringify(
      {
        dryRun: DRY_RUN,
        changesCount: changeLog.length,
        overflowCount: overflows.length,
        changes: changeLog,
        mediaNotes,
        decisionNotes,
      },
      null,
      2,
    ),
    'utf-8',
  )

  console.log(
    `\n${DRY_RUN ? '[DRY RUN] ' : ''}Completed: ${changeLog.length} change(s), ${overflows.length} shortened field(s) written to overflow.json.`,
  )
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
