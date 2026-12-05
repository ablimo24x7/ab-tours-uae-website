import type { Payload, Where } from 'payload'
import { IMG, V, img } from '@/content/static/media'
import { homepageBlocks } from '@/content/static/homepage'
import { overviewPages, siteData } from '@/content/static/site'
import type { MediaSeeder } from './mediaHelper'
import { paragraphsToLexical } from './richText'

type LinkValue = { type: 'internal'; internalPath: string }

const link = (internalPath: string): LinkValue => ({
  type: 'internal',
  internalPath,
})

async function upsertPage(
  payload: Payload,
  data: {
    title: string
    slug: string
    parent?: number
    isHomepage?: boolean
    layout: unknown[]
  },
  ctx?: {
    dryRun?: boolean
    seededSlugs: Set<string>
    onPageAction?: (action: 'create' | 'update', slug: string) => void
  },
): Promise<number> {
  ctx?.seededSlugs.add(data.slug)
  const where: Where = data.isHomepage
    ? { isHomepage: { equals: true } }
    : data.parent
      ? {
          and: [
            { slug: { equals: data.slug } },
            { parent: { equals: data.parent } },
          ],
        }
      : {
          and: [
            { slug: { equals: data.slug } },
            { parent: { exists: false } },
          ],
        }

  const existing = await payload.find({
    collection: 'pages',
    where,
    limit: 1,
    depth: 0,
    select: {},
    overrideAccess: true,
  })

  if (existing.docs[0]) {
    ctx?.onPageAction?.('update', data.slug)
    if (ctx?.dryRun) {
      return Number(existing.docs[0].id)
    }
    const updated = await payload.update({
      collection: 'pages',
      id: existing.docs[0].id,
      data: {
        title: data.title,
        slug: data.slug,
        parent: data.parent,
        isHomepage: Boolean(data.isHomepage),
        layout: data.layout as never,
        _status: 'published',
      },
      overrideAccess: true,
    })
    return updated.id
  }

  ctx?.onPageAction?.('create', data.slug)
  if (ctx?.dryRun) {
    return 0
  }

  const created = await payload.create({
    collection: 'pages',
    data: {
      title: data.title,
      slug: data.slug,
      parent: data.parent,
      isHomepage: Boolean(data.isHomepage),
      layout: data.layout as never,
      _status: 'published',
    },
    overrideAccess: true,
  })
  return created.id
}

export async function seedPages(
  payload: Payload,
  media: MediaSeeder,
  ids: {
    emirateIdBySlug: Map<string, number>
  },
  options?: {
    dryRun?: boolean
    onPageAction?: (action: 'create' | 'update', slug: string) => void
  },
): Promise<string[]> {
  const ctx = {
    dryRun: Boolean(options?.dryRun),
    seededSlugs: new Set<string>(),
    onPageAction: options?.onPageAction,
  }
  const upsert = (data: Parameters<typeof upsertPage>[1]) => upsertPage(payload, data, ctx)

  // 1. Homepage (16 blocks in C6 order)
  const heroBlock = homepageBlocks.find((b) => b.blockType === 'heroSlider')
  const planBlock = homepageBlocks.find((b) => b.blockType === 'planBar')
  const thingsBlock = homepageBlocks.find((b) => b.blockType === 'thingsToDo')
  const pkgBlock = homepageBlocks.find((b) => b.blockType === 'packagesStack')
  const advBlock = homepageBlocks.find((b) => b.blockType === 'adventuresRail')
  const stylesBlock = homepageBlocks.find((b) => b.blockType === 'holidayStylesFilter')
  const filmBlock = homepageBlocks.find((b) => b.blockType === 'filmChapters')
  const stmtBlock = homepageBlocks.find((b) => b.blockType === 'statement')
  const emRailBlock = homepageBlocks.find((b) => b.blockType === 'emiratesRail')
  const spinBlock = homepageBlocks.find((b) => b.blockType === 'spinCompass')
  const seasonBlock = homepageBlocks.find((b) => b.blockType === 'seasonCampaign')
  const b2bBlock = homepageBlocks.find((b) => b.blockType === 'b2bAccordion')
  const partnersBlock = homepageBlocks.find((b) => b.blockType === 'partnersStrip')
  const momentsBlock = homepageBlocks.find((b) => b.blockType === 'momentsWall')
  const guidesBlock = homepageBlocks.find((b) => b.blockType === 'guidesGrid')
  const contactBlock = homepageBlocks.find((b) => b.blockType === 'contactRows')

  const heroSlides =
    heroBlock?.blockType === 'heroSlider'
      ? await Promise.all(
          heroBlock.slides.map(async (s) => ({
            locationLabel: s.locationLabel,
            headline: s.headline,
            video: await media.ensureVideo(s.videoUrl, s.headline),
            fallbackImage: await media.ensureImage(
              s.fallbackImage.url,
              s.fallbackImage.alt,
            ),
          })),
        )
      : []

  const moods =
    thingsBlock?.blockType === 'thingsToDo'
      ? await Promise.all(
          thingsBlock.moods.map(async (m) => ({
            name: m.name,
            line: m.line,
            iconKey: m.iconKey,
            items: await Promise.all(
              m.items.map(async (it) => ({
                title: it.title,
                emirate: ids.emirateIdBySlug.get(it.emirateSlug),
                image: await media.ensureImage(it.image.url, it.image.alt),
                link: it.href,
              })),
            ),
          })),
        )
      : []

  const chapters =
    filmBlock?.blockType === 'filmChapters'
      ? await Promise.all(
          filmBlock.chapters.map(async (c) => ({
            name: c.name,
            place: c.place,
            video: await media.ensureVideo(c.videoUrl, c.name),
            poster: await media.ensureImage(c.posterImage.url, c.posterImage.alt),
          })),
        )
      : []

  const seasonBg =
    seasonBlock?.blockType === 'seasonCampaign'
      ? await media.ensureImage(
          seasonBlock.backgroundImage.url,
          seasonBlock.backgroundImage.alt,
        )
      : null

  const momentPhotos =
    momentsBlock?.blockType === 'momentsWall'
      ? await Promise.all(
          [...momentsBlock.topRow, ...momentsBlock.bottomRow].map(async (p) => ({
            image: await media.ensureImage(p.image.url, p.caption),
            caption: p.caption,
          })),
        )
      : []

  await upsert({
    title: 'Home',
    slug: 'home',
    isHomepage: true,
    layout: [
      {
        blockType: 'heroSlider',
        slides: heroSlides.filter((s) => s.fallbackImage),
        filmButtonLabel:
          heroBlock?.blockType === 'heroSlider'
            ? heroBlock.filmButtonLabel
            : 'Watch the film',
        filmAnchorId:
          heroBlock?.blockType === 'heroSlider' ? heroBlock.filmAnchorId : 'cine',
      },
      {
        blockType: 'planBar',
        exploreLabel:
          planBlock?.blockType === 'planBar' ? planBlock.exploreLabel : 'Explore',
        datesLabel:
          planBlock?.blockType === 'planBar' ? planBlock.datesLabel : 'Travel dates',
        submitLabel:
          planBlock?.blockType === 'planBar' ? planBlock.submitLabel : 'Start planning',
        dateOptions:
          planBlock?.blockType === 'planBar'
            ? planBlock.dateOptions.map((label) => ({ label }))
            : [],
      },
      {
        blockType: 'thingsToDo',
        eyebrow: thingsBlock?.blockType === 'thingsToDo' ? thingsBlock.eyebrow : '',
        heading: thingsBlock?.blockType === 'thingsToDo' ? thingsBlock.heading : '',
        intro: thingsBlock?.blockType === 'thingsToDo' ? thingsBlock.intro : '',
        linkLabel: thingsBlock?.blockType === 'thingsToDo' ? thingsBlock.linkLabel : '',
        linkHref: thingsBlock?.blockType === 'thingsToDo' ? thingsBlock.linkHref : '',
        allLabel: thingsBlock?.blockType === 'thingsToDo' ? thingsBlock.allLabel : '',
        moods,
      },
      {
        blockType: 'packagesStack',
        eyebrow: pkgBlock?.blockType === 'packagesStack' ? pkgBlock.eyebrow : '',
        heading: pkgBlock?.blockType === 'packagesStack' ? pkgBlock.heading : '',
        intro: pkgBlock?.blockType === 'packagesStack' ? pkgBlock.intro : '',
        linkLabel: pkgBlock?.blockType === 'packagesStack' ? pkgBlock.linkLabel : '',
        linkHref: pkgBlock?.blockType === 'packagesStack' ? pkgBlock.linkHref : '',
      },
      {
        blockType: 'adventuresRail',
        eyebrow: advBlock?.blockType === 'adventuresRail' ? advBlock.eyebrow : '',
        heading: advBlock?.blockType === 'adventuresRail' ? advBlock.heading : '',
        intro: advBlock?.blockType === 'adventuresRail' ? advBlock.intro : '',
        source: 'all',
      },
      {
        blockType: 'holidayStylesFilter',
        eyebrow:
          stylesBlock?.blockType === 'holidayStylesFilter' ? stylesBlock.eyebrow : '',
        heading:
          stylesBlock?.blockType === 'holidayStylesFilter' ? stylesBlock.heading : '',
        intro:
          stylesBlock?.blockType === 'holidayStylesFilter' ? stylesBlock.intro : '',
        linkLabel:
          stylesBlock?.blockType === 'holidayStylesFilter'
            ? stylesBlock.linkLabel
            : '',
        linkHref:
          stylesBlock?.blockType === 'holidayStylesFilter' ? stylesBlock.linkHref : '',
      },
      {
        blockType: 'filmChapters',
        eyebrow: filmBlock?.blockType === 'filmChapters' ? filmBlock.eyebrow : '',
        heading: filmBlock?.blockType === 'filmChapters' ? filmBlock.heading : '',
        intro: filmBlock?.blockType === 'filmChapters' ? filmBlock.intro : '',
        chapters: chapters.filter((c) => c.poster),
      },
      {
        blockType: 'statement',
        eyebrow: stmtBlock?.blockType === 'statement' ? stmtBlock.eyebrow : '',
        prefixText: stmtBlock?.blockType === 'statement' ? stmtBlock.prefixText : '',
        highlightedPhrase:
          stmtBlock?.blockType === 'statement' ? stmtBlock.highlightedPhrase : '',
        suffixText: stmtBlock?.blockType === 'statement' ? stmtBlock.suffixText : '',
      },
      {
        blockType: 'emiratesRail',
        eyebrow: emRailBlock?.blockType === 'emiratesRail' ? emRailBlock.eyebrow : '',
        heading: emRailBlock?.blockType === 'emiratesRail' ? emRailBlock.heading : '',
        intro: emRailBlock?.blockType === 'emiratesRail' ? emRailBlock.intro : '',
      },
      {
        blockType: 'spinCompass',
        eyebrow: spinBlock?.blockType === 'spinCompass' ? spinBlock.eyebrow : '',
        heading: spinBlock?.blockType === 'spinCompass' ? spinBlock.heading : '',
        line: spinBlock?.blockType === 'spinCompass' ? spinBlock.line : '',
        buttonLabel:
          spinBlock?.blockType === 'spinCompass' ? spinBlock.buttonLabel : '',
      },
      {
        blockType: 'seasonCampaign',
        tag: seasonBlock?.blockType === 'seasonCampaign' ? seasonBlock.tag : '',
        headlinePrefix:
          seasonBlock?.blockType === 'seasonCampaign'
            ? seasonBlock.headlinePrefix
            : '',
        headlineHighlight:
          seasonBlock?.blockType === 'seasonCampaign'
            ? seasonBlock.headlineHighlight
            : '',
        text: seasonBlock?.blockType === 'seasonCampaign' ? seasonBlock.text : '',
        quickLinks:
          seasonBlock?.blockType === 'seasonCampaign' ? seasonBlock.quickLinks : [],
        buttonLabel:
          seasonBlock?.blockType === 'seasonCampaign' ? seasonBlock.buttonLabel : '',
        quoteItem:
          seasonBlock?.blockType === 'seasonCampaign' ? seasonBlock.quoteItem : '',
        backgroundImage: seasonBg || undefined,
        bridgeToDark:
          seasonBlock?.blockType === 'seasonCampaign'
            ? seasonBlock.bridgeToDark
            : true,
      },
      {
        blockType: 'b2bAccordion',
        eyebrow: b2bBlock?.blockType === 'b2bAccordion' ? b2bBlock.eyebrow : '',
        heading: b2bBlock?.blockType === 'b2bAccordion' ? b2bBlock.heading : '',
        intro: b2bBlock?.blockType === 'b2bAccordion' ? b2bBlock.intro : '',
      },
      {
        blockType: 'partnersStrip',
        label:
          partnersBlock?.blockType === 'partnersStrip'
            ? partnersBlock.label
            : 'Strategic Partners',
      },
      {
        blockType: 'momentsWall',
        hashtag:
          momentsBlock?.blockType === 'momentsWall' ? momentsBlock.hashtag : '',
        heading:
          momentsBlock?.blockType === 'momentsWall' ? momentsBlock.heading : '',
        intro: momentsBlock?.blockType === 'momentsWall' ? momentsBlock.intro : '',
        photos: momentPhotos.filter((p) => p.image),
      },
      {
        blockType: 'guidesGrid',
        eyebrow: guidesBlock?.blockType === 'guidesGrid' ? guidesBlock.eyebrow : '',
        heading: guidesBlock?.blockType === 'guidesGrid' ? guidesBlock.heading : '',
        linkLabel:
          guidesBlock?.blockType === 'guidesGrid' ? guidesBlock.linkLabel : '',
        linkHref:
          guidesBlock?.blockType === 'guidesGrid' ? guidesBlock.linkHref : '',
        count: guidesBlock?.blockType === 'guidesGrid' ? guidesBlock.count : 4,
      },
      {
        blockType: 'contactRows',
        eyebrow: contactBlock?.blockType === 'contactRows' ? contactBlock.eyebrow : '',
        headingPrefix:
          contactBlock?.blockType === 'contactRows'
            ? contactBlock.headingPrefix
            : '',
        headingHighlight:
          contactBlock?.blockType === 'contactRows'
            ? contactBlock.headingHighlight
            : '',
        rows: contactBlock?.blockType === 'contactRows' ? contactBlock.rows : [],
      },
    ],
  })

  // 2. Overview pages
  const seedOverview = async (slug: string, key: string) => {
    const ov = overviewPages[key]
    if (!ov) return 0
    const heroImg = ov.heroImage
      ? await media.ensureImage(ov.heroImage.url, ov.heroImage.alt)
      : null
    const heroVid = ov.heroVideoUrl
      ? await media.ensureVideo(ov.heroVideoUrl, ov.title)
      : null
    const heroBlock = heroImg
      ? {
          blockType: 'pageHero',
          image: heroImg,
          video: heroVid || undefined,
          title: ov.title,
          lead: ov.lead,
          showBreadcrumbs: true,
        }
      : {
          blockType: 'plainHero',
          title: ov.title,
          lead: ov.lead,
        }

    const layout: unknown[] = [
      heroBlock,
      {
        blockType: 'linkCards',
        cards: ov.cards.map((c) => ({
          eyebrow: c.eyebrow,
          title: c.title,
          description: c.description,
          link: link(c.href),
        })),
      },
    ]
    if (slug === 'about') {
      layout.push({
        blockType: 'partnersStrip',
        label: 'Strategic Partners',
        heading: 'Our partners',
        filterGroup: 'homepage',
      })
    }

    return upsert({
      title: ov.title,
      slug,
      layout,
    })
  }

  const uaeId = await seedOverview('uae-experiences', 'uae-experiences')
  await seedOverview('international-holidays', 'international-holidays')
  await seedOverview('b2b-corporate', 'b2b-corporate')
  const aboutId = await seedOverview('about', 'about')
  const resourcesId = await seedOverview('resources', 'resources')

  // 3. UAE Experiences list pages
  const activitiesImg = await media.ensureImage(
    img(IMG.desert, 'Activities', 1800).url,
    'Activities',
  )
  if (activitiesImg || ctx.dryRun) {
    await upsert({
      title: 'Activities',
      slug: 'activities',
      parent: uaeId,
      layout: [
        {
          blockType: 'pageHero',
          image: activitiesImg,
          eyebrow: 'UAE Experiences',
          title: 'Activities',
          lead: 'Iconic UAE activities,\u00a0expertly arranged standalone or bundled into your trip.',
        },
        { blockType: 'cardGrid', source: 'activities' },
        {
          blockType: 'enquiryBand',
          heading: 'Planning day trips?',
          text: 'We can link them into one smooth plan.',
          defaultInterest: 'Activities',
        },
      ],
    })
  }

  const buggyImg = await media.ensureImage(
    img(IMG.buggy, 'UAE Day Trips', 1800).url,
    'UAE Day Trips',
  )
  const buggyVid = await media.ensureVideo(
    V('35309672/14959728_1280_720_25fps'),
    'UAE Day Trips',
  )
  if (buggyImg || ctx.dryRun) {
    await upsert({
      title: 'Day Trips',
      slug: 'day-trips',
      parent: uaeId,
      layout: [
        {
          blockType: 'pageHero',
          image: buggyImg,
          video: buggyVid || undefined,
          eyebrow: 'UAE Experiences',
          title: 'Day Trips',
          lead: 'Day trips from Dubai with a guide and private transport — the easiest way to see more of the Emirates.',
        },
        { blockType: 'cardGrid', source: 'dayTrips' },
        {
          blockType: 'adventures',
          settings: { theme: 'light' },
          heading: 'Go big. The UAE does.',
        },
        {
          blockType: 'enquiryBand',
          heading: 'Planning day trips?',
          text: 'We can link them into one smooth plan.',
          defaultInterest: 'Day trips',
        },
      ],
    })
  }

  const dunesImg = await media.ensureImage(
    img(IMG.dunes, 'UAE Packages', 1800).url,
    'UAE Packages',
  )
  if (dunesImg || ctx.dryRun) {
    await upsert({
      title: 'UAE Packages',
      slug: 'uae-packages',
      parent: uaeId,
      layout: [
        {
          blockType: 'pageHero',
          image: dunesImg,
          eyebrow: 'UAE Experiences',
          title: 'UAE Packages',
          lead: 'Seamless UAE packages connecting iconic cities, desert escapes, and coastal retreats—personalized to your schedule,pace, and budget.',
        },
        { blockType: 'packageRows' },
        {
          blockType: 'enquiryBand',
          heading: 'Prefer a route made from scratch?',
          text: 'Tell us the emirates you want to see and we’ll design it.',
          defaultInterest: 'UAE package',
        },
      ],
    })
  }

  const frameImg = await media.ensureImage(
    img(IMG.frame, 'Attraction Tickets', 1800).url,
    'Attraction Tickets',
  )
  if (frameImg || ctx.dryRun) {
    await upsert({
      title: 'Attraction Tickets',
      slug: 'attraction-tickets',
      parent: uaeId,
      layout: [
        {
          blockType: 'pageHero',
          image: frameImg,
          eyebrow: 'UAE Experiences',
          title: 'Attraction Tickets',
          lead: 'Access to the UAE’s most iconic attractions, personally arranged by our team as a standalone experience or part of your complete journey.',
        },
        {
          blockType: 'cardGrid',
          source: 'tickets',
          noteBelow:
            'Our team confirms every ticket request, matching the ideal dates, time slots, and ticket combinations to your itinerary.',
        },
        {
          blockType: 'adventures',
          settings: { theme: 'light' },
          heading: 'Go big. The UAE does.',
        },
      ],
    })
  }

  // 4. About Us pages
  const coffeeImg = await media.ensureImage(
    img(IMG.coffee, 'Company Profile', 1800).url,
    'Company Profile',
  )
  const creekImg = await media.ensureImage(
    img(IMG.creek, 'Dubai Creek', 1100).url,
    'Dubai Creek',
  )
  if (coffeeImg || ctx.dryRun) {
    await upsert({
      title: 'Company Profile',
      slug: 'company-profile',
      parent: aboutId,
      layout: [
        {
          blockType: 'pageHero',
          image: coffeeImg,
          eyebrow: 'About AB Tours UAE',
          title: 'Company Profile',
          lead: 'The licensed destination management company of AB Group, based in Dubai and operating across all seven emirates.',
        },
        {
          blockType: 'editorialTextImage',
          heading: 'Who we are',
          body: paragraphsToLexical([
            'Operating under ABT Travel and Tourism LLC, AB.TOURS UAE is a fully licensed destination management company and tour operator led by seasoned travel-trade specialists. We manage bespoke UAE inbound itineraries, curated outbound holiday packages, contracted hotel programs, MICE events, corporate travel, and visa services for global trade partners and travelers.',
            'As the dedicated tourism division of AB Group, we work alongside our sister mobility company, AB Transport, and regional group offices in Saudi Arabia and Qatar. This integrated structure pairs local destination expertise with owned fleet logistics and global supplier partnerships for reliable, end-to-end travel management.',
          ]),
          image: creekImg || undefined,
        },
        {
          blockType: 'keyFacts',
          facts: [
            { label: 'Founded', value: '2026' },
            { label: 'Licence', value: '1069637' },
            { label: 'Location', value: 'Dubai, UAE' },
            { label: 'Group', value: 'AB Group' },
          ],
        },
        {
          blockType: 'partnersStrip',
          label: 'Strategic Partners',
          heading: 'Our partners',
          filterGroup: 'homepage',
        },
        {
          blockType: 'linkCards',
          heading: 'Part of AB Group',
          cards: [
            {
              title: 'AB Tours UAE',
              description: 'Destination management, holidays and B2B services.',
              link: link('/about'),
            },
            {
              title: 'AB Transport',
              description: 'Chauffeur, airport and group transport (ab.limo).',
              link: link('/b2b-corporate/transportation-services'),
            },
            {
              title: 'AB Group',
              description:
                'AB Group is a leading regional mobility enterprise operating across the UAE, Saudi Arabia, and Qatar. Combining owned passenger fleets—from bespoke VIP chauffeurs to 50-seater event coaches—with licensed tour and travel operations, the group delivers integrated ground logistics, executive mobility, and travel management across the Gulf and beyond.',
              link: link('/about/company-profile'),
            },
          ],
        },
      ],
    })
  }

  await upsert({
    title: 'Why AB Tours',
    slug: 'why-ab-tours',
    parent: aboutId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'About AB Tours UAE',
        title: 'Why AB Tours',
        lead: 'Six reasons guests and partners choose us.',
      },
      {
        blockType: 'numberedCards',
        cards: [
          {
            title: 'UAE-Based Local Specialists',
            description: 'Dubai-based travel experts.',
          },
          {
            title: 'Fully Licensed UAE DMC',
            description: 'DET-accredited tour operations.',
          },
          {
            title: 'Owned Fleet Synergy',
            description: 'Mobility via AB Transport.',
          },
          {
            title: 'Single Point of Contact',
            description: 'One specialist, start to finish',
          },
          {
            title: 'Bespoke, Never Off-the-Shelf',
            description: 'Tailored to your goals.',
          },
          {
            title: 'Full-Spectrum B2B Capabilities',
            description: 'DMC, MICE, corporate, visas.',
          },
        ],
      },
    ],
  })

  await upsert({
    title: 'Strategic Partners',
    slug: 'strategic-partners',
    parent: aboutId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'About AB Tours UAE',
        title: 'Strategic Partners',
        lead: 'Hotels, attractions, airlines and suppliers we work with.',
      },
      {
        blockType: 'logoGrid',
        groupByType: true,
        buttonLabel: 'Become a partner',
        buttonLink: link('/contact/partner-enquiries'),
      },
    ],
  })

  await upsert({
    title: 'Testimonials',
    slug: 'testimonials',
    parent: aboutId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'About AB Tours UAE',
        title: 'Testimonials',
        lead: 'What guests and partners say about travelling with us.',
      },
      { blockType: 'testimonialsGrid' },
    ],
  })

  // 5. Resources list pages
  await upsert({
    title: 'Travel Guides',
    slug: 'travel-guides',
    parent: resourcesId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Resources',
        title: 'Travel Guides',
        lead: 'Practical guides to plan with confidence.',
      },
      { blockType: 'cardGrid', source: 'guides' },
    ],
  })

  await upsert({
    title: 'Blog',
    slug: 'blog',
    parent: resourcesId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Resources',
        title: 'Blog',
        lead: 'Stories and news from the AB Tours UAE team.',
      },
      { blockType: 'blogList' },
    ],
  })

  await upsert({
    title: 'FAQs',
    slug: 'faqs',
    parent: resourcesId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Resources',
        title: 'FAQs',
        lead: 'Quick answers to common questions.',
      },
      { blockType: 'faqGroups' },
    ],
  })

  // 6. Contact & 3 form pages
  const contactId = await upsert({
    title: 'Contact',
    slug: 'contact',
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Contact & Enquiries',
        title: 'Let’s talk',
        lead: 'Choose the best way to start. Every request reaches a real person on our UAE team.',
      },
      {
        blockType: 'contactCards',
        cards: [
          {
            title: 'Request a Quote',
            description: 'Tell us your plans and get a proposal.',
            linkLabel: 'Start',
            link: link('/contact/request-a-quote'),
            colour: 'green',
          },
          {
            title: 'Book a Consultation',
            description: 'Speak to a travel designer.',
            linkLabel: 'Book',
            link: link('/contact/consultation-request'),
            colour: 'blue',
          },
          {
            title: 'Partner Enquiries',
            description: 'Agencies, suppliers and companies.',
            linkLabel: 'Enquire',
            link: link('/contact/partner-enquiries'),
            colour: 'tintBlue',
          },
        ],
      },
      {
        blockType: 'keyFacts',
        facts: [
          { label: 'Office', value: siteData.contactDetails.office },
          { label: 'Phone', value: siteData.contactDetails.phone },
          { label: 'WhatsApp', value: siteData.contactDetails.whatsapp },
          { label: 'Email', value: siteData.contactDetails.email },
          { label: 'Office hours', value: '[Office hours]' },
        ],
      },
    ],
  })

  await upsert({
    title: 'Request a Quote',
    slug: 'request-a-quote',
    parent: contactId,
    layout: [{ blockType: 'form', formType: 'quote' }],
  })

  await upsert({
    title: 'Book a Consultation',
    slug: 'consultation-request',
    parent: contactId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Contact & Enquiries',
        title: 'Book a Consultation',
        lead: 'A 20-minute conversation with a travel designer — by phone, WhatsApp or video.',
      },
      { blockType: 'form', formType: 'consultation' },
    ],
  })

  await upsert({
    title: 'Partner Enquiries',
    slug: 'partner-enquiries',
    parent: contactId,
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Contact & Enquiries',
        title: 'Partner Enquiries',
        lead: 'For travel agencies, tour operators, suppliers and corporate partners.',
      },
      { blockType: 'form', formType: 'partner' },
    ],
  })

  // 7. Legal pages
  await upsert({
    title: 'Privacy Policy',
    slug: 'privacy-policy',
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Legal',
        title: 'Privacy Policy',
        lead: 'How AB Tours UAE collects and handles enquiry details.',
      },
      {
        blockType: 'richText',
        body: paragraphsToLexical([
          '[Privacy policy content from the CMS — explaining what enquiry data is collected, how it is used to prepare travel proposals, and how visitors can contact AB Tours UAE regarding their data.]',
        ]),
      },
    ],
  })

  await upsert({
    title: 'Terms & Conditions',
    slug: 'terms',
    layout: [
      {
        blockType: 'plainHero',
        eyebrow: 'Legal',
        title: 'Terms & Conditions',
        lead: 'Website terms and enquiry conditions for AB Tours UAE.',
      },
      {
        blockType: 'richText',
        body: paragraphsToLexical([
          '[Terms and conditions content from the CMS — covering enquiry proposals, pricing notes, and destination management services operated by AB Tours UAE, part of AB Group.]',
        ]),
      },
    ],
  })
  return Array.from(ctx.seededSlugs)
}
