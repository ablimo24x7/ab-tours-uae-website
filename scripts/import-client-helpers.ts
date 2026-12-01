import type { Payload } from 'payload'
import { paragraphsToLexical } from '../src/seed/richText'

export interface HelpersDeps {
  loadParsed: (filename: string) => {
    file: string
    sections: Array<{
      type: string
      tableIndex?: number
      precedingText?: string
      headers?: string[]
      rows?: string[][]
    }>
  }
  isKeepOrBlank: (val: string | undefined) => boolean
  isMediaOrInstruction: (val: string) => boolean
  cleanText: (val: string) => string
  shorten: (field: string, val: string, limit: number) => string
  slugify: (val: string) => string
  parsePrice: (raw: string) => {
    priceType: 'from' | 'onRequest'
    amountAED?: number
    priceNote?: string
  }
  splitListItems: (raw: string, fieldPrefix: string, limit?: number) => Array<{ text: string }>
  logChange: (scope: string, oldVal: unknown, newVal: unknown) => boolean
  dryRun: boolean
}

export function getTables(doc: ReturnType<HelpersDeps['loadParsed']>) {
  return doc.sections.filter(
    (s): s is {
      type: 'table'
      tableIndex: number
      precedingText: string
      headers: string[]
      rows: string[][]
    } => s.type === 'table',
  )
}

export async function importHeaderMenus(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('01-header-footer-and-site-wide-details.json')
  const t = getTables(doc)[2]
  if (!t) return
  const valIdx = t.headers.length - 1
  const getVal = (prefix: string) => {
    const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
    if (!row || row.length <= valIdx) return undefined
    const v = row[valIdx].trim()
    if (deps.isKeepOrBlank(v) || deps.isMediaOrInstruction(v)) return undefined
    return v
  }

  const header = await payload.findGlobal({ slug: 'header', depth: 0, overrideAccess: true })
  const menu = [...(header.mainMenu || [])]
  const pairs: Array<[number, string, string]> = [
    [0, 'UAE Experiences — intro', 'UAE Experiences — links'],
    [1, 'International Holidays — intro', 'International Holidays — links'],
    [2, 'B2B & Corporate — intro', 'B2B & Corporate — links'],
  ]
  let changed = false

  for (const [idx, introKey, linksKey] of pairs) {
    const grp = menu[idx]
    if (!grp) continue
    const nextGrp = { ...grp }
    const newIntro = getVal(introKey)
    if (newIntro && deps.logChange(`global:header / mainMenu[${idx}].introText`, grp.introText, newIntro)) {
      nextGrp.introText = newIntro
      changed = true
    }
    const linkNameToPath: Record<string, string> = {
      dubai: '/uae-experiences/dubai',
      'abu dhabi': '/uae-experiences/abu-dhabi',
      sharjah: '/uae-experiences/sharjah',
      'ras al khaimah': '/uae-experiences/ras-al-khaimah',
      fujairah: '/uae-experiences/fujairah',
      'umm al quwain': '/uae-experiences/umm-al-quwain',
      'day trips': '/uae-experiences/day-trips',
      activities: '/uae-experiences/activities',
      'uae packages': '/uae-experiences/uae-packages',
      'attraction tickets': '/uae-experiences/attraction-tickets',
      'visa-friendly getaways': '/international-holidays/easy-visa-destinations',
      'easy visa destinations': '/international-holidays/easy-visa-destinations',
      'value escapes': '/international-holidays/budget-packages',
      'budget packages': '/international-holidays/budget-packages',
      'comfort holidays': '/international-holidays/midrange-packages',
      'midrange packages': '/international-holidays/midrange-packages',
      'luxury journeys': '/international-holidays/premium-packages',
      'premium packages': '/international-holidays/premium-packages',
      'cruise experiences': '/international-holidays/cruises',
      cruises: '/international-holidays/cruises',
      'bespoke itineraries': '/international-holidays/bespoke-itineraries',
      'destination management': '/b2b-corporate/dmc-services',
      'dmc services': '/b2b-corporate/dmc-services',
      transportation: '/b2b-corporate/transportation-services',
      'transportation services': '/b2b-corporate/transportation-services',
      'mice & events': '/b2b-corporate/mice',
      mice: '/b2b-corporate/mice',
      'visa services': '/b2b-corporate/visa-services',
      'corporate travel': '/b2b-corporate/corporate-travel',
    }
    const linksRaw = getVal(linksKey)
    if (linksRaw && Array.isArray(grp.dropdownLinks)) {
      const parts = linksRaw.split(/\n+/).map((s) => s.trim()).filter(Boolean)
      const parsedLinks: Array<{ name: string; shortLine: string; targetPath?: string }> = []
      for (let j = 0; j + 1 < parts.length; j += 2) {
        const name = parts[j]
        parsedLinks.push({
          name,
          shortLine: parts[j + 1],
          targetPath: linkNameToPath[name.toLowerCase()],
        })
      }
      if (parsedLinks.length > 0) {
        const nextLinks = grp.dropdownLinks.map((dl, j) => {
          const dlPath = dl.link?.internalPath || ''
          const upd =
            parsedLinks.find((p) => p.targetPath && p.targetPath === dlPath) ||
            parsedLinks.find((p) => p.name.toLowerCase() === (dl.name || '').toLowerCase())
          if (!upd) return dl
          let linkChanged = false
          const nextDl = { ...dl }
          if (upd.name && deps.logChange(`global:header / mainMenu[${idx}].dropdownLinks[${j}].name`, dl.name, upd.name)) {
            nextDl.name = upd.name
            linkChanged = true
          }
          if (upd.shortLine && deps.logChange(`global:header / mainMenu[${idx}].dropdownLinks[${j}].shortLine`, dl.shortLine, upd.shortLine)) {
            nextDl.shortLine = upd.shortLine
            linkChanged = true
          }
          if (linkChanged) changed = true
          return nextDl
        })
        nextGrp.dropdownLinks = nextLinks
      }
    }
    menu[idx] = nextGrp
  }

  if (!deps.dryRun && changed) {
    await payload.updateGlobal({
      slug: 'header',
      data: { mainMenu: menu },
      overrideAccess: true,
    })
  }
}

export async function importSectionOverviews(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('03-section-overview-pages.json')
  const tables = getTables(doc)
  const slugs = ['uae-experiences', 'international-holidays', 'b2b-corporate', 'about', 'resources']

  for (let i = 0; i < slugs.length; i++) {
    const slug = slugs[i]
    const t = tables[i]
    if (!t) continue
    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (deps.isKeepOrBlank(v) || deps.isMediaOrInstruction(v)) return undefined
      return v
    }

    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      limit: 10,
      draft: true,
      overrideAccess: true,
    })
    const page = res.docs.find((d) => !d.parent) || res.docs[0]
    if (!page || !page.layout) continue

    const titleVal = getVal('Page title')
    const introVal = getVal('Intro')
    const cardRows = t.rows
      .filter((r) => (r[0] || '').toLowerCase().startsWith('card:') && r.length > valIdx)
      .map((r) => {
        const key = r[0].replace(/^Card:\s*/i, '').trim()
        const raw = r[valIdx].trim()
        return { key, raw }
      })
      .filter((x) => !deps.isKeepOrBlank(x.raw) && !deps.isMediaOrInstruction(x.raw))
    let changed = false

    const nextLayout = page.layout.map((blk) => {
      if (blk.blockType === 'pageHero' || blk.blockType === 'plainHero') {
        const next = { ...blk }
        if (titleVal && deps.logChange(`pages / ${slug} / hero.title`, blk.title, titleVal)) {
          next.title = titleVal
          changed = true
        }
        if (introVal && deps.logChange(`pages / ${slug} / hero.lead`, blk.lead, introVal)) {
          next.lead = introVal
          changed = true
        }
        return next
      }
      if (blk.blockType === 'linkCards' && cardRows.length > 0 && Array.isArray(blk.cards)) {
        const nextCards = blk.cards.map((c, idx) => {
          const match =
            cardRows.find((cr) => cr.key.toLowerCase() === (c.title || '').toLowerCase()) ||
            cardRows[idx]
          if (!match) return c
          const cleaned = match.raw.replace(/\s*\n+\s*/g, ' ').trim()
          const sepMatch = cleaned.match(/^(.+?)\s+[—–-]\s+(.+)$/)
          const newTitle = sepMatch ? sepMatch[1].trim() : cleaned
          const newDesc = sepMatch ? sepMatch[2].trim() : ''
          const nextC = { ...c }
          if (newTitle && deps.logChange(`pages / ${slug} / linkCards[${idx}].title`, c.title, newTitle)) {
            nextC.title = newTitle
            changed = true
          }
          if (newDesc && deps.logChange(`pages / ${slug} / linkCards[${idx}].description`, c.description, newDesc)) {
            nextC.description = newDesc
            changed = true
          }
          return nextC
        })
        return { ...blk, cards: nextCards }
      }
      return blk
    })

    if (!deps.dryRun && changed) {
      await payload.update({
        collection: 'pages',
        id: page.id,
        data: { layout: nextLayout },
        draft: true,
        overrideAccess: true,
      })
    }
  }
}

export async function importPackages(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('06-multi-city-packages.json')
  const tables = getTables(doc)
  const existing = await payload.find({
    collection: 'packages',
    limit: 100,
    draft: true,
    overrideAccess: true,
  })
  const emiratesRes = await payload.find({ collection: 'emirates', limit: 20, overrideAccess: true })
  const emirateMap = new Map(emiratesRes.docs.map((e) => [e.name.toLowerCase(), e.id]))

  for (let i = 1; i < tables.length; i++) {
    const t = tables[i]
    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (deps.isKeepOrBlank(v) || deps.isMediaOrInstruction(v)) return undefined
      return v
    }

    const titleVal = getVal('Title')
    const prec = t.precedingText.trim()
    const targetSlug = prec.toLowerCase().startsWith('page:')
      ? (prec.split('/').pop() || '').trim()
      : deps.slugify(titleVal || 'urban-icon-and-culture')
    if (!targetSlug) continue

    const pkg = existing.docs.find((p) => p.slug === targetSlug)
    const daysAndStyle = getVal('Days and style')
    const daysRaw = daysAndStyle || getVal('Days')
    const styleRaw = daysAndStyle || getVal('Style')
    const routeRaw = getVal('Route')
    const introVal = getVal('Intro')
    const summaryVal = getVal('Summary')
    const incVal = getVal('Included')
    const shapedVal = getVal('Shaped around you')
    const priceVal = getVal('Price')

    const parsedRoute = routeRaw
      ? routeRaw
          .split(/[*,→>|]/)
          .map((s) => emirateMap.get(s.trim().toLowerCase()))
          .filter((id): id is number => typeof id === 'number')
      : undefined

    const parsedDays = daysRaw ? Number(daysRaw.match(/\d+/)?.[0]) : undefined
    const validStyles = ['Culture', 'Family', 'Desert', 'Adventure'] as const
    const parsedStyle = styleRaw
      ? validStyles.find((s) => styleRaw.toLowerCase().includes(s.toLowerCase()))
      : undefined

    const dayRows = t.rows.filter((r) => /^Day\s+\d+/i.test((r[0] || '').trim()))
    const parsedItinerary =
      dayRows.length > 0
        ? dayRows
            .map((r, idx) => {
              const v = (r[valIdx] || '').trim()
              if (deps.isKeepOrBlank(v)) return null
              const lines = v.split(/\n+/).map((l) => l.trim()).filter(Boolean)
              const dayTitle = lines[0] || `Day ${idx + 1}`
              const dayText = lines.slice(1).join(' ') || dayTitle
              return {
                place: `Day ${idx + 1}`,
                title: dayTitle.slice(0, 80),
                text: dayText,
              }
            })
            .filter((x): x is { place: string; title: string; text: string } => x !== null)
        : undefined

    const faqRows = t.rows.filter((r) => /^FAQ \d+/i.test((r[0] || '').trim()))
    const existingFaqs = Array.isArray(pkg?.faqs) ? pkg.faqs : []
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
      if (deps.isKeepOrBlank(ans) || deps.isMediaOrInstruction(ans)) {
        const curId = existingFaqObj ? existingFaqObj.id : existingFaqItem
        if (typeof curId === 'number') faqIds.push(curId)
        continue
      }
      if (existingFaqObj) {
        faqIds.push(existingFaqObj.id)
        if (deps.logChange(`faqs / ${targetSlug}-faq-${fIdx + 1} / answer`, 'existing', ans.slice(0, 60))) {
          if (!deps.dryRun) {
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
        const question = qRaw || `${titleVal || targetSlug} question ${fIdx + 1}`
        if (deps.logChange(`faqs / ${targetSlug}-faq-${fIdx + 1} / create`, 'none', question)) {
          faqsChanged = true
          if (!deps.dryRun) {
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

    if (pkg) {
      const updates: Record<string, unknown> = {}
      if (titleVal) {
        const s = deps.shorten(`Package(${pkg.slug}).title`, titleVal, 50)
        if (deps.logChange(`packages / ${pkg.slug} / title`, pkg.title, s)) updates.title = s
      }
      if (parsedDays && Number.isFinite(parsedDays) && deps.logChange(`packages / ${pkg.slug} / days`, pkg.days, parsedDays)) {
        updates.days = parsedDays
      }
      if (parsedStyle && deps.logChange(`packages / ${pkg.slug} / style`, pkg.style, parsedStyle)) {
        updates.style = parsedStyle
      }
      if (parsedRoute && parsedRoute.length > 0 && deps.logChange(`packages / ${pkg.slug} / route`, pkg.route?.length, parsedRoute.length)) {
        updates.route = parsedRoute
      }
      if (introVal) {
        const s = deps.shorten(`Package(${pkg.slug}).intro`, introVal, 90)
        if (deps.logChange(`packages / ${pkg.slug} / intro`, pkg.intro, s)) updates.intro = s
      }
      if (summaryVal && deps.logChange(`packages / ${pkg.slug} / summary`, pkg.summary, summaryVal)) {
        updates.summary = summaryVal
      }
      if (parsedItinerary && parsedItinerary.length > 0 && deps.logChange(`packages / ${pkg.slug} / itinerary`, pkg.itinerary?.length, parsedItinerary.length)) {
        updates.itinerary = parsedItinerary
      }
      if (incVal) {
        const items = deps.splitListItems(incVal, `Package(${pkg.slug}).included`, 80)
        if (items.length > 0 && deps.logChange(`packages / ${pkg.slug} / included`, pkg.included?.length, items.length)) {
          updates.included = items
        }
      }
      if (shapedVal) {
        const items = deps.splitListItems(shapedVal, `Package(${pkg.slug}).shapedAroundYou`, 80)
        if (items.length > 0 && deps.logChange(`packages / ${pkg.slug} / shapedAroundYou`, pkg.shapedAroundYou?.length, items.length)) {
          updates.shapedAroundYou = items
        }
      }
      if (priceVal) {
        const p = deps.parsePrice(priceVal)
        if (deps.logChange(`packages / ${pkg.slug} / price`, pkg.price, p)) updates.price = p
      }
      if (faqsChanged && faqIds.length > 0) {
        updates.faqs = faqIds
      }

      if (!deps.dryRun && Object.keys(updates).length > 0) {
        await payload.update({
          collection: 'packages',
          id: pkg.id,
          data: updates,
          draft: true,
          overrideAccess: true,
        })
      }
    } else if (titleVal || introVal) {
      const newTitle = deps.shorten(`Package(${targetSlug}).title`, titleVal || targetSlug, 50)
      deps.logChange(`packages / ${targetSlug} / create`, 'none', newTitle)
      if (!deps.dryRun) {
        await payload.create({
          collection: 'packages',
          data: {
            title: newTitle,
            slug: targetSlug,
            days: parsedDays || 4,
            style: parsedStyle || 'Culture',
            route: parsedRoute && parsedRoute.length > 0 ? parsedRoute : undefined,
            intro: deps.shorten(`Package(${targetSlug}).intro`, introVal || newTitle, 90),
            summary: summaryVal || undefined,
            itinerary: parsedItinerary || [],
            included: incVal ? deps.splitListItems(incVal, `Package(${targetSlug}).included`, 80) : [],
            shapedAroundYou: shapedVal ? deps.splitListItems(shapedVal, `Package(${targetSlug}).shapedAroundYou`, 80) : [],
            price: priceVal ? deps.parsePrice(priceVal) : { priceType: 'onRequest' },
            faqs: faqIds.length > 0 ? faqIds : undefined,
            _status: 'draft',
          },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }
}

export async function importTickets(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('07-attraction-tickets.json')
  const tables = getTables(doc)
  const existing = await payload.find({
    collection: 'tickets',
    limit: 100,
    draft: true,
    overrideAccess: true,
  })
  const emiratesRes = await payload.find({ collection: 'emirates', limit: 20, overrideAccess: true })
  const emirateMap = new Map(emiratesRes.docs.map((e) => [e.name.toLowerCase(), e.id]))
  const dubaiId = emirateMap.get('dubai')
  if (!dubaiId) return

  for (let i = 1; i < tables.length; i++) {
    const t = tables[i]
    if (t.rows.length === 1 && (t.rows[0][0] || '').toLowerCase().includes('additional attractions')) {
      continue
    }
    const valIdx = t.headers.length - 1
    const getVal = (prefix: string) => {
      const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
      if (!row || row.length <= valIdx) return undefined
      const v = row[valIdx].trim()
      if (deps.isKeepOrBlank(v) || deps.isMediaOrInstruction(v)) return undefined
      return v
    }

    const rawNameVal = getVal('Name')
    const nameVal = rawNameVal === 'Al Ain Zoo Abu' ? 'Al Ain Zoo' : rawNameVal
    const headingName = t.precedingText.replace(/^Ticket \d+:\s*/i, '').trim()
    const headingSlug = deps.slugify(headingName)
    const targetSlug = deps.slugify(nameVal || headingName)
    const ticket = existing.docs.find(
      (d) =>
        d.slug === headingSlug ||
        d.name.toLowerCase() === headingName.toLowerCase() ||
        (nameVal ? d.slug === targetSlug || d.name.toLowerCase() === nameVal.toLowerCase() : false),
    )

    const emirateRaw = getVal('Emirate')
    const emirateId = (emirateRaw && emirateMap.get(emirateRaw.toLowerCase())) || dubaiId
    const incVal = getVal('What’s included') || getVal("What's included")
    const typesVal = getVal('Ticket types')
    const priceVal = getVal('Price')

    const parsedTypes = typesVal
      ? typesVal
          .split(/\n+/)
          .map((l) => deps.cleanText(l))
          .filter(Boolean)
          .map((line, idx) => {
            const [n, ...rest] = line.split(/[:—-]/)
            return {
              name: deps.shorten(`Ticket(${targetSlug}).ticketTypes[${idx}]`, n.trim(), 50),
              description: rest.join(' ').trim() || undefined,
            }
          })
      : undefined

    if (ticket) {
      const updates: Record<string, unknown> = {}
      if (nameVal) {
        const s = deps.shorten(`Ticket(${ticket.slug}).name`, nameVal, 50)
        if (deps.logChange(`tickets / ${ticket.slug} / name`, ticket.name, s)) updates.name = s
      }
      if (incVal) {
        const items = deps.splitListItems(incVal, `Ticket(${ticket.slug}).whatsIncluded`, 80)
        if (items.length > 0 && deps.logChange(`tickets / ${ticket.slug} / whatsIncluded`, ticket.whatsIncluded?.length, items.length)) {
          updates.whatsIncluded = items
        }
      }
      if (parsedTypes && parsedTypes.length > 0 && deps.logChange(`tickets / ${ticket.slug} / ticketTypes`, ticket.ticketTypes?.length, parsedTypes.length)) {
        updates.ticketTypes = parsedTypes
      }
      if (priceVal) {
        const p = deps.parsePrice(priceVal)
        if (deps.logChange(`tickets / ${ticket.slug} / price`, ticket.price, p)) updates.price = p
      }
      if (!deps.dryRun && Object.keys(updates).length > 0) {
        await payload.update({
          collection: 'tickets',
          id: ticket.id,
          data: updates,
          draft: true,
          overrideAccess: true,
        })
      }
    } else if (nameVal || headingName) {
      const newName = deps.shorten(`Ticket(${targetSlug}).name`, nameVal || headingName, 50)
      deps.logChange(`tickets / ${targetSlug} / create`, 'none', newName)
      if (!deps.dryRun) {
        await payload.create({
          collection: 'tickets',
          data: {
            name: newName,
            slug: targetSlug,
            emirate: emirateId,
            whatsIncluded: incVal ? deps.splitListItems(incVal, `Ticket(${targetSlug}).whatsIncluded`, 80) : [],
            ticketTypes: parsedTypes || [],
            price: priceVal ? deps.parsePrice(priceVal) : { priceType: 'onRequest' },
            _status: 'draft',
          },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }
}

export async function importDestinations(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('08-international-holidays.json')
  const tables = getTables(doc)
  const styleSlugs = [
    'easy-visa-destinations',
    'budget-packages',
    'midrange-packages',
    'premium-packages',
    'cruises',
  ]
  const regionMap: Record<
    string,
    | 'Middle East & Gulf'
    | 'Caucasus & Central Asia'
    | 'Europe & Mediterranean'
    | 'Asia'
    | 'Indian Ocean'
    | 'Africa'
    | 'Americas'
  > = {
    europe: 'Europe & Mediterranean',
    scandinavia: 'Europe & Mediterranean',
    asia: 'Asia',
    africa: 'Africa',
    americas: 'Americas',
    'middle east': 'Middle East & Gulf',
  }

  for (let sIdx = 0; sIdx < styleSlugs.length; sIdx++) {
    const styleSlug = styleSlugs[sIdx]
    const t = tables[sIdx]
    if (!t) continue
    const valIdx = t.headers.length - 1

    const styleRes = await payload.find({
      collection: 'holidayStyles',
      where: { slug: { equals: styleSlug } },
      limit: 1,
      depth: 0,
      draft: true,
      overrideAccess: true,
    })
    const styleDoc = styleRes.docs[0]
    const linkedDestIds: number[] = []

    for (const r of t.rows) {
      if (r.length <= valIdx) continue
      const label = (r[0] || '').trim()
      if (!label.toLowerCase().startsWith('destination:')) continue
      const val = r[valIdx].trim()
      if (deps.isKeepOrBlank(val) || deps.isMediaOrInstruction(val)) continue

      const destTitleRaw = label.replace(/^Destination:\s*/i, '').trim()
      const regionMatch = destTitleRaw.match(/\(([^)]+)\)/)
      const destNameRaw = destTitleRaw.replace(/\s*\([^)]+\)\s*$/, '').trim()
      const name = deps.shorten(`Destination(${destNameRaw}-${styleSlug}).name`, destNameRaw, 50)
      const slug = deps.slugify(`${name}-${styleSlug}`)
      const regionKey = regionMatch?.[1]?.toLowerCase() || ''
      const region = regionMap[regionKey]

      const cleanVal = val.replace(/\nImage:[\s\S]*$/i, '').trim()
      const lengthMatch = cleanVal.match(/(\d+(?:\s*to\s*\d+)?\s*(?:Days|Nights))/i)
      const tripLength = lengthMatch?.[1]
        ? deps.shorten(`Destination(${slug}).tripLength`, lengthMatch[1], 40)
        : undefined

      const shortMatch = cleanVal.match(/Short Description:\s*([^\n]+)/i)
      const seasonMatch = cleanVal.match(/(?:Best Season|Sailing dates):\s*([^\n]+)/i)
      const priceMatch = cleanVal.match(/(?:Price|Starting from)\s*:?\s*([^\n]+)/i)
      const visaMatch = cleanVal.match(/Visa(?:\s*Note)?:\s*([^\n]+)/i)
      const incMatch = cleanVal.match(/What's Included:\s*([\s\S]*?)(?:Best Season|Visa|Price|$)/i)
      const portsMatch = cleanVal.match(/Key ports of call:\s*([^\n]+)/i)

      const isCruise = styleSlug === 'cruises'
      const rawDesc = isCruise
        ? portsMatch?.[1]
          ? `${tripLength ? `${tripLength} sailing` : 'Cruise'} calling at ${portsMatch[1].trim()}.`
          : destNameRaw
        : shortMatch?.[1]?.trim() || cleanVal
      const fullDesc = isCruise && portsMatch?.[1]
        ? `Key ports of call: ${portsMatch[1].trim()}`
        : rawDesc
      const shortDescription = deps.shorten(`Destination(${slug}).shortDescription`, rawDesc, 90)

      const bestSeason = seasonMatch?.[1]
        ? deps.shorten(`Destination(${slug}).bestSeason`, seasonMatch[1].replace(/[()]/g, ''), 40)
        : undefined
      const visaNote = visaMatch?.[1]
        ? deps.shorten(`Destination(${slug}).visaNote`, visaMatch[1], 40)
        : undefined
      const price = priceMatch?.[1] ? deps.parsePrice(priceMatch[1]) : undefined
      const included = incMatch?.[1]
        ? deps.splitListItems(incMatch[1], `Destination(${slug}).included`, 80)
        : portsMatch?.[1]
          ? deps.splitListItems(portsMatch[1].replace(/,\s*/g, '\n'), `Destination(${slug}).included`, 80)
          : []
      const longDescription = fullDesc

      const existing = await payload.find({
        collection: 'destinations',
        where: { slug: { equals: slug } },
        limit: 1,
        draft: true,
        overrideAccess: true,
      })

      if (existing.docs[0]) {
        const cur = existing.docs[0]
        linkedDestIds.push(cur.id)
        const updates: Record<string, unknown> = {}
        if (deps.logChange(`destinations / ${slug} / shortDescription`, cur.shortDescription, shortDescription)) {
          updates.shortDescription = shortDescription
        }
        if (deps.logChange(`destinations / ${slug} / longDescription`, cur.longDescription, longDescription)) {
          updates.longDescription = longDescription
        }
        if (tripLength && deps.logChange(`destinations / ${slug} / tripLength`, cur.tripLength, tripLength)) {
          updates.tripLength = tripLength
        }
        if (bestSeason && deps.logChange(`destinations / ${slug} / bestSeason`, cur.bestSeason, bestSeason)) {
          updates.bestSeason = bestSeason
        }
        if (visaNote && deps.logChange(`destinations / ${slug} / visaNote`, cur.visaNote, visaNote)) {
          updates.visaNote = visaNote
        }
        if (region && deps.logChange(`destinations / ${slug} / region`, cur.region, region)) {
          updates.region = region
        }
        if (included.length > 0 && deps.logChange(`destinations / ${slug} / included`, cur.included?.length, included.length)) {
          updates.included = included
        }
        if (price && deps.logChange(`destinations / ${slug} / price`, cur.price, price)) {
          updates.price = price
        }
        if (!deps.dryRun && Object.keys(updates).length > 0) {
          await payload.update({
            collection: 'destinations',
            id: cur.id,
            data: updates,
            draft: true,
            overrideAccess: true,
          })
        }
      } else {
        deps.logChange(`destinations / ${slug} / create`, 'none', name)
        if (!deps.dryRun) {
          const created = await payload.create({
            collection: 'destinations',
            data: {
              name,
              slug,
              shortDescription,
              longDescription,
              tripLength,
              bestSeason,
              visaNote,
              region,
              included,
              price: price || { priceType: 'onRequest' },
              _status: 'draft',
            },
            draft: true,
            overrideAccess: true,
          })
          linkedDestIds.push(created.id)
        }
      }
    }

    if (styleDoc && linkedDestIds.length > 0) {
      const existingIds = Array.isArray(styleDoc.destinations)
        ? styleDoc.destinations.map((d) => (typeof d === 'object' && d ? d.id : d)).filter((x): x is number => typeof x === 'number')
        : []
      const merged = Array.from(new Set([...existingIds, ...linkedDestIds]))
      if (deps.logChange(`holidayStyles / ${styleSlug} / destinations`, existingIds.length, merged.length)) {
        if (!deps.dryRun) {
          await payload.update({
            collection: 'holidayStyles',
            id: styleDoc.id,
            data: { destinations: merged },
            draft: true,
            overrideAccess: true,
          })
        }
      }
    }
  }
}

export async function importHomepage(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('02-homepage.json')
  const tables = getTables(doc)
  const res = await payload.find({
    collection: 'pages',
    where: { isHomepage: { equals: true } },
    limit: 1,
    draft: true,
    overrideAccess: true,
  })
  const hp = res.docs[0]
  if (!hp || !hp.layout) return

  const getVal = (tIdx: number, prefix: string) => {
    const t = tables[tIdx]
    if (!t) return undefined
    const valIdx = t.headers.length - 1
    const row = t.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
    if (!row || row.length <= valIdx) return undefined
    const v = row[valIdx].trim()
    if (deps.isKeepOrBlank(v) || deps.isMediaOrInstruction(v)) return undefined
    return v
  }

  let changed = false
  const nextLayout = hp.layout.map((blk) => {
    if (blk.blockType === 'heroSlider' && Array.isArray(blk.slides) && blk.slides[0]) {
      const loc = getVal(0, 'Slide 1 — location label')
      const head = getVal(0, 'Slide 1 — headline')
      if (loc && head && blk.slides[0].locationLabel !== loc) {
        const newSlide = {
          locationLabel: loc,
          headline: head,
          video: blk.slides[0].video,
          fallbackImage: blk.slides[0].fallbackImage,
        }
        if (deps.logChange('pages / homepage / heroSlider.slides[0] (prepend)', blk.slides[0].locationLabel, loc)) {
          changed = true
          return { ...blk, slides: [newSlide, ...blk.slides] }
        }
      }
    }
    if (blk.blockType === 'thingsToDo') {
      const eyebrow = getVal(2, 'Small label')
      const intro = getVal(2, 'Intro')
      const next = { ...blk }
      if (eyebrow && deps.logChange('pages / homepage / thingsToDo.eyebrow', blk.eyebrow, eyebrow)) {
        next.eyebrow = eyebrow
        changed = true
      }
      if (intro && deps.logChange('pages / homepage / thingsToDo.intro', blk.intro, intro)) {
        next.intro = intro
        changed = true
      }
      return next
    }
    if (blk.blockType === 'adventuresRail') {
      const eyebrow = getVal(4, 'Small label')
      const intro = getVal(4, 'Intro')
      const next = { ...blk }
      if (eyebrow && deps.logChange('pages / homepage / adventuresRail.eyebrow', blk.eyebrow, eyebrow)) {
        next.eyebrow = eyebrow
        changed = true
      }
      if (intro && deps.logChange('pages / homepage / adventuresRail.intro', blk.intro, intro)) {
        next.intro = intro
        changed = true
      }
      return next
    }
    if (blk.blockType === 'holidayStylesFilter') {
      const eyebrow = getVal(5, 'Small label')
      const intro = getVal(5, 'Intro')
      const next = { ...blk }
      if (eyebrow && deps.logChange('pages / homepage / holidayStylesFilter.eyebrow', blk.eyebrow, eyebrow)) {
        next.eyebrow = eyebrow
        changed = true
      }
      if (intro && deps.logChange('pages / homepage / holidayStylesFilter.intro', blk.intro, intro)) {
        next.intro = intro
        changed = true
      }
      return next
    }
    if (blk.blockType === 'statement') {
      const stmt = getVal(7, 'Statement')
      const hi = getVal(7, 'Highlighted words')
      const next = { ...blk }
      if (stmt && hi && stmt.includes(hi)) {
        const idx = stmt.indexOf(hi)
        const prefix = stmt.slice(0, idx).trim()
        const suffix = stmt.slice(idx + hi.length).trim()
        if (deps.logChange('pages / homepage / statement.prefixText', blk.prefixText, prefix)) {
          next.prefixText = prefix
          changed = true
        }
        if (deps.logChange('pages / homepage / statement.highlightedPhrase', blk.highlightedPhrase, hi)) {
          next.highlightedPhrase = hi
          changed = true
        }
        if (deps.logChange('pages / homepage / statement.suffixText', blk.suffixText, suffix)) {
          next.suffixText = suffix
          changed = true
        }
      } else if (hi && deps.logChange('pages / homepage / statement.highlightedPhrase', blk.highlightedPhrase, hi)) {
        next.highlightedPhrase = hi
        changed = true
      }
      return next
    }
    if (blk.blockType === 'emiratesRail') {
      const intro = getVal(8, 'Intro')
      if (intro && deps.logChange('pages / homepage / emiratesRail.intro', blk.intro, intro)) {
        changed = true
        return { ...blk, intro }
      }
    }
    return blk
  })

  if (!deps.dryRun && changed) {
    await payload.update({
      collection: 'pages',
      id: hp.id,
      data: { layout: nextLayout },
      draft: true,
      overrideAccess: true,
    })
  }
}

export async function importAboutAndContact(payload: Payload, deps: HelpersDeps) {
  // Form 10: why-ab-tours & company-profile
  const f10 = deps.loadParsed('10-about-us-pages.json')
  const t10 = getTables(f10)

  const cpTable = t10[0]
  if (cpTable) {
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'company-profile' } },
      limit: 1,
      draft: true,
      overrideAccess: true,
    })
    const doc = res.docs[0]
    if (doc && doc.layout) {
      const valIdx = cpTable.headers.length - 1
      const getVal = (prefix: string) => {
        const row = cpTable.rows.find((r) => (r[0] || '').toLowerCase().startsWith(prefix.toLowerCase()))
        if (!row || row.length <= valIdx) return undefined
        const v = row[valIdx].trim()
        if (deps.isKeepOrBlank(v) || deps.isMediaOrInstruction(v)) return undefined
        return v
      }
      const introLine = getVal('Intro line')
      const p1 = getVal('Who we are — paragraph 1')
      const p2 = getVal('Who we are — paragraph 2')
      const founded = getVal('Founded')
      const licences = getVal('Licences')
      const abGroupCard = getVal('AB Group card')

      let changed = false
      const nextLayout = doc.layout
        .filter((blk) => {
          // Remove PDF button/richText if it's only a profile PDF link
          if (blk.blockType === 'richText' && JSON.stringify(blk).toLowerCase().includes('profile pdf')) {
            changed = true
            return false
          }
          return true
        })
        .map((blk) => {
          if ((blk.blockType === 'pageHero' || blk.blockType === 'plainHero') && introLine && blk.lead !== introLine) {
            if (deps.logChange('pages / company-profile / hero.lead', blk.lead, introLine)) changed = true
            return { ...blk, lead: introLine }
          }
          if (blk.blockType === 'editorialTextImage') {
            const nextBlk = { ...blk }
            if (p1 || p2) {
              const paras = [p1, p2].filter((x): x is string => Boolean(x))
              if (deps.logChange('pages / company-profile / editorialTextImage.body', 'existing', paras[0])) changed = true
              nextBlk.body = paragraphsToLexical(paras)
            }
            if (blk.buttonLabel) {
              if (deps.logChange('pages / company-profile / editorialTextImage.buttonLabel', blk.buttonLabel, 'removed')) changed = true
              nextBlk.buttonLabel = null
              nextBlk.buttonLink = undefined
            }
            return nextBlk
          }
          if (blk.blockType === 'keyFacts' && Array.isArray(blk.facts)) {
            const nextFacts = blk.facts.map((f) => {
              if (f.label === 'Founded' && founded && f.value !== founded) {
                if (deps.logChange('pages / company-profile / keyFacts.Founded', f.value, founded)) changed = true
                return { ...f, value: founded }
              }
              if (f.label === 'Licences' && licences && f.value !== licences) {
                if (deps.logChange('pages / company-profile / keyFacts.Licences', f.value, licences)) changed = true
                return { ...f, value: licences }
              }
              if (f.label === 'Team size' || f.label === 'Team') {
                if (deps.logChange('pages / company-profile / keyFacts.Team', `${f.label}: ${f.value}`, 'Location: Dubai, UAE')) changed = true
                return { ...f, label: 'Location', value: 'Dubai, UAE' }
              }
              return f
            })
            return { ...blk, facts: nextFacts }
          }
          if (blk.blockType === 'linkCards' && abGroupCard && Array.isArray(blk.cards)) {
            const nextCards = blk.cards.map((c) => {
              if (c.title === 'AB Group' && c.description !== abGroupCard) {
                if (deps.logChange('pages / company-profile / linkCards.AB Group', c.description, abGroupCard)) changed = true
                return { ...c, description: abGroupCard }
              }
              return c
            })
            return { ...blk, cards: nextCards }
          }
          return blk
        })

      if (!deps.dryRun && changed) {
        await payload.update({
          collection: 'pages',
          id: doc.id,
          data: { layout: nextLayout },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }

  const whyTable = t10[1]
  if (whyTable) {
    const res = await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'why-ab-tours' } },
      limit: 1,
      draft: true,
      overrideAccess: true,
    })
    const doc = res.docs[0]
    if (doc && doc.layout) {
      const valIdx = whyTable.headers.length - 1
      const reasons = whyTable.rows
        .map((r) => (r[valIdx] || '').trim())
        .filter((v) => !deps.isKeepOrBlank(v) && !deps.isMediaOrInstruction(v))
      if (reasons.length > 0) {
        let changed = false
        const nextLayout = doc.layout.map((blk) => {
          if (blk.blockType === 'numberedCards' && Array.isArray(blk.cards)) {
            const nextCards = blk.cards.map((c, idx) => {
              const r = reasons[idx]
              if (!r) return c
              const [tPart, ...dPart] = r.split(/[—–]/)
              const title = tPart?.trim() || c.title
              const description = dPart.join('—').trim() || c.description
              const nextC = { ...c }
              if (deps.logChange(`pages / why-ab-tours / numberedCards[${idx}].title`, c.title, title)) {
                nextC.title = title
                changed = true
              }
              if (deps.logChange(`pages / why-ab-tours / numberedCards[${idx}].description`, c.description, description)) {
                nextC.description = description
                changed = true
              }
              return nextC
            })
            return { ...blk, cards: nextCards }
          }
          return blk
        })
        if (!deps.dryRun && changed) {
          await payload.update({
            collection: 'pages',
            id: doc.id,
            data: { layout: nextLayout },
            draft: true,
            overrideAccess: true,
          })
        }
      }
    }
  }

  // Form 12: request-a-quote step headings & thank-you line
  const f12 = deps.loadParsed('12-contact-pages-and-forms.json')
  const t12 = getTables(f12)
  const tyTable = t12[4]
  const tyRow = tyTable?.rows[0]
  const tyVal = tyRow?.[tyTable.headers.length - 1]?.trim()
  if (tyVal && !deps.isKeepOrBlank(tyVal)) {
    const fsDoc = await payload.findGlobal({
      slug: 'form-settings',
      draft: true,
      overrideAccess: true,
    })
    if (deps.logChange('form-settings / thankYouText', fsDoc.thankYouText, tyVal)) {
      if (!deps.dryRun) {
        await payload.updateGlobal({
          slug: 'form-settings',
          data: { thankYouText: tyVal },
          draft: true,
          overrideAccess: true,
        })
      }
    }
  }
}
