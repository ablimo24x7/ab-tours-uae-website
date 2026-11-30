import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'
import { paragraphsToLexical } from '../src/seed/richText'
import {
  importDestinations,
  importHomepage,
  importPackages,
  importTickets,
} from './import-client-helpers'

const PARSED_DIR = path.resolve(process.cwd(), 'docs/client-content/2026-11-24/parsed')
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

function shorten(field: string, val: string, limit: number): string {
  const cleaned = val.replace(/\s+/g, ' ').trim()
  if (cleaned.length <= limit) return cleaned
  let cut = cleaned.slice(0, limit - 1)
  const lastSpace = cut.lastIndexOf(' ')
  if (lastSpace > limit * 0.6) {
    cut = cut.slice(0, lastSpace)
  }
  const shortened = `${cut.replace(/[.,;:\s-]+$/, '')}…`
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

  // Header global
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

  // Footer global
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

  // ContactDetails global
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

  // FormSettings global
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
  const slugOrder = ['dubai', 'abu-dhabi', 'sharjah', 'ras-al-khaimah', 'fujairah', 'umm-al-quwain']
  const tables = getTables(form04)
  for (let i = 0; i < slugOrder.length; i++) {
    const slug = slugOrder[i]
    const t = tables[i]
    if (!t) continue
    const res = await payload.find({
      collection: 'emirates',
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
    const intro = getVal('One-line intro')
    if (intro) {
      const s = shorten(`Emirate(${slug}).intro`, intro, 90)
      if (logChange(`emirates / ${slug} / intro`, doc.intro, s)) updates.intro = s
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
      const s = shorten(`Emirate(${slug}).${shortKey}`, short, 40)
      if (logChange(`emirates / ${slug} / ${shortKey}`, doc[shortKey], s)) {
        updates[shortKey] = s
      }
      if (details && logChange(`emirates / ${slug} / ${detailsKey}`, doc[detailsKey], details)) {
        updates[detailsKey] = details
      }
    }

    const eb = getVal('Enquiry band heading')
    if (eb) {
      const firstLine = eb.split('|')[0].trim()
      if (firstLine && logChange(`emirates / ${slug} / enquiryBandHeading`, doc.enquiryBandHeading, firstLine)) {
        updates.enquiryBandHeading = firstLine
      }
    }

    if (!DRY_RUN && Object.keys(updates).length > 0) {
      await payload.update({
        collection: 'emirates',
        id: doc.id,
        data: { ...updates, _status: 'draft' },
        draft: true,
        overrideAccess: true,
      })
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

  // Tables 1..N are individual day trips (Table 0 is list page)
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

    const headingTitle = t.precedingText.replace(/^Day trip \d+:\s*/i, '').trim()
    const rawTitle = getVal('Title') || headingTitle
    const doc =
      existingAll.docs[i - 1] ||
      existingAll.docs.find((d) => d.title.toLowerCase() === rawTitle.toLowerCase())
    if (!doc) continue

    const updates: Record<string, unknown> = {}
    const titleVal = getVal('Title')
    if (titleVal) {
      const s = shorten(`DayTrip(${doc.slug}).title`, titleVal, 50)
      if (logChange(`dayTrips / ${doc.slug} / title`, doc.title, s)) updates.title = s
    }
    const shortDesc = getVal('Short description')
    if (shortDesc) {
      const s = shorten(`DayTrip(${doc.slug}).shortDescription`, shortDesc, 90)
      if (logChange(`dayTrips / ${doc.slug} / shortDescription`, doc.shortDescription, s)) {
        updates.shortDescription = s
      }
    }
    const dur = getVal('Duration and transport')
    if (dur) {
      const s = shorten(`DayTrip(${doc.slug}).durationAndTransport`, dur.replace(/\*/g, '·'), 40)
      if (logChange(`dayTrips / ${doc.slug} / durationAndTransport`, doc.durationAndTransport, s)) {
        updates.durationAndTransport = s
      }
    }
    const pickup = getVal('Pickup')
    if (pickup) {
      const s = shorten(`DayTrip(${doc.slug}).pickup`, pickup, 40)
      if (logChange(`dayTrips / ${doc.slug} / pickup`, doc.pickup, s)) updates.pickup = s
    }
    const highlights = getVal('Highlights')
    if (highlights) {
      const items = splitListItems(highlights, `DayTrip(${doc.slug}).highlights`, 80)
      if (items.length > 0 && logChange(`dayTrips / ${doc.slug} / highlights`, doc.highlights?.length, items.length)) {
        updates.highlights = items
      }
    }
    const included = getVal('Included')
    if (included) {
      const items = splitListItems(included, `DayTrip(${doc.slug}).included`, 80)
      if (items.length > 0 && logChange(`dayTrips / ${doc.slug} / included`, doc.included?.length, items.length)) {
        updates.included = items
      }
    }
    const priceRaw = getVal('Price')
    if (priceRaw) {
      const p = parsePrice(priceRaw)
      if (logChange(`dayTrips / ${doc.slug} / price`, doc.price, p)) {
        updates.price = p
      }
    }
    const emirateRaw = getVal('Emirate')
    if (emirateRaw) {
      const emId = emirateMap.get(emirateRaw.toLowerCase())
      if (emId && emId !== (typeof doc.emirate === 'object' ? doc.emirate?.id : doc.emirate)) {
        if (logChange(`dayTrips / ${doc.slug} / emirate`, doc.emirate, emirateRaw)) {
          updates.emirate = emId
        }
      }
    }

    if (!DRY_RUN && Object.keys(updates).length > 0) {
      await payload.update({
        collection: 'dayTrips',
        id: doc.id,
        data: { ...updates, _status: 'draft' },
        draft: true,
        overrideAccess: true,
      })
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
    if (!rawName) continue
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
          data: { ...updates, _status: 'draft' },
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
  // Table 0 is overview, tables 1..5 are the 5 services
  for (let i = 0; i < slugOrder.length; i++) {
    const slug = slugOrder[i]
    const t = tables[i + 1]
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
        data: { ...updates, _status: 'draft' },
        draft: true,
        overrideAccess: true,
      })
    }
  }
}

async function importAboutPages(payload: Payload, form10: ParsedDoc) {
  const tables = getTables(form10)
  // Table 0: company-profile, Table 1: why-ab-tours
  const cpTable = tables[0]
  if (cpTable) {
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'company-profile' } },
      limit: 1,
      draft: true,
      overrideAccess: true,
    })
    const doc = res.docs[0]
    if (doc) {
      const valIdx = cpTable.headers.length - 1
      const getVal = (prefix: string) => {
        const row = cpTable.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
        if (!row || row.length <= valIdx) return undefined
        const v = row[valIdx].trim()
        if (isKeepOrBlank(v) || isMediaOrInstruction(v)) return undefined
        return v
      }
      const introLine = getVal('Intro line')
      const p1 = getVal('Who we are — paragraph 1')
      const p2 = getVal('Who we are — paragraph 2')
      const founded = getVal('Founded')
      const licences = getVal('Licences')

      let changed = false
      const nextLayout = (doc.layout || []).map((blk) => {
        if (blk.blockType === 'plainHero' && introLine && blk.lead !== introLine) {
          if (logChange('pages / company-profile / plainHero.lead', blk.lead, introLine)) changed = true
          return { ...blk, lead: introLine }
        }
        if (blk.blockType === 'editorialTextImage' && (p1 || p2)) {
          const paras = [p1, p2].filter((x): x is string => Boolean(x))
          if (logChange('pages / company-profile / editorialTextImage.body', 'existing', paras[0])) changed = true
          return { ...blk, body: paragraphsToLexical(paras) }
        }
        if (blk.blockType === 'keyFacts' && (founded || licences)) {
          const nextFacts = (blk.facts || []).map((f) => {
            if (f.label === 'Founded' && founded && f.value !== founded) {
              if (logChange('pages / company-profile / keyFacts.Founded', f.value, founded)) changed = true
              return { ...f, value: founded }
            }
            if (f.label === 'Licences' && licences && f.value !== licences) {
              if (logChange('pages / company-profile / keyFacts.Licences', f.value, licences)) changed = true
              return { ...f, value: licences }
            }
            return f
          })
          return { ...blk, facts: nextFacts }
        }
        return blk
      })

      if (!DRY_RUN && changed) {
        await payload.update({
          collection: 'pages',
          id: doc.id,
          data: { layout: nextLayout, _status: 'draft' },
          draft: true,
          overrideAccess: true,
        })
      }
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

  await importGlobals(payload, docs.f01)
  await importEmirates(payload, docs.f04)
  await importDayTrips(payload, docs.f05)
  await importActivities(payload, docs.f071)
  await importB2BServices(payload, docs.f09)
  await importAboutPages(payload, docs.f10)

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
  await importHomepage(payload, helperDeps)
  await importPackages(payload, helperDeps)
  await importTickets(payload, helperDeps)
  await importDestinations(payload, helperDeps)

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
