import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { ThreeStepQuoteForm } from '@/components/ContactForms'
import { JsonLd } from '@/components/JsonLd'
import { OverviewTemplate } from '@/components/OverviewTemplate'
import { type AnyBlock, RenderBlocks } from '@/components/RenderBlocks'
import type { CrumbItem } from '@/components/types'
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
  getRedirectForPath,
  getTestimonials,
  getTickets,
} from '@/content'
import { getCMSSiteData } from '@/content/globals'
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
} from '@/lib/jsonLd'
import { buildPageMetadata } from '@/lib/seo'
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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ segments?: string[] }>
}): Promise<Metadata> {
  const [{ segments = [] }, { isEnabled: isDraft }] = await Promise.all([
    params,
    draftMode(),
  ])
  return buildPageMetadata(segments, isDraft)
}

export async function generateStaticParams() {
  const [
    cmsPaths,
    emirates,
    dayTrips,
    packages,
    holidayStyles,
    b2bServices,
    guides,
    blogPosts,
  ] = await Promise.all([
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

async function getRenderData(isDraft = false) {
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
    getDayTrips(undefined, isDraft),
    getPackages(undefined, isDraft),
    getAdventures(undefined, isDraft),
    getHolidayStyles(isDraft),
    getDestinations(undefined, isDraft),
    getEmirates(isDraft),
    getB2BServices(isDraft),
    getGuides(undefined, isDraft),
    getTickets(undefined, isDraft),
    getPartners(isDraft),
    getHomepagePartners(isDraft),
    getTestimonials(isDraft),
    getBlogPosts(isDraft),
    getFAQGroups(isDraft),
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

function getBaseUrl(): string {
  return (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(
    /\/$/,
    '',
  )
}

function defaultCrumbsFromSegments(segments: string[]): CrumbItem[] {
  const crumbs: CrumbItem[] = [{ label: 'Home', href: '/' }]
  let acc = ''
  segments.forEach((seg, idx) => {
    acc += `/${seg}`
    const label = seg
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ')
    crumbs.push(
      idx === segments.length - 1 ? { label } : { label, href: acc },
    )
  })
  return crumbs
}

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ segments?: string[] }>
}) {
  const [{ segments = [] }, { isEnabled: isDraft }] = await Promise.all([
    params,
    draftMode(),
  ])
  const baseUrl = getBaseUrl()
  const currentPath = segments.length === 0 ? '/' : `/${segments.join('/')}`

  // 1. Homepage
  if (segments.length === 0) {
    const [cmsHome, renderData] = await Promise.all([
      getHomepagePageFromCMS(isDraft),
      getRenderData(isDraft),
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
  const cmsPage = await getPageByPathFromCMS(segments, isDraft)
  if (cmsPage && Array.isArray(cmsPage.layout) && cmsPage.layout.length > 0) {
    const renderData = await getRenderData(isDraft)
    const crumbs = defaultCrumbsFromSegments(segments)
    return (
      <>
        <JsonLd data={buildBreadcrumbJsonLd(baseUrl, crumbs, currentPath)} />
        <RenderBlocks blocks={cmsPage.layout as AnyBlock[]} data={renderData} />
      </>
    )
  }

  // 3. Typed routes & static fallbacks
  const [a, b, c] = segments
  const defaultBreadcrumbLd = (
    <JsonLd
      data={buildBreadcrumbJsonLd(
        baseUrl,
        defaultCrumbsFromSegments(segments),
        currentPath,
      )}
    />
  )

  if (a === 'uae-experiences') {
    if (!b) {
      const page = getOverviewPage('uae-experiences')
      if (!page) notFound()
      return (
        <>
          {defaultBreadcrumbLd}
          <OverviewTemplate page={page} />
        </>
      )
    }
    if (b === 'day-trips') {
      if (!c) {
        const [dayTrips, adventures] = await Promise.all([
          getDayTrips(undefined, isDraft),
          getAdventures(undefined, isDraft),
        ])
        return (
          <>
            {defaultBreadcrumbLd}
            <DayTripsListTemplate dayTrips={dayTrips} adventures={adventures} />
          </>
        )
      }
      const trip = await getDayTrip(c, isDraft)
      if (trip) {
        const generalData = trip.extraSections?.length
          ? (await getRenderData(isDraft)).general
          : undefined
        return (
          <>
            {defaultBreadcrumbLd}
            {trip.faqs.length > 0 ? (
              <JsonLd data={buildFaqPageJsonLd(trip.faqs)} />
            ) : null}
            <DayTripDetailTemplate trip={trip} generalData={generalData} />
          </>
        )
      }
    }
    if (b === 'multi-city-packages') {
      if (!c) {
        const packages = await getPackages(undefined, isDraft)
        return (
          <>
            {defaultBreadcrumbLd}
            <PackagesListTemplate packages={packages} />
          </>
        )
      }
      const pkg = await getPackage(c, isDraft)
      if (pkg) {
        const generalData = pkg.extraSections?.length
          ? (await getRenderData(isDraft)).general
          : undefined
        return (
          <>
            {defaultBreadcrumbLd}
            {pkg.faqs.length > 0 ? (
              <JsonLd data={buildFaqPageJsonLd(pkg.faqs)} />
            ) : null}
            <PackageDetailTemplate pkg={pkg} generalData={generalData} />
          </>
        )
      }
    }
    if (b === 'attraction-tickets' && !c) {
      const [tickets, adventures] = await Promise.all([
        getTickets(undefined, isDraft),
        getAdventures(undefined, isDraft),
      ])
      return (
        <>
          {defaultBreadcrumbLd}
          <TicketsTemplate tickets={tickets} adventures={adventures} />
        </>
      )
    }
    if (!c) {
      const emirate = await getEmirate(b, isDraft)
      if (emirate) {
        const [trips, pkgs, tks, adventures] = await Promise.all([
          getDayTrips({ emirate: b }, isDraft),
          getPackages({ emirateName: emirate.name }, isDraft),
          getTickets({ emirateName: emirate.name }, isDraft),
          getAdventures({ emirate: b }, isDraft),
        ])
        const generalData = emirate.extraSections?.length
          ? (await getRenderData(isDraft)).general
          : undefined
        return (
          <>
            {defaultBreadcrumbLd}
            {emirate.faqs.length > 0 ? (
              <JsonLd data={buildFaqPageJsonLd(emirate.faqs)} />
            ) : null}
            <EmirateTemplate
              emirate={emirate}
              trips={trips}
              packages={pkgs}
              tickets={tks}
              adventures={adventures}
              generalData={generalData}
            />
          </>
        )
      }
    }
  }

  if (a === 'international-holidays' && !c) {
    if (!b) {
      const page = getOverviewPage('international-holidays')
      if (page) {
        return (
          <>
            {defaultBreadcrumbLd}
            <OverviewTemplate page={page} />
          </>
        )
      }
    }
    if (b === 'bespoke-itineraries') {
      const style = await getHolidayStyle('bespoke-itineraries', isDraft)
      const generalData = style?.extraSections?.length
        ? (await getRenderData(isDraft)).general
        : undefined
      return (
        <>
          {defaultBreadcrumbLd}
          <BespokeTemplate style={style} generalData={generalData} />
        </>
      )
    }
    const style = await getHolidayStyle(b, isDraft)
    if (style) {
      const [destinations, generalData] = await Promise.all([
        getDestinations({ styleSlug: b }, isDraft),
        style.extraSections?.length
          ? getRenderData(isDraft).then((r) => r.general)
          : Promise.resolve(undefined),
      ])
      return (
        <>
          {defaultBreadcrumbLd}
          <HolidayStyleTemplate
            style={style}
            destinations={destinations}
            generalData={generalData}
          />
        </>
      )
    }
  }

  if (a === 'b2b-corporate' && !c) {
    if (!b) {
      const page = getOverviewPage('b2b-corporate')
      if (page) {
        return (
          <>
            {defaultBreadcrumbLd}
            <OverviewTemplate page={page} />
          </>
        )
      }
    }
    const service = await getB2BService(b, isDraft)
    if (service) {
      const generalData = service.extraSections?.length
        ? (await getRenderData(isDraft)).general
        : undefined
      return (
        <>
          {defaultBreadcrumbLd}
          <B2BServiceTemplate service={service} generalData={generalData} />
        </>
      )
    }
  }

  if (a === 'about' && !c) {
    if (!b) {
      const page = getOverviewPage('about')
      if (page) {
        return (
          <>
            {defaultBreadcrumbLd}
            <OverviewTemplate page={page} />
          </>
        )
      }
    }
    if (b === 'company-profile') {
      return (
        <>
          {defaultBreadcrumbLd}
          <CompanyProfileTemplate />
        </>
      )
    }
    if (b === 'why-ab-tours') {
      return (
        <>
          {defaultBreadcrumbLd}
          <WhyABToursTemplate />
        </>
      )
    }
    if (b === 'strategic-partners') {
      const partners = await getPartners(isDraft)
      return (
        <>
          {defaultBreadcrumbLd}
          <StrategicPartnersTemplate partners={partners} />
        </>
      )
    }
    if (b === 'testimonials') {
      const testimonials = await getTestimonials(isDraft)
      return (
        <>
          {defaultBreadcrumbLd}
          <TestimonialsTemplate testimonials={testimonials} />
        </>
      )
    }
  }

  if (a === 'resources') {
    if (!b) {
      const page = getOverviewPage('resources')
      if (page) {
        return (
          <>
            {defaultBreadcrumbLd}
            <OverviewTemplate page={page} />
          </>
        )
      }
    }
    if (b === 'travel-guides') {
      if (!c) {
        const guides = await getGuides(undefined, isDraft)
        return (
          <>
            {defaultBreadcrumbLd}
            <GuidesListTemplate guides={guides} />
          </>
        )
      }
      const [guide, allGuides] = await Promise.all([
        getGuide(c, isDraft),
        getGuides(undefined, isDraft),
      ])
      if (guide) {
        const related = allGuides.filter((g) => g.slug !== c).slice(0, 3)
        return (
          <>
            {defaultBreadcrumbLd}
            <JsonLd
              data={buildArticleJsonLd({
                title: guide.title,
                description: guide.intro,
                url: `${baseUrl}${currentPath}`,
                image: guide.cardImage.url.startsWith('/')
                  ? `${baseUrl}${guide.cardImage.url}`
                  : guide.cardImage.url,
              })}
            />
            <GuideArticleTemplate guide={guide} related={related} />
          </>
        )
      }
    }
    if (b === 'blog') {
      if (!c) {
        const posts = await getBlogPosts(isDraft)
        return (
          <>
            {defaultBreadcrumbLd}
            <BlogListTemplate posts={posts} />
          </>
        )
      }
      const post = await getBlogPost(c, isDraft)
      if (post) {
        return (
          <>
            {defaultBreadcrumbLd}
            <JsonLd
              data={buildArticleJsonLd({
                title: post.title,
                description: post.summary,
                url: `${baseUrl}${currentPath}`,
                image: post.cardImage.url.startsWith('/')
                  ? `${baseUrl}${post.cardImage.url}`
                  : post.cardImage.url,
                datePublished: post.date || undefined,
              })}
            />
            <BlogPostTemplate post={post} />
          </>
        )
      }
    }
    if (b === 'faqs' && !c) {
      const groups = await getFAQGroups(isDraft)
      const allFaqItems = groups.flatMap((g) => g.items)
      return (
        <>
          {defaultBreadcrumbLd}
          {allFaqItems.length > 0 ? (
            <JsonLd data={buildFaqPageJsonLd(allFaqItems)} />
          ) : null}
          <FAQsTemplate groups={groups} />
        </>
      )
    }
  }

  if (a === 'contact' && !c) {
    const site = await getCMSSiteData()
    if (!b) {
      return (
        <>
          {defaultBreadcrumbLd}
          <ContactHubTemplate site={site} />
        </>
      )
    }
    if (b === 'request-a-quote') {
      return (
        <>
          {defaultBreadcrumbLd}
          <ThreeStepQuoteForm options={site.quotePlannerOptions} />
        </>
      )
    }
    if (b === 'consultation-request') {
      return (
        <>
          {defaultBreadcrumbLd}
          <ConsultationRequestTemplate site={site} />
        </>
      )
    }
    if (b === 'partner-enquiries') {
      return (
        <>
          {defaultBreadcrumbLd}
          <PartnerEnquiriesTemplate site={site} />
        </>
      )
    }
  }

  if (a === 'privacy-policy' && !b) {
    return (
      <>
        {defaultBreadcrumbLd}
        <PrivacyPolicyTemplate />
      </>
    )
  }
  if (a === 'terms' && !b) {
    return (
      <>
        {defaultBreadcrumbLd}
        <TermsTemplate />
      </>
    )
  }

  // 4. Check redirects before 404
  const foundRedirect = await getRedirectForPath(currentPath)
  if (foundRedirect) {
    if (foundRedirect.permanent) {
      permanentRedirect(foundRedirect.url)
    }
    redirect(foundRedirect.url)
  }

  notFound()
}
