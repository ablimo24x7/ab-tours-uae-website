import { notFound } from 'next/navigation'
import { ThreeStepQuoteForm } from '@/components/ContactForms'
import { OverviewTemplate } from '@/components/OverviewTemplate'
import { type AnyBlock, RenderBlocks } from '@/components/RenderBlocks'
import {
  getAdventures,
  getAllCMSPageSegments,
  getB2BService,
  getB2BServices,
  getBlogPost,
  getBlogPosts,
  getDayTrip,
  getDayTrips,
  getDestinations,
  getEmirate,
  getEmirates,
  getFAQGroups,
  getGuide,
  getGuides,
  getHolidayStyle,
  getHolidayStyles,
  getHomepage,
  getHomepagePageFromCMS,
  getHomepagePartners,
  getOverviewPage,
  getPackage,
  getPackages,
  getPageByPathFromCMS,
  getPartners,
  getTestimonials,
  getTickets,
} from '@/content'
import { getCMSSiteData } from '@/content/globals'
import {
  CompanyProfileTemplate,
  StrategicPartnersTemplate,
  TestimonialsTemplate,
  WhyABToursTemplate,
} from '@/templates/AboutTemplates'
import { B2BServiceTemplate } from '@/templates/B2BServiceTemplate'
import { BespokeTemplate } from '@/templates/BespokeTemplate'
import {
  ConsultationRequestTemplate,
  ContactHubTemplate,
  PartnerEnquiriesTemplate,
  PrivacyPolicyTemplate,
  TermsTemplate,
} from '@/templates/ContactAndLegalTemplates'
import { DayTripDetailTemplate } from '@/templates/DayTripDetailTemplate'
import { DayTripsListTemplate } from '@/templates/DayTripsListTemplate'
import { EmirateTemplate } from '@/templates/EmirateTemplate'
import { HolidayStyleTemplate } from '@/templates/HolidayStyleTemplate'
import { PackageDetailTemplate } from '@/templates/PackageDetailTemplate'
import { PackagesListTemplate } from '@/templates/PackagesListTemplate'
import {
  BlogListTemplate,
  BlogPostTemplate,
  FAQsTemplate,
  GuideArticleTemplate,
  GuidesListTemplate,
} from '@/templates/ResourcesTemplates'
import { TicketsTemplate } from '@/templates/TicketsTemplate'

export const dynamicParams = true

export async function generateStaticParams() {
  const [cmsPaths, emirates, dayTrips, packages, holidayStyles, b2bServices, guides, blogPosts] =
    await Promise.all([
      getAllCMSPageSegments(),
      getEmirates(),
      getDayTrips(),
      getPackages(),
      getHolidayStyles(),
      getB2BServices(),
      getGuides(),
      getBlogPosts(),
    ])

  const staticPaths: string[][] = [
    [],
    ['uae-experiences'],
    ...emirates.map((e) => ['uae-experiences', e.slug]),
    ['uae-experiences', 'day-trips'],
    ...dayTrips.map((t) => ['uae-experiences', 'day-trips', t.slug]),
    ['uae-experiences', 'multi-city-packages'],
    ...packages.map((p) => ['uae-experiences', 'multi-city-packages', p.slug]),
    ['uae-experiences', 'attraction-tickets'],
    ['international-holidays'],
    ...holidayStyles.map((s) => ['international-holidays', s.slug]),
    ['international-holidays', 'bespoke-itineraries'],
    ['b2b-corporate'],
    ...b2bServices.map((s) => ['b2b-corporate', s.slug]),
    ['about'],
    ['about', 'company-profile'],
    ['about', 'why-ab-tours'],
    ['about', 'strategic-partners'],
    ['about', 'testimonials'],
    ['resources'],
    ['resources', 'travel-guides'],
    ...guides.map((g) => ['resources', 'travel-guides', g.slug]),
    ['resources', 'blog'],
    ...blogPosts.map((p) => ['resources', 'blog', p.slug]),
    ['resources', 'faqs'],
    ['contact'],
    ['contact', 'request-a-quote'],
    ['contact', 'consultation-request'],
    ['contact', 'partner-enquiries'],
    ['privacy-policy'],
    ['terms'],
  ]

  const seen = new Set<string>()
  const combined: Array<{ segments: string[] }> = []
  for (const segs of [...cmsPaths, ...staticPaths]) {
    const key = segs.join('/')
    if (!seen.has(key)) {
      seen.add(key)
      combined.push({ segments: segs })
    }
  }
  return combined
}

async function getRenderData() {
  const [
    dayTrips,
    packages,
    adventures,
    holidayStyles,
    destinations,
    emirates,
    b2bServices,
    guides,
    tickets,
    partners,
    homepagePartners,
    testimonials,
    blogPosts,
    faqGroups,
    siteData,
  ] = await Promise.all([
    getDayTrips(),
    getPackages(),
    getAdventures(),
    getHolidayStyles(),
    getDestinations(),
    getEmirates(),
    getB2BServices(),
    getGuides(),
    getTickets(),
    getPartners(),
    getHomepagePartners(),
    getTestimonials(),
    getBlogPosts(),
    getFAQGroups(),
    getCMSSiteData(),
  ])

  return {
    dayTrips,
    packages,
    adventures,
    holidayStyles,
    destinations,
    emirates,
    b2bServices,
    partners: homepagePartners,
    guides,
    general: {
      dayTrips,
      packages,
      tickets,
      guides,
      destinations,
      adventures,
      partners,
      testimonials,
      blogPosts,
      faqGroups,
      siteData,
    },
  }
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ segments?: string[] }>
}) {
  const { segments = [] } = await params

  // 1. Homepage
  if (segments.length === 0) {
    const [cmsHome, renderData] = await Promise.all([
      getHomepagePageFromCMS(),
      getRenderData(),
    ])
    const blocks = (
      cmsHome?.layout && cmsHome.layout.length > 0 ? cmsHome.layout : getHomepage()
    ) as AnyBlock[]
    return (
      <div className="is-home">
        <RenderBlocks blocks={blocks} data={renderData} />
      </div>
    )
  }

  // 2. CMS Page by full nested path
  const cmsPage = await getPageByPathFromCMS(segments)
  if (cmsPage && Array.isArray(cmsPage.layout) && cmsPage.layout.length > 0) {
    const renderData = await getRenderData()
    return <RenderBlocks blocks={cmsPage.layout as AnyBlock[]} data={renderData} />
  }

  // 3. Typed routes & static fallbacks
  const [a, b, c] = segments

  if (a === 'uae-experiences') {
    if (!b) {
      const page = getOverviewPage('uae-experiences')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'day-trips') {
      if (!c) {
        const [dayTrips, adventures] = await Promise.all([getDayTrips(), getAdventures()])
        return <DayTripsListTemplate dayTrips={dayTrips} adventures={adventures} />
      }
      const trip = await getDayTrip(c)
      if (!trip) notFound()
      const generalData = trip.extraSections?.length
        ? (await getRenderData()).general
        : undefined
      return <DayTripDetailTemplate trip={trip} generalData={generalData} />
    }
    if (b === 'multi-city-packages') {
      if (!c) {
        const packages = await getPackages()
        return <PackagesListTemplate packages={packages} />
      }
      const pkg = await getPackage(c)
      if (!pkg) notFound()
      const generalData = pkg.extraSections?.length
        ? (await getRenderData()).general
        : undefined
      return <PackageDetailTemplate pkg={pkg} generalData={generalData} />
    }
    if (b === 'attraction-tickets' && !c) {
      const [tickets, adventures] = await Promise.all([getTickets(), getAdventures()])
      return <TicketsTemplate tickets={tickets} adventures={adventures} />
    }
    if (!c) {
      const emirate = await getEmirate(b)
      if (!emirate) notFound()
      const [trips, pkgs, tks, adventures] = await Promise.all([
        getDayTrips({ emirate: b }),
        getPackages({ emirateName: emirate.name }),
        getTickets({ emirateName: emirate.name }),
        getAdventures({ emirate: b }),
      ])
      const generalData = emirate.extraSections?.length
        ? (await getRenderData()).general
        : undefined
      return (
        <EmirateTemplate
          emirate={emirate}
          trips={trips}
          packages={pkgs}
          tickets={tks}
          adventures={adventures}
          generalData={generalData}
        />
      )
    }
  }

  if (a === 'international-holidays' && !c) {
    if (!b) {
      const page = getOverviewPage('international-holidays')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'bespoke-itineraries') {
      const style = await getHolidayStyle('bespoke-itineraries')
      const generalData = style?.extraSections?.length
        ? (await getRenderData()).general
        : undefined
      return <BespokeTemplate style={style} generalData={generalData} />
    }
    const style = await getHolidayStyle(b)
    if (!style) notFound()
    const [destinations, generalData] = await Promise.all([
      getDestinations({ styleSlug: b }),
      style.extraSections?.length
        ? getRenderData().then((r) => r.general)
        : Promise.resolve(undefined),
    ])
    return (
      <HolidayStyleTemplate
        style={style}
        destinations={destinations}
        generalData={generalData}
      />
    )
  }

  if (a === 'b2b-corporate' && !c) {
    if (!b) {
      const page = getOverviewPage('b2b-corporate')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    const service = await getB2BService(b)
    if (!service) notFound()
    const generalData = service.extraSections?.length
      ? (await getRenderData()).general
      : undefined
    return <B2BServiceTemplate service={service} generalData={generalData} />
  }

  if (a === 'about' && !c) {
    if (!b) {
      const page = getOverviewPage('about')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'company-profile') return <CompanyProfileTemplate />
    if (b === 'why-ab-tours') return <WhyABToursTemplate />
    if (b === 'strategic-partners') {
      const partners = await getPartners()
      return <StrategicPartnersTemplate partners={partners} />
    }
    if (b === 'testimonials') {
      const testimonials = await getTestimonials()
      return <TestimonialsTemplate testimonials={testimonials} />
    }
  }

  if (a === 'resources') {
    if (!b) {
      const page = getOverviewPage('resources')
      return page ? <OverviewTemplate page={page} /> : notFound()
    }
    if (b === 'travel-guides') {
      if (!c) {
        const guides = await getGuides()
        return <GuidesListTemplate guides={guides} />
      }
      const [guide, allGuides] = await Promise.all([getGuide(c), getGuides()])
      if (!guide) notFound()
      const related = allGuides.filter((g) => g.slug !== c).slice(0, 3)
      return <GuideArticleTemplate guide={guide} related={related} />
    }
    if (b === 'blog') {
      if (!c) {
        const posts = await getBlogPosts()
        return <BlogListTemplate posts={posts} />
      }
      const post = await getBlogPost(c)
      return post ? <BlogPostTemplate post={post} /> : notFound()
    }
    if (b === 'faqs' && !c) {
      const groups = await getFAQGroups()
      return <FAQsTemplate groups={groups} />
    }
  }

  if (a === 'contact' && !c) {
    const site = await getCMSSiteData()
    if (!b) return <ContactHubTemplate site={site} />
    if (b === 'request-a-quote') return <ThreeStepQuoteForm options={site.quotePlannerOptions} />
    if (b === 'consultation-request') return <ConsultationRequestTemplate site={site} />
    if (b === 'partner-enquiries') return <PartnerEnquiriesTemplate site={site} />
  }

  if (a === 'privacy-policy' && !b) return <PrivacyPolicyTemplate />
  if (a === 'terms' && !b) return <TermsTemplate />

  notFound()
}
