import 'dotenv/config'
import { pathToFileURL } from 'node:url'
import config from '@payload-config'
import { getPayload, type CollectionSlug, type Payload } from 'payload'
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

async function ensureFaqs(
  payload: Payload,
  groupTitle: string,
  items: Array<{ question: string; answer: string }>,
  startOrder = 100,
): Promise<number[]> {
  const ids: number[] = []
  let order = startOrder
  for (const item of items) {
    const id = await upsertByField(payload, 'faqs', 'question', item.question, {
      question: item.question,
      answer: paragraphsToLexical([item.answer]),
      group: groupTitle,
      sortOrder: order++,
      _status: 'published',
    })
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
): Promise<number> {
  const existing = await payload.find({
    collection,
    where: { [field]: { equals: value } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  })
  if (existing.docs[0]) {
    const updated = await payload.update({
      collection,
      id: existing.docs[0].id,
      data: data as never,
      overrideAccess: true,
    })
    return Number(updated.id)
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

  if (isProd && !allowProd) {
    throw new Error('Refusing to run seed in production without --allow-production.')
  }
  if (isProd && shouldReset) {
    throw new Error('Refusing --reset when NODE_ENV=production.')
  }
  if (isProd && !process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error(
      'Refusing to run seed in production without BLOB_READ_WRITE_TOKEN (would write media to local disk).',
    )
  }

  const payload = await getPayload({ config })
  const media = createMediaSeeder(payload, { repairMedia })

  if (shouldReset) {
    console.log('[seed] Resetting content collections...')
    await resetContent(payload)
  }

  // 1. Users
  const adminEmail = process.env.SEED_ADMIN_EMAIL
  const adminPassword = process.env.SEED_ADMIN_PASSWORD
  if (adminEmail && adminPassword) {
    const existingAdmin = await payload.find({
      collection: 'users',
      where: { email: { equals: adminEmail.toLowerCase() } },
      limit: 1,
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

  // 2. FAQs
  console.log('[seed] 2. FAQs...')
  const uaeFaqIds: number[] = []
  let faqOrder = 1
  for (const group of faqGroups) {
    for (const item of group.items) {
      const id = await upsertByField(payload, 'faqs', 'question', item.question, {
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
      ? await ensureFaqs(payload, 'UAE experiences', e.faqs, 200 + i * 20)
      : uaeFaqIds.slice(0, 3)
    const id = await upsertByField(payload, 'emirates', 'slug', e.slug, {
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

    await upsertByField(payload, 'dayTrips', 'slug', trip.slug, {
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
    const mainImgId = await media.ensureImage(pkg.cardImage.url, pkg.cardImage.alt)
    const itinerary = await Promise.all(
      pkg.itinerary.map(async (d) => ({
        place: d.place,
        title: d.title,
        text: d.text,
        image: d.image
          ? (await media.ensureImage(d.image.url, d.image.alt)) || undefined
          : undefined,
      })),
    )
    const pkgFaqIds = pkg.faqs.length
      ? await ensureFaqs(payload, 'UAE experiences', pkg.faqs, 400 + i * 10)
      : uaeFaqIds.slice(0, 3)

    await upsertByField(payload, 'packages', 'slug', pkg.slug, {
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
  for (const tk of tickets) {
    const emirateId = emirateIdBySlug.get(tk.emirateSlug || '') || emirateIdByName.get(tk.emirate)
    if (!emirateId) continue
    const imgId = await media.ensureImage(tk.cardImage.url, tk.cardImage.alt)
    await upsertByField(payload, 'tickets', 'slug', tk.slug, {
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
    const actImgId = await media.ensureImage(
      img(IMG[act.cardImageKey], act.title, 900).url,
      act.title,
    )
    await upsertByField(payload, 'activities', 'slug', act.slug, {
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
    await upsertByField(payload, 'adventures', 'title', adv.title, {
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
    const stId = await upsertByField(payload, 'holidayStyles', 'slug', st.slug, {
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
    const destId = await upsertByField(payload, 'destinations', 'slug', dest.slug, {
      name: dest.name,
      slug: dest.slug,
      image: imgId || undefined,
      shortDescription: dest.shortDescription,
      longDescription: paragraphsToLexical([dest.longDescription || dest.shortDescription]),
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
    await payload.update({
      collection: 'holidayStyles',
      id: stId,
      data: { destinations: destIdsByStyle.get(st.slug) || [] },
      overrideAccess: true,
    })
  }

  const mapImgId = await media.ensureImage(
    img(IMG.map, 'Bespoke Itineraries', 1800).url,
    'Bespoke Itineraries',
  )
  await upsertByField(payload, 'holidayStyles', 'slug', 'bespoke-itineraries', {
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
    await upsertByField(payload, 'b2bServices', 'slug', svc.slug, {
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
    await upsertByField(payload, 'guides', 'slug', guide.slug, {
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
    await upsertByField(payload, 'blogPosts', 'slug', post.slug, {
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

  // 12. Partners (C7 homepage partners + group placeholders)
  console.log('[seed] Seeding partners...')
  const placeholderPartners: Array<{
    name: string
    group: 'Hotels & resorts' | 'Attractions' | 'Airlines & cruise lines' | 'Other'
  }> = [
    { name: 'Global Passenger Network (GPN)', group: 'Other' },
    { name: 'Global DMC Alliance (GDA)', group: 'Other' },
    { name: 'Dubai Travel & Tour Agents Group (DTTAG)', group: 'Other' },
    { name: 'Tabby', group: 'Other' },
    { name: 'Tamara', group: 'Other' },
    { name: '[Partner logo]', group: 'Other' },
  ]
  for (const { name, group } of placeholderPartners) {
    const existing = await payload.find({
      collection: 'partners',
      where: { name: { equals: name } },
      limit: 1,
      overrideAccess: true,
    })
    const data = {
      name,
      group,
      website: '',
      showOnHomepage: true,
      permissionConfirmed: false,
      _status: 'published' as const,
    }
    if (existing.docs[0]) {
      await payload.update({
        collection: 'partners',
        id: existing.docs[0].id,
        data,
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'partners',
        data,
        overrideAccess: true,
      })
    }
  }

  for (const p of partners) {
    const existing = await payload.find({
      collection: 'partners',
      where: {
        and: [{ name: { equals: p.name } }, { group: { equals: p.category } }],
      },
      limit: 1,
      overrideAccess: true,
    })
    if (existing.docs[0]) {
      await payload.update({
        collection: 'partners',
        id: existing.docs[0].id,
        data: {
          showOnHomepage: false,
          permissionConfirmed: true,
          _status: 'published',
        },
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'partners',
        data: {
          name: p.name,
          group: p.category,
          showOnHomepage: false,
          permissionConfirmed: true,
          _status: 'published',
        },
        overrideAccess: true,
      })
    }
  }

  // 13. Testimonials (6)
  for (const t of testimonials) {
    await upsertByField(payload, 'testimonials', 'quote', t.quote, {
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
  await payload.updateGlobal({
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

  await payload.updateGlobal({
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

  await payload.updateGlobal({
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

  await payload.updateGlobal({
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

  await payload.updateGlobal({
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

  await payload.updateGlobal({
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
  await seedPages(payload, media, { emirateIdBySlug })

  // 16. Permanent redirects from Multi-City Packages to UAE Packages
  await upsertByField(payload, 'redirects', 'from', '/uae-experiences/multi-city-packages', {
    from: '/uae-experiences/multi-city-packages',
    to: { type: 'custom', url: '/uae-experiences/uae-packages' },
    type: '301',
  })
  for (const pkg of packages) {
    const oldUrl = `/uae-experiences/multi-city-packages/${pkg.slug}`
    const newUrl = `/uae-experiences/uae-packages/${pkg.slug}`
    await upsertByField(payload, 'redirects', 'from', oldUrl, {
      from: oldUrl,
      to: { type: 'custom', url: newUrl },
      type: '301',
    })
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
