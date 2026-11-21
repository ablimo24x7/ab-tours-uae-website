import config from '@payload-config'
import { getPayload } from 'payload'
import type { Page } from '@/payload-types'
import { buildPageUrl } from '@/lib/urlResolver'
import {
  mapAdventure,
  mapB2BService,
  mapBlogPost,
  mapDayTrip,
  mapDestination,
  mapEmirate,
  mapFaqGroups,
  mapGuide,
  mapHolidayStyle,
  mapPackage,
  mapPartner,
  mapTestimonial,
  mapTicket,
} from './cmsMappers'
import { adventures } from './static/adventures'
import { b2bServices } from './static/b2bServices'
import { blogPosts } from './static/blogPosts'
import { dayTrips } from './static/dayTrips'
import { destinations } from './static/destinations'
import { emirates } from './static/emirates'
import { faqGroups } from './static/faqs'
import { guides } from './static/guides'
import { holidayStyles } from './static/holidayStyles'
import { homepageBlocks } from './static/homepage'
import { packages } from './static/packages'
import { homepagePartnerPlaceholders, partners } from './static/partners'
import { overviewPages, siteData } from './static/site'
import { testimonials } from './static/testimonials'
import { tickets } from './static/tickets'
import type {
  AdventureItem,
  B2BServiceItem,
  BlogPostItem,
  DayTripItem,
  DestinationItem,
  EmirateItem,
  FAQGroupItem,
  GuideItem,
  HolidayStyleItem,
  HomepageBlock,
  PackageItem,
  PartnerItem,
  SiteData,
  StaticOverviewPage,
  TestimonialItem,
  TicketItem,
} from './types'

async function tryGetPayload() {
  try {
    return await getPayload({ config })
  } catch {
    return null
  }
}

export async function getHomepagePageFromCMS(): Promise<Page | null> {
  const payload = await tryGetPayload()
  if (!payload) return null
  try {
    const res = await payload.find({
      collection: 'pages',
      where: { isHomepage: { equals: true } },
      limit: 1,
      depth: 2,
      overrideAccess: true,
    })
    return res.docs[0] || null
  } catch {
    return null
  }
}

export async function getPageByPathFromCMS(segments: string[]): Promise<Page | null> {
  const payload = await tryGetPayload()
  if (!payload) return null
  const targetUrl = `/${segments.join('/')}`
  try {
    const res = await payload.find({
      collection: 'pages',
      limit: 200,
      depth: 2,
      overrideAccess: true,
    })
    return (
      res.docs.find((doc) => !doc.isHomepage && buildPageUrl(doc) === targetUrl) ||
      null
    )
  } catch {
    return null
  }
}

export async function getAllCMSPageSegments(): Promise<string[][]> {
  const payload = await tryGetPayload()
  if (!payload) return []
  try {
    const res = await payload.find({
      collection: 'pages',
      limit: 500,
      depth: 0,
      overrideAccess: true,
    })
    return res.docs
      .filter((doc) => !doc.isHomepage)
      .map((doc) => buildPageUrl(doc).replace(/^\//, '').split('/').filter(Boolean))
      .filter((segs) => segs.length > 0)
  } catch {
    return []
  }
}

export function getSiteData(): SiteData {
  return siteData
}

export function getHomepage(): HomepageBlock[] {
  return homepageBlocks
}

export function getOverviewPage(key: string): StaticOverviewPage | undefined {
  return overviewPages[key]
}

// Note: each collection loader below falls back to src/content/static/ only when
// the CMS collection has 0 documents (totalDocs === 0). Remove fallbacks after Phase 11 seed.

export async function getEmirates(): Promise<EmirateItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'emirates',
        sort: 'sortOrder',
        limit: 100,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return res.docs.map(mapEmirate)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return emirates
}

export async function getEmirate(slug: string): Promise<EmirateItem | undefined> {
  const items = await getEmirates()
  return items.find((e) => e.slug === slug)
}

export async function getDayTrips(filter?: { emirate?: string }): Promise<DayTripItem[]> {
  const payload = await tryGetPayload()
  let items: DayTripItem[] = dayTrips
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'dayTrips',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) items = res.docs.map(mapDayTrip)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  if (!filter?.emirate) return items
  return items.filter((t) => t.emirate === filter.emirate)
}

export async function getDayTrip(slug: string): Promise<DayTripItem | undefined> {
  const items = await getDayTrips()
  return items.find((t) => t.slug === slug)
}

export async function getPackages(filter?: { emirateName?: string }): Promise<PackageItem[]> {
  const payload = await tryGetPayload()
  let items: PackageItem[] = packages
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'packages',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) items = res.docs.map(mapPackage)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  if (!filter?.emirateName) return items
  return items.filter((p) => p.route.includes(filter.emirateName!))
}

export async function getPackage(slug: string): Promise<PackageItem | undefined> {
  const items = await getPackages()
  return items.find((p) => p.slug === slug)
}

export async function getTickets(filter?: { emirateName?: string }): Promise<TicketItem[]> {
  const payload = await tryGetPayload()
  let items: TicketItem[] = tickets
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'tickets',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) items = res.docs.map(mapTicket)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  if (!filter?.emirateName) return items
  return items.filter((t) => t.emirate === filter.emirateName)
}

export async function getAdventures(filter?: { emirate?: string }): Promise<AdventureItem[]> {
  const payload = await tryGetPayload()
  let items: AdventureItem[] = adventures
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'adventures',
        sort: 'sortOrder',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) items = res.docs.map(mapAdventure)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  if (!filter?.emirate) return items
  return items.filter((a) => a.emirate === filter.emirate)
}

export async function getHolidayStyles(): Promise<HolidayStyleItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'holidayStyles',
        sort: 'sortOrder',
        limit: 100,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return res.docs.map(mapHolidayStyle)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return holidayStyles
}

export async function getHolidayStyle(slug: string): Promise<HolidayStyleItem | undefined> {
  const items = await getHolidayStyles()
  return items.find((s) => s.slug === slug)
}

export async function getDestinations(filter?: { styleSlug?: string }): Promise<DestinationItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      if (filter?.styleSlug) {
        const styleRes = await payload.find({
          collection: 'holidayStyles',
          where: { slug: { equals: filter.styleSlug } },
          limit: 1,
          depth: 2,
          overrideAccess: true,
        })
        const styleDoc = styleRes.docs[0]
        if (styleDoc) {
          const ordered = (styleDoc.destinations || []).filter(
            (d): d is Exclude<typeof d, number> => typeof d === 'object' && d !== null,
          )
          if (ordered.length > 0) {
            return ordered.map((d) => mapDestination(d, styleDoc.slug, styleDoc.title))
          }
        }
      }
      const res = await payload.find({
        collection: 'destinations',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) {
        const mapped = res.docs.map((d) => mapDestination(d))
        if (!filter?.styleSlug) return mapped
        return mapped.filter((d) => d.styleSlug === filter.styleSlug)
      }
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  if (!filter?.styleSlug) return destinations
  return destinations.filter((d) => d.styleSlug === filter.styleSlug)
}

export async function getB2BServices(): Promise<B2BServiceItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'b2bServices',
        sort: 'sortOrder',
        limit: 100,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return res.docs.map(mapB2BService)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return b2bServices
}

export async function getB2BService(slug: string): Promise<B2BServiceItem | undefined> {
  const items = await getB2BServices()
  return items.find((s) => s.slug === slug)
}

export async function getGuides(limit?: number): Promise<GuideItem[]> {
  const payload = await tryGetPayload()
  let items: GuideItem[] = guides
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'guides',
        sort: '-publishedDate',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) items = res.docs.map(mapGuide)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return typeof limit === 'number' ? items.slice(0, limit) : items
}

export async function getGuide(slug: string): Promise<GuideItem | undefined> {
  const items = await getGuides()
  return items.find((g) => g.slug === slug)
}

export async function getBlogPosts(): Promise<BlogPostItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'blogPosts',
        sort: '-publishedDate',
        limit: 200,
        depth: 2,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return res.docs.map(mapBlogPost)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return blogPosts
}

export async function getBlogPost(slug: string): Promise<BlogPostItem | undefined> {
  const items = await getBlogPosts()
  return items.find((p) => p.slug === slug)
}

export async function getFAQGroups(): Promise<FAQGroupItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'faqs',
        sort: 'sortOrder',
        limit: 200,
        depth: 1,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return mapFaqGroups(res.docs)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return faqGroups
}

export async function getPartners(): Promise<PartnerItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'partners',
        limit: 200,
        depth: 1,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return res.docs.map(mapPartner)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return partners
}

export async function getHomepagePartners(): Promise<Array<{ id: string; label: string }>> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'partners',
        where: { showOnHomepage: { equals: true } },
        limit: 20,
        depth: 1,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) {
        return res.docs.map((p) => ({
          id: String(p.id),
          label: p.name,
        }))
      }
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return homepagePartnerPlaceholders
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'testimonials',
        limit: 100,
        depth: 1,
        overrideAccess: true,
      })
      if (res.totalDocs > 0) return res.docs.map(mapTestimonial)
    } catch {
      // Fallback to static prototype data until Phase 11 seed; remove after Phase 11.
    }
  }
  return testimonials
}
