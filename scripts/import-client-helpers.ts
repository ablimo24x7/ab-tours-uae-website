import type { Payload } from 'payload'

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

function getTables(doc: ReturnType<HelpersDeps['loadParsed']>) {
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

export async function importPackages(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('06-multi-city-packages.json')
  const tables = getTables(doc)
  const existing = await payload.find({
    collection: 'packages',
    limit: 100,
    draft: true,
    overrideAccess: true,
  })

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

    const pkg = existing.docs[i - 1]
    if (!pkg) continue

    const updates: Record<string, unknown> = {}
    const titleVal = getVal('Title')
    if (titleVal) {
      const s = deps.shorten(`Package(${pkg.slug}).title`, titleVal, 50)
      if (deps.logChange(`packages / ${pkg.slug} / title`, pkg.title, s)) updates.title = s
    }
    const introVal = getVal('Intro')
    if (introVal) {
      const s = deps.shorten(`Package(${pkg.slug}).intro`, introVal, 90)
      if (deps.logChange(`packages / ${pkg.slug} / intro`, pkg.intro, s)) updates.intro = s
    }
    const summaryVal = getVal('Summary')
    if (summaryVal && deps.logChange(`packages / ${pkg.slug} / summary`, pkg.summary, summaryVal)) {
      updates.summary = summaryVal
    }
    const incVal = getVal('Included')
    if (incVal) {
      const items = deps.splitListItems(incVal, `Package(${pkg.slug}).included`, 80)
      if (items.length > 0 && deps.logChange(`packages / ${pkg.slug} / included`, pkg.included?.length, items.length)) {
        updates.included = items
      }
    }
    const shapedVal = getVal('Shaped around you')
    if (shapedVal) {
      const items = deps.splitListItems(shapedVal, `Package(${pkg.slug}).shapedAroundYou`, 80)
      if (items.length > 0 && deps.logChange(`packages / ${pkg.slug} / shapedAroundYou`, pkg.shapedAroundYou?.length, items.length)) {
        updates.shapedAroundYou = items
      }
    }
    const priceVal = getVal('Price')
    if (priceVal) {
      const p = deps.parsePrice(priceVal)
      if (deps.logChange(`packages / ${pkg.slug} / price`, pkg.price, p)) updates.price = p
    }

    if (!deps.dryRun && Object.keys(updates).length > 0) {
      await payload.update({
        collection: 'packages',
        id: pkg.id,
        data: { ...updates, _status: 'draft' },
        draft: true,
        overrideAccess: true,
      })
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

    const nameVal = getVal('Name')
    const headingName = t.precedingText.replace(/^Ticket \d+:\s*/i, '').trim()
    const matchName = (nameVal || headingName).toLowerCase()
    const ticket =
      existing.docs.find((d) => d.name.toLowerCase() === matchName) || existing.docs[i - 1]
    if (!ticket) continue

    const updates: Record<string, unknown> = {}
    if (nameVal) {
      const s = deps.shorten(`Ticket(${ticket.slug}).name`, nameVal, 50)
      if (deps.logChange(`tickets / ${ticket.slug} / name`, ticket.name, s)) updates.name = s
    }
    const incVal = getVal('What’s included') || getVal("What's included")
    if (incVal) {
      const items = deps.splitListItems(incVal, `Ticket(${ticket.slug}).whatsIncluded`, 80)
      if (items.length > 0 && deps.logChange(`tickets / ${ticket.slug} / whatsIncluded`, ticket.whatsIncluded?.length, items.length)) {
        updates.whatsIncluded = items
      }
    }
    const typesVal = getVal('Ticket types')
    if (typesVal) {
      const types = typesVal
        .split(/\n+/)
        .map((l) => deps.cleanText(l))
        .filter(Boolean)
        .map((line, idx) => {
          const [n, ...rest] = line.split(/[:—-]/)
          return {
            name: deps.shorten(`Ticket(${ticket.slug}).ticketTypes[${idx}]`, n.trim(), 50),
            description: rest.join(' ').trim() || undefined,
          }
        })
      if (types.length > 0 && deps.logChange(`tickets / ${ticket.slug} / ticketTypes`, ticket.ticketTypes?.length, types.length)) {
        updates.ticketTypes = types
      }
    }
    const priceVal = getVal('Price')
    if (priceVal) {
      const p = deps.parsePrice(priceVal)
      if (deps.logChange(`tickets / ${ticket.slug} / price`, ticket.price, p)) updates.price = p
    }

    if (!deps.dryRun && Object.keys(updates).length > 0) {
      await payload.update({
        collection: 'tickets',
        id: ticket.id,
        data: { ...updates, _status: 'draft' },
        draft: true,
        overrideAccess: true,
      })
    }
  }
}

export async function importDestinations(payload: Payload, deps: HelpersDeps) {
  const doc = deps.loadParsed('08-international-holidays.json')
  const tables = getTables(doc)
  const regionMap: Record<string, 'Middle East & Gulf' | 'Caucasus & Central Asia' | 'Europe & Mediterranean' | 'Asia' | 'Indian Ocean' | 'Africa' | 'Americas'> = {
    europe: 'Europe & Mediterranean',
    scandinavia: 'Europe & Mediterranean',
    asia: 'Asia',
    africa: 'Africa',
    americas: 'Americas',
    'middle east': 'Middle East & Gulf',
  }

  for (const t of tables) {
    const valIdx = t.headers.length - 1
    for (const r of t.rows) {
      if (r.length <= valIdx) continue
      const label = (r[0] || '').trim()
      if (!label.toLowerCase().startsWith('destination:')) continue
      const val = r[valIdx].trim()
      if (deps.isKeepOrBlank(val) || deps.isMediaOrInstruction(val)) continue

      const destTitleRaw = label.replace(/^Destination:\s*/i, '').trim()
      const regionMatch = destTitleRaw.match(/\(([^)]+)\)/)
      const destNameRaw = destTitleRaw.replace(/\s*\([^)]+\)\s*$/, '').trim()
      const name = deps.shorten(`Destination(${destNameRaw}).name`, destNameRaw, 50)
      const slug = deps.slugify(name)
      const regionKey = regionMatch?.[1]?.toLowerCase() || ''
      const region = regionMap[regionKey]

      const shortMatch = val.match(/Short Description:\s*([^\n]+)/i)
      const seasonMatch = val.match(/Best Season:\s*([^\n]+)/i)
      const priceMatch = val.match(/(?:Price|Starting from)\s*:?\s*([^\n]+)/i)
      const visaMatch = val.match(/Visa(?:\s*Note)?:\s*([^\n]+)/i)

      const shortDescription = shortMatch?.[1]
        ? deps.shorten(`Destination(${slug}).shortDescription`, shortMatch[1], 90)
        : deps.shorten(`Destination(${slug}).shortDescription`, val.split('\n')[0] || name, 90)
      const bestSeason = seasonMatch?.[1]
        ? deps.shorten(`Destination(${slug}).bestSeason`, seasonMatch[1], 40)
        : undefined
      const visaNote = visaMatch?.[1]
        ? deps.shorten(`Destination(${slug}).visaNote`, visaMatch[1], 40)
        : undefined
      const price = priceMatch?.[1] ? deps.parsePrice(priceMatch[1]) : undefined

      const existing = await payload.find({
        collection: 'destinations',
        where: { slug: { equals: slug } },
        limit: 1,
        draft: true,
        overrideAccess: true,
      })

      if (existing.docs[0]) {
        const cur = existing.docs[0]
        const updates: Record<string, unknown> = {}
        if (deps.logChange(`destinations / ${slug} / shortDescription`, cur.shortDescription, shortDescription)) {
          updates.shortDescription = shortDescription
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
        if (price && deps.logChange(`destinations / ${slug} / price`, cur.price, price)) {
          updates.price = price
        }
        if (!deps.dryRun && Object.keys(updates).length > 0) {
          await payload.update({
            collection: 'destinations',
            id: cur.id,
            data: { ...updates, _status: 'draft' },
            draft: true,
            overrideAccess: true,
          })
        }
      } else {
        deps.logChange(`destinations / ${slug} / create`, 'none', name)
        if (!deps.dryRun) {
          await payload.create({
            collection: 'destinations',
            data: {
              name,
              slug,
              shortDescription,
              bestSeason,
              visaNote,
              region,
              price: price || { priceType: 'onRequest' },
              _status: 'draft',
            },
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
      if (loc || head) {
        const slides = [...blk.slides]
        const s0 = { ...slides[0] }
        if (loc && deps.logChange('pages / homepage / heroSlider.slides[0].locationLabel', s0.locationLabel, loc)) {
          s0.locationLabel = loc
          changed = true
        }
        if (head && deps.logChange('pages / homepage / heroSlider.slides[0].headline', s0.headline, head)) {
          s0.headline = head
          changed = true
        }
        slides[0] = s0
        return { ...blk, slides }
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
      data: { layout: nextLayout, _status: 'draft' },
      draft: true,
      overrideAccess: true,
    })
  }
}
