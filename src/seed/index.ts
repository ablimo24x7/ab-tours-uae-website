import 'dotenv/config'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import config from '@payload-config'
import { getPayload, type CollectionSlug, type Payload } from 'payload'
import {
  ACTIVITY_DISTINCT_IMAGES,
  PACKAGE_DISTINCT_IMAGES,
  TICKET_DISTINCT_IMAGES,
} from './distinctImageMap'
import { seedActivities } from '@/content/static/activities'
import { adventures } from '@/content/static/adventures'
import { b2bServices } from '@/content/static/b2bServices'
import { blogPosts } from '@/content/static/blogPosts'
import { dayTrips } from '@/content/static/dayTrips'
import { destinations } from '@/content/static/destinations'
import { emirates } from '@/content/static/emirates'
import { faqGroups } from '@/content/static/faqs'
import { guides } from '@/content/static/guides'
import { holidayStyles } from '@/content/static/holidayStyles'
import { IMG, img } from '@/content/static/media'
import { packages } from '@/content/static/packages'
import { partners } from '@/content/static/partners'
import { siteData } from '@/content/static/site'
import { testimonials } from '@/content/static/testimonials'
import { tickets } from '@/content/static/tickets'
import { createMediaSeeder } from './mediaHelper'
import { seedPages } from './pages'
import { paragraphsToLexical } from './richText'

function toCmsPrice(p: {
  priceType: 'from_aed' | 'on_request'
  amountAED?: number
  unit?: string
}) {
  return {
    priceType: p.priceType === 'from_aed' ? ('from' as const) : ('onRequest' as const),
    amountAED: p.amountAED,
    priceNote: p.unit,
  }
}

interface CollectionSyncStats {
  create: number
  update: number
  delete: number
  deleteKeys: string[]
}

interface SeedContext {
  dryRun: boolean
  syncContent: boolean
  stats: Map<CollectionSlug, CollectionSyncStats>
  seededKeys: Map<CollectionSlug, Set<string>>
}

const SYNC_COLLECTIONS: Array<{ collection: CollectionSlug; keyField: string }> = [
  { collection: 'pages', keyField: 'slug' },
  { collection: 'dayTrips', keyField: 'slug' },
  { collection: 'packages', keyField: 'slug' },
  { collection: 'activities', keyField: 'slug' },
  { collection: 'tickets', keyField: 'slug' },
  { collection: 'emirates', keyField: 'slug' },
  { collection: 'holidayStyles', keyField: 'slug' },
  { collection: 'destinations', keyField: 'slug' },
  { collection: 'b2bServices', keyField: 'slug' },
  { collection: 'partners', keyField: 'name' },
  { collection: 'faqs', keyField: 'question' },
  { collection: 'testimonials', keyField: 'quote' },
  { collection: 'guides', keyField: 'slug' },
  { collection: 'blogPosts', keyField: 'slug' },
  { collection: 'adventures', keyField: 'title' },
]

function getStats(ctx: SeedContext | undefined, collection: CollectionSlug): CollectionSyncStats | null {
  if (!ctx) return null
  let entry = ctx.stats.get(collection)
  if (!entry) {
    entry = { create: 0, update: 0, delete: 0, deleteKeys: [] }
    ctx.stats.set(collection, entry)
  }
  return entry
}

function recordSeededKey(ctx: SeedContext | undefined, collection: CollectionSlug, key: string) {
  if (!ctx) return
  let set = ctx.seededKeys.get(collection)
  if (!set) {
    set = new Set<string>()
    ctx.seededKeys.set(collection, set)
  }
  set.add(key)
}

async function ensureFaqs(
  payload: Payload,
  groupTitle: string,
  items: Array<{ question: string; answer: string }>,
  startOrder = 100,
  ctx?: SeedContext,
): Promise<number[]> {
  const ids: number[] = []
  let order = startOrder
  for (const item of items) {
    const id = await upsertByField(
      payload,
      'faqs',
      'question',
      item.question,
      {
        question: item.question,
        answer: paragraphsToLexical([item.answer]),
        group: groupTitle,
        sortOrder: order++,
        _status: 'published',
      },
      ctx,
    )
    ids.push(id)
  }
  return ids
}

async function upsertByField(
  payload: Payload,
  collection: CollectionSlug,
  field: string,
  value: string,
  data: Record<string, unknown>,
  ctx?: SeedContext,
): Promise<number> {
  recordSeededKey(ctx, collection, value)
  const stat = getStats(ctx, collection)
  const existing = await payload.find({
    collection,
    where: { [field]: { equals: value } },
    limit: 1,
    depth: 0,
    select: {},
    overrideAccess: true,
  })
  if (existing.docs[0]) {
    if (stat) stat.update++
    if (ctx?.dryRun) {
      return Number(existing.docs[0].id)
    }
    const updated = await payload.update({
      collection,
      id: existing.docs[0].id,
      data: data as never,
      overrideAccess: true,
    })
    return Number(updated.id)
  }
  if (stat) stat.create++
  if (ctx?.dryRun) {
    return 0
  }
  const created = await payload.create({
    collection,
    data: data as never,
    overrideAccess: true,
  })
  return Number(created.id)
}

async function resetContent(payload: Payload) {
  const collections: CollectionSlug[] = [
    'pages',
    'redirects',
    'dayTrips',
    'packages',
    'tickets',
    'adventures',
    'holidayStyles',
    'destinations',
    'b2bServices',
    'guides',
    'blogPosts',
    'faqs',
    'partners',
    'testimonials',
    'emirates',
    'media',
  ]
  for (const col of collections) {
    await payload.delete({
      collection: col,
      where: { id: { exists: true } },
      overrideAccess: true,
    })
  }
}

export async function seed(argv: string[] = process.argv.slice(2)): Promise<void> {
  const isProd = process.env.NODE_ENV === 'production'
  const allowProd = argv.includes('--allow-production')
  const shouldReset = argv.includes('--reset')
  const repairMedia = argv.includes('--repair-media')
  const syncContent = argv.includes('--sync-content')
  const dryRun = argv.includes('--dry-run')

  if (isProd && !allowProd) {
    throw new Error('Refusing to run seed in production without --allow-production.')
  }
  if (isProd && shouldReset) {
    throw new Error('Refusing --reset when NODE_ENV=production.')
  }
  if (isProd && !dryRun && !process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error(
      'Refusing to run seed in production without BLOB_READ_WRITE_TOKEN (would write media to local disk).',
    )
  }

  const payload = await getPayload({ config })
  const media = createMediaSeeder(payload, { repairMedia, dryRun })
  const ctx: SeedContext = {
    dryRun,
    syncContent,
    stats: new Map(
      SYNC_COLLECTIONS.map(({ collection }) => [
        collection,
        { create: 0, update: 0, delete: 0, deleteKeys: [] },
      ]),
    ),
    seededKeys: new Map(SYNC_COLLECTIONS.map(({ collection }) => [collection, new Set<string>()])),
  }
  const upsert = (
    collection: CollectionSlug,
    field: string,
    value: string,
    data: Record<string, unknown>,
  ) => upsertByField(payload, collection, field, value, data, ctx)

  if (shouldReset && !dryRun) {
    console.log('[seed] Resetting content collections...')
    await resetContent(payload)
  }

  // 1. Users
  if (!dryRun) {
    const adminEmail = process.env.SEED_ADMIN_EMAIL
    const adminPassword = process.env.SEED_ADMIN_PASSWORD
    if (adminEmail && adminPassword) {
      const existingAdmin = await payload.find({
        collection: 'users',
        where: { email: { equals: adminEmail.toLowerCase() } },
        limit: 1,
        depth: 0,
        select: {},
        overrideAccess: true,
      })
      if (!existingAdmin.docs[0]) {
        await payload.create({
          collection: 'users',
          data: {
            name: 'AB Tours Admin',
            email: adminEmail.toLowerCase(),
            password: adminPassword,
            role: 'admin',
            active: true,
          },
          overrideAccess: true,
        })
        console.log('[seed] Created admin user.')
      }
    } else {
      console.warn(
        '[seed] SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set; skipping admin user creation.',
      )
    }

    if (!isProd) {
      const editorEmail = process.env.SEED_EDITOR_EMAIL
      const editorPassword = process.env.SEED_EDITOR_PASSWORD
      if (editorEmail && editorPassword) {
        const existingEditor = await payload.find({
          collection: 'users',
          where: { email: { equals: editorEmail.toLowerCase() } },
          limit: 1,
          depth: 0,
          select: {},
          overrideAccess: true,
        })
        if (!existingEditor.docs[0]) {
          await payload.create({
            collection: 'users',
            data: {
              name: 'AB Tours Editor',
              email: editorEmail.toLowerCase(),
              password: editorPassword,
              role: 'editor',
              active: true,
            },
            overrideAccess: true,
          })
          console.log('[seed] Created development editor user.')
        }
      }
    }
  }

  // 2. FAQs
  console.log('[seed] 2. FAQs...')
  const uaeFaqIds: number[] = []
  let faqOrder = 1
  for (const group of faqGroups) {
    for (const item of group.items) {
      const id = await upsert('faqs', 'question', item.question, {
        question: item.question,
        answer: paragraphsToLexical([item.answer]),
        group: group.groupTitle,
        sortOrder: faqOrder++,
        _status: 'published',
      })
      if (group.groupKey === 'uae') uaeFaqIds.push(id)
    }
  }

  // 3. Emirates (7, including Ajman)
  console.log('[seed] 3. Emirates...')
  const emirateIdBySlug = new Map<string, number>()
  const emirateIdByName = new Map<string, number>()
  for (let i = 0; i < emirates.length; i++) {
    const e = emirates[i]
    const coverId = await media.ensureImage(e.heroImage.url, e.heroImage.alt)
    const videoId = e.videoUrl ? await media.ensureVideo(e.videoUrl, e.name) : null
    const storyImgId = await media.ensureImage(e.secondaryImage.url, e.secondaryImage.alt)
    const emFaqIds = e.faqs.length
      ? await ensureFaqs(payload, 'UAE experiences', e.faqs, 200 + i * 20, ctx)
      : uaeFaqIds.slice(0, 3)
    const id = await upsert('emirates', 'slug', e.slug, {
      name: e.name,
      slug: e.slug,
      intro: e.tagline,
      coverImage: coverId || undefined,
      coverVideo: videoId || undefined,
      cardImage: storyImgId || coverId || undefined,
      storyHeading: e.storyHeading || undefined,
      story: paragraphsToLexical(e.storyParagraphs),
      storyImage: storyImgId || undefined,
      bestTime: e.bestTime,
      bestTimeDetails: e.bestTimeDetails || undefined,
      gettingThere: e.gettingThere,
      gettingThereDetails: e.gettingThereDetails || undefined,
      visaNote: e.visaNote,
      visaNoteDetails: e.visaNoteDetails || undefined,
      transfers: e.transfersNote,
      transfersDetails: e.transfersDetails || undefined,
      enquiryBandHeading: e.enquiryBandHeading || undefined,
      faqs: emFaqIds,
      sortOrder: i + 1,
      _status: 'published',
    })
    emirateIdBySlug.set(e.slug, id)
    emirateIdByName.set(e.name, id)
  }

  // 4. Day Trips (8)
  console.log('[seed] 4. Day Trips...')
  for (const trip of dayTrips) {
    const emirateId = emirateIdBySlug.get(trip.emirate)
    if (!emirateId) continue
    const cardId = await media.ensureImage(trip.cardImage.url, trip.cardImage.alt)
    const galleryIds = (
      await Promise.all(trip.gallery.map((g) => media.ensureImage(g.url, g.alt)))
    ).filter((id): id is number => id !== null)

    await upsert('dayTrips', 'slug', trip.slug, {
      title: trip.title,
      slug: trip.slug,
      emirate: emirateId,
      shortDescription: trip.shortDescription,
      cardImage: cardId || undefined,
      durationAndTransport: trip.durationAndTransport,
      pickup: trip.pickupNote,
      highlights: trip.highlights.map((text) => ({ text })),
      included: trip.included.map((text) => ({ text })),
      price: toCmsPrice(trip.price),
      gallery: galleryIds.map((image) => ({ image })),
      faqs: uaeFaqIds.slice(0, 2),
      _status: 'published',
    })
  }

  // 5. Packages (5)
  console.log('[seed] 5. Packages...')
  for (let i = 0; i < packages.length; i++) {
    const pkg = packages[i]
    const routeIds = pkg.route
      .map((name) => emirateIdByName.get(name))
      .filter((id): id is number => typeof id === 'number')
    const pkgDistinct = PACKAGE_DISTINCT_IMAGES[pkg.slug]
    const distinctDir = path.resolve(process.cwd(), 'scripts', 'assets', 'distinct')
    const mainImgId = await media.ensureLocalOrImage(
      pkgDistinct?.card ? path.join(distinctDir, pkgDistinct.card) : null,
      pkg.cardImage.url,
      pkg.cardImage.alt,
    )
    const itinerary = await Promise.all(
      pkg.itinerary.map(async (d, dayIdx) => {
        const dayFile = pkgDistinct?.days?.[dayIdx]
        return {
          place: d.place,
          title: d.title,
          text: d.text,
          image: d.image
            ? (await media.ensureLocalOrImage(
                dayFile ? path.join(distinctDir, dayFile) : null,
                d.image.url,
                d.image.alt,
              )) || undefined
            : undefined,
        }
      }),
    )
    const pkgFaqIds = pkg.faqs.length
      ? await ensureFaqs(payload, 'UAE experiences', pkg.faqs, 400 + i * 10, ctx)
      : uaeFaqIds.slice(0, 3)

    await upsert('packages', 'slug', pkg.slug, {
      title: pkg.title,
      slug: pkg.slug,
      days: pkg.days,
      style: pkg.style,
      route: routeIds,
      intro: pkg.intro,
      mainImage: mainImgId || undefined,
      summary: pkg.summary,
      itinerary,
      included: pkg.included.map((text) => ({ text })),
      shapedAroundYou: pkg.shapedAroundYou.map((text) => ({ text })),
      price: toCmsPrice(pkg.price),
      faqs: pkgFaqIds,
      _status: 'published',
    })
  }

  // 6. Tickets (21)
  console.log('[seed] 6. Tickets...')
  const distinctDir = path.resolve(process.cwd(), 'scripts', 'assets', 'distinct')
  for (const tk of tickets) {
    const emirateId = emirateIdBySlug.get(tk.emirateSlug || '') || emirateIdByName.get(tk.emirate)
    if (!emirateId) continue
    const tkFile = TICKET_DISTINCT_IMAGES[tk.slug]
    const imgId = await media.ensureLocalOrImage(
      tkFile ? path.join(distinctDir, tkFile) : null,
      tk.cardImage.url,
      tk.cardImage.alt,
    )
    await upsert('tickets', 'slug', tk.slug, {
      name: tk.title,
      slug: tk.slug,
      emirate: emirateId,
      image: imgId || undefined,
      whatsIncluded: (tk.whatsIncluded || []).map((text) => ({ text })),
      ticketTypes: (tk.ticketTypes || []).map((t) => ({ name: t.name })),
      price: tk.price
        ? toCmsPrice(tk.price)
        : { priceType: 'onRequest' as const, priceNote: tk.metaLabel },
      _status: 'published',
    })
  }

  // 6b. Activities (24)
  console.log('[seed] Seeding 24 activities...')
  const dubaiFallbackId = emirateIdBySlug.get('dubai')
  for (let i = 0; i < seedActivities.length; i++) {
    const act = seedActivities[i]
    const emirateId = emirateIdBySlug.get(act.emirateSlug) || dubaiFallbackId
    if (!emirateId) continue
    const actFile = ACTIVITY_DISTINCT_IMAGES[act.slug]
    const actImgId = await media.ensureLocalOrImage(
      actFile ? path.join(distinctDir, actFile) : null,
      img(IMG[act.cardImageKey], act.title, 900).url,
      act.title,
    )
    await upsert('activities', 'slug', act.slug, {
      title: act.title,
      slug: act.slug,
      emirate: emirateId,
      category: act.category,
      shortDescription: act.shortDescription,
      cardImage: actImgId || undefined,
      included: act.included.map((text) => ({ text })),
      ticketTypes: act.ticketTypes,
      price: act.price,
      sortOrder: i + 1,
      featuredOnEmiratePage: i < 6,
      _status: 'published',
    })
  }

  // 7. Adventures (8)
  for (let i = 0; i < adventures.length; i++) {
    const adv = adventures[i]
    const emirateId = emirateIdBySlug.get(adv.emirate)
    if (!emirateId) continue
    const imgId = await media.ensureImage(adv.cardImage.url, adv.cardImage.alt)
    const vidId = adv.videoUrl ? await media.ensureVideo(adv.videoUrl, adv.title) : null
    await upsert('adventures', 'title', adv.title, {
      title: adv.title,
      emirate: emirateId,
      badge: adv.badge,
      description: adv.shortDescription,
      portraitImage: imgId || undefined,
      hoverVideo: vidId || undefined,
      sortOrder: i + 1,
      _status: 'published',
    })
  }

  // 8. Destinations & Holiday Styles (5 standard + bespoke)
  const styleIdBySlug = new Map<string, number>()
  for (let i = 0; i < holidayStyles.length; i++) {
    const st = holidayStyles[i]
    const imgId = await media.ensureImage(st.heroImage.url, st.heroImage.alt)
    const stId = await upsert('holidayStyles', 'slug', st.slug, {
      title: st.title,
      slug: st.slug,
      variant: 'standard',
      coverImage: imgId || undefined,
      intro: st.lead,
      cardNote: st.cardNote,
      showFilters: st.showFilters ?? true,
      enquiryBandHeading: st.enquiryBandHeading || undefined,
      sortOrder: i + 1,
      _status: 'published',
    })
    styleIdBySlug.set(st.slug, stId)
  }

  const destIdsByStyle = new Map<string, number[]>()
  for (const dest of destinations) {
    const imgId = await media.ensureImage(dest.cardImage.url, dest.cardImage.alt)
    const styleId = styleIdBySlug.get(dest.styleSlug)
    const destId = await upsert('destinations', 'slug', dest.slug, {
      name: dest.name,
      slug: dest.slug,
      image: imgId || undefined,
      shortDescription: dest.shortDescription,
      included: (dest.included || []).map((text) => ({ text })),
      bestSeason: dest.bestSeason || (dest.cardNote.length <= 40 ? dest.cardNote : '[Best season]'),
      tripLength: dest.tripLength || undefined,
      region: dest.region || undefined,
      holidayStyles: styleId ? [styleId] : undefined,
      price: dest.price ? toCmsPrice(dest.price) : { priceType: 'onRequest' as const },
      _status: 'published',
    })
    const list = destIdsByStyle.get(dest.styleSlug) || []
    list.push(destId)
    destIdsByStyle.set(dest.styleSlug, list)
  }

  for (const st of holidayStyles) {
    const stId = styleIdBySlug.get(st.slug)
    if (!stId) continue
    if (!dryRun) {
      await payload.update({
        collection: 'holidayStyles',
        id: stId,
        data: { destinations: destIdsByStyle.get(st.slug) || [] },
        overrideAccess: true,
      })
    }
  }

  const mapImgId = await media.ensureImage(
    img(IMG.map, 'Bespoke Itineraries', 1800).url,
    'Bespoke Itineraries',
  )
  await upsert('holidayStyles', 'slug', 'bespoke-itineraries', {
    title: 'Bespoke Itineraries',
    slug: 'bespoke-itineraries',
    variant: 'bespoke',
    coverImage: mapImgId || undefined,
    intro: 'A holiday designed from a blank page — around your dates, interests and budget.',
    bespokeSteps: [
      { name: 'Consultation', line: 'A conversation about what you love.' },
      { name: 'First draft', line: 'A route, hotels and experiences.' },
      { name: 'Refine', line: 'We adjust until it feels right.' },
      { name: 'Travel', line: 'Every detail arranged and supported.' },
    ],
    sortOrder: holidayStyles.length + 1,
    _status: 'published',
  })

  // 9. B2B Services (5)
  for (let i = 0; i < b2bServices.length; i++) {
    const svc = b2bServices[i]
    const coverId = await media.ensureImage(svc.heroImage.url, svc.heroImage.alt)
    const secId = await media.ensureImage(svc.secondaryImage.url, svc.secondaryImage.alt)
    await upsert('b2bServices', 'slug', svc.slug, {
      title: svc.title,
      slug: svc.slug,
      coverImage: coverId || undefined,
      intro: svc.lead,
      serviceDescription: paragraphsToLexical([svc.description]),
      whatWeHandle: svc.whatWeHandle.map((text) => ({ text })),
      sectionImage: secId || undefined,
      externalLink: svc.externalLinkLabel
        ? { label: svc.externalLinkLabel, url: svc.externalLinkHref || '' }
        : undefined,
      rowLine: svc.shortLine,
      sortOrder: i + 1,
      _status: 'published',
    })
  }

  // 10. Guides (6)
  for (const guide of guides) {
    const imgId = await media.ensureImage(guide.cardImage.url, guide.cardImage.alt)
    await upsert('guides', 'slug', guide.slug, {
      title: guide.title,
      slug: guide.slug,
      tag: guide.tag,
      coverImage: imgId || undefined,
      intro: guide.intro,
      body: paragraphsToLexical(guide.bodyParagraphs),
      _status: 'published',
    })
  }

  // 11. Blog Posts (3)
  for (const post of blogPosts) {
    const imgId = await media.ensureImage(post.cardImage.url, post.cardImage.alt)
    await upsert('blogPosts', 'slug', post.slug, {
      title: post.title,
      slug: post.slug,
      category: post.category,
      coverImage: imgId || undefined,
      summary: post.summary,
      body: paragraphsToLexical(post.bodyParagraphs),
      publishedDate: new Date().toISOString(),
      _status: 'published',
    })
  }

  // 12. Partners (25 real partners from static/partners.ts)
  console.log('[seed] Seeding partners...')
  for (const p of partners) {
    await upsert('partners', 'name', p.name, {
      name: p.name,
      group: p.category,
      showOnHomepage: Boolean(p.showOnHomepage),
      permissionConfirmed: true,
      _status: 'published',
    })
  }

  // 13. Testimonials (6)
  for (const t of testimonials) {
    await upsert('testimonials', 'quote', t.quote, {
      quote: t.quote,
      name: t.author,
      countryOrCompany: t.locationOrCompany,
      consentGiven: true,
      _status: 'published',
    })
  }

  // 14. Globals
  const dubaiImgId = await media.ensureImage(
    img(IMG.dubai, 'AB Tours UAE', 1600).url,
    'AB Tours UAE',
  )
  if (!dryRun) await payload.updateGlobal({
    slug: 'branding',
    data: {
      defaultSocialImage: dubaiImgId || undefined,
    },
    overrideAccess: true,
  })

  const mainMenu = await Promise.all(
    siteData.header.navGroups.map(async (grp) => {
      const photoId = await media.ensureImage(grp.featureImage.url, grp.featureImage.alt)
      return {
        label: grp.label,
        link: { type: 'internal' as const, internalPath: grp.overviewHref },
        introText: grp.intro,
        featurePhoto: photoId || undefined,
        dropdownLinks: grp.items.map((item) => ({
          name: item.title,
          shortLine: item.description,
          link: { type: 'internal' as const, internalPath: item.href },
        })),
      }
    }),
  )

  if (!dryRun) await payload.updateGlobal({
    slug: 'header',
    data: {
      tagline: siteData.header.tagline,
      topLinks: siteData.header.topLinks.map((t) => ({
        label: t.label,
        link: { type: 'internal' as const, internalPath: t.href },
      })),
      mainMenu,
      ctaLabel: siteData.header.ctaLabel,
      ctaLink: { type: 'internal' as const, internalPath: siteData.header.ctaHref },
    },
    overrideAccess: true,
  })

  if (!dryRun) await payload.updateGlobal({
    slug: 'footer',
    data: {
      description: siteData.footer.description,
      columns: siteData.footer.columns.map((col) => ({
        heading: col.title,
        links: col.links.map((l) => ({
          label: l.label,
          link: { type: 'internal' as const, internalPath: l.href },
        })),
      })),
      legalLinks: siteData.footer.legalLinks.map((l) => ({
        label: l.label,
        link: { type: 'internal' as const, internalPath: l.href },
      })),
      bottomText: siteData.footer.copyright,
    },
    overrideAccess: true,
  })

  if (!dryRun) await payload.updateGlobal({
    slug: 'contact-details',
    data: {
      officeAddress: siteData.contactDetails.office,
      phone: siteData.contactDetails.phone,
      whatsappNumber: siteData.whatsapp.number,
      email: siteData.contactDetails.email,
      licenceNumbers: siteData.footer.licenceNumbers,
    },
    overrideAccess: true,
  })

  if (!dryRun) await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'AB Tours UAE',
      seoTitleSuffix: ' | AB Tours UAE',
      defaultSeoDescription: 'AB Tours UAE — Destination Management Company',
      notFoundTitle: siteData.notFound.title,
      notFoundText: siteData.notFound.lead,
    },
    overrideAccess: true,
  })

  const quotePlanningOptions = await Promise.all(
    siteData.quotePlannerOptions.map(async (opt) => ({
      label: opt.label,
      photo: (await media.ensureImage(opt.image.url, opt.image.alt)) || undefined,
    })),
  )

  if (!dryRun) await payload.updateGlobal({
    slug: 'form-settings',
    data: {
      recipients: {
        leisure: 'uae@ab.tours',
        outbound: 'uae@ab.tours',
        b2b: 'uae@ab.tours',
      },
      replyTimePromise: siteData.replyTimeText,
      quotePlanningOptions,
      budgetLevels: [{ label: 'Budget' }, { label: 'Midrange' }, { label: 'Premium' }],
      preferredContactMethods: [{ label: 'WhatsApp' }, { label: 'Email' }, { label: 'Phone call' }],
      consultationTopics: siteData.consultationFormOptions.topics.map((label) => ({
        label,
      })),
      consultationMethods: siteData.consultationFormOptions.channels.map((label) => ({
        label,
      })),
      timeSlots: siteData.consultationFormOptions.times.map((label) => ({ label })),
      partnerTypes: siteData.partnerFormOptions.partnerTypes.map((label) => ({
        label,
      })),
      partnerInterests: siteData.partnerFormOptions.interests.map((label) => ({
        label,
      })),
      thankYouHeading: 'Your trip is in good hands',
      thankYouText: 'Thank you for your enquiry. Our team will review your request and contact you shortly.',
    },
    overrideAccess: true,
  })

  // 15. Pages
  console.log('[seed] Seeding pages...')
  const pageStat = getStats(ctx, 'pages')
  const seededPageSlugs = await seedPages(
    payload,
    media,
    { emirateIdBySlug },
    {
      dryRun,
      onPageAction: (action, slug) => {
        recordSeededKey(ctx, 'pages', slug)
        if (pageStat) {
          if (action === 'create') pageStat.create++
          else pageStat.update++
        }
      },
    },
  )
  for (const slug of seededPageSlugs) {
    recordSeededKey(ctx, 'pages', slug)
  }

  // 16. Permanent redirects from Multi-City Packages to UAE Packages
  await upsert('redirects', 'from', '/uae-experiences/multi-city-packages', {
    from: '/uae-experiences/multi-city-packages',
    to: { type: 'custom', url: '/uae-experiences/uae-packages' },
    type: '301',
  })
  for (const pkg of packages) {
    const oldUrl = `/uae-experiences/multi-city-packages/${pkg.slug}`
    const newUrl = `/uae-experiences/uae-packages/${pkg.slug}`
    await upsert('redirects', 'from', oldUrl, {
      from: oldUrl,
      to: { type: 'custom', url: newUrl },
      type: '301',
    })
  }

  // 17. Safe content sync: delete stale records from content collections not in static data
  if (syncContent) {
    console.log(`[seed] ${dryRun ? '[dry-run] ' : ''}Checking stale records across 15 content collections...`)
    for (const { collection, keyField } of SYNC_COLLECTIONS) {
      const keepKeys = ctx.seededKeys.get(collection) || new Set<string>()
      const existing = await payload.find({
        collection,
        limit: 500,
        depth: 0,
        draft: true,
        select: {
          [keyField]: true,
        } as unknown as undefined,
        overrideAccess: true,
      })
      const stale = existing.docs.filter((doc) => {
        const val = String((doc as unknown as Record<string, unknown>)[keyField] || '')
        return !keepKeys.has(val)
      })
      const s = getStats(ctx, collection)!
      s.delete = stale.length
      s.deleteKeys = stale.map((doc) =>
        String((doc as unknown as Record<string, unknown>)[keyField] || doc.id),
      )
      if (!dryRun && stale.length > 0) {
        await payload.delete({
          collection,
          where: { id: { in: stale.map((d) => d.id) } },
          overrideAccess: true,
        })
      }
    }

    console.log(`[seed] ${dryRun ? '[dry-run] ' : ''}Sync summary:`)
    for (const { collection } of SYNC_COLLECTIONS) {
      const s = ctx.stats.get(collection)!
      console.log(
        `[seed] ${dryRun ? '[dry-run] ' : ''}${collection}: create=${s.create} update=${s.update} delete=${s.delete}`,
      )
      if (s.deleteKeys.length > 0) {
        console.log(
          `[seed] ${dryRun ? '[dry-run] ' : ''}${collection} delete keys: ${s.deleteKeys.join(', ')}`,
        )
      }
    }
  }

  if (repairMedia) {
    console.log(
      `[seed:media] Repair summary: ${media.stats.repaired} repaired, ${media.stats.verified} already in storage, ${media.failures.length} failed.`,
    )
  }
  if (media.failures.length > 0) {
    console.warn('[seed] Failed media downloads:', media.failures)
  } else {
    console.log('[seed] All media assets downloaded/verified successfully.')
  }
  console.log('[seed] Seed complete.')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  seed()
    .then(() => {
      process.exit(0)
    })
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
