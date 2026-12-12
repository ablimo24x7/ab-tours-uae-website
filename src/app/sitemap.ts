import config from '@payload-config'
import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import { isPlaceholderText } from '@/lib/placeholder'
import { buildCollectionUrl, buildPageUrl } from '@/lib/urlResolver'
import { getSiteUrl } from '@/lib/siteUrl'

const STATIC_ROUTES = [
  '/',
  '/uae-experiences',
  '/uae-experiences/activities',
  '/uae-experiences/day-trips',
  '/uae-experiences/uae-packages',
  '/uae-experiences/attraction-tickets',
  '/international-holidays',
  '/international-holidays/bespoke-itineraries',
  '/b2b-corporate',
  '/about',
  '/about/company-profile',
  '/about/why-ab-tours',
  '/about/strategic-partners',
  '/about/testimonials',
  '/resources',
  '/resources/travel-guides',
  '/resources/blog',
  '/resources/faqs',
  '/contact',
  '/contact/request-a-quote',
  '/contact/consultation-request',
  '/contact/partner-enquiries',
  '/privacy-policy',
  '/terms',
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl()

  const entries = new Map<string, MetadataRoute.Sitemap[number]>()
  for (const route of STATIC_ROUTES) {
    entries.set(route, {
      url: `${baseUrl}${route === '/' ? '' : route}`,
      lastModified: new Date(),
    })
  }

  try {
    const payload = await getPayload({ config })
    const publishedWhere = { _status: { equals: 'published' } }

    const [
      pages,
      emirates,
      activities,
      dayTrips,
      packages,
      tickets,
      holidayStyles,
      b2bServices,
      guides,
      blogPosts,
    ] = await Promise.all([
      payload.find({ collection: 'pages', where: publishedWhere, limit: 500, depth: 1, overrideAccess: true }),
      payload.find({ collection: 'emirates', where: publishedWhere, limit: 100, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'activities', where: publishedWhere, limit: 200, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'dayTrips', where: publishedWhere, limit: 200, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'packages', where: publishedWhere, limit: 200, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'tickets', where: publishedWhere, limit: 200, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'holidayStyles', where: publishedWhere, limit: 100, depth: 1, overrideAccess: true }),
      payload.find({ collection: 'b2bServices', where: publishedWhere, limit: 100, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'guides', where: publishedWhere, limit: 200, depth: 0, overrideAccess: true }),
      payload.find({ collection: 'blogPosts', where: publishedWhere, limit: 200, depth: 0, overrideAccess: true }),
    ])

    const addDoc = (path: string, updatedAt: string, noindex?: boolean | null) => {
      if (noindex) {
        entries.delete(path)
        return
      }
      entries.set(path, {
        url: `${baseUrl}${path === '/' ? '' : path}`,
        lastModified: new Date(updatedAt),
      })
    }

    for (const doc of pages.docs) {
      addDoc(buildPageUrl(doc), doc.updatedAt, doc.meta?.noindex)
    }

    const routedGroups: Array<[string, Array<{ slug: string; updatedAt: string; meta?: { noindex?: boolean | null } }>]> = [
      ['emirates', emirates.docs],
      ['activities', activities.docs],
      ['dayTrips', dayTrips.docs],
      ['packages', packages.docs],
      ['tickets', tickets.docs],
      ['holidayStyles', holidayStyles.docs],
      ['b2bServices', b2bServices.docs],
      ['guides', guides.docs],
      [
        'blogPosts',
        blogPosts.docs.filter(
          (doc) =>
            !isPlaceholderText(doc.title) && !isPlaceholderText(doc.summary),
        ),
      ],
    ]

    for (const [slug, docs] of routedGroups) {
      for (const doc of docs) {
        addDoc(buildCollectionUrl(slug, doc.slug), doc.updatedAt, doc.meta?.noindex)
      }
    }

    for (const style of holidayStyles.docs) {
      for (const dest of style.destinations || []) {
        if (typeof dest === 'object' && dest !== null && 'slug' in dest && dest.slug) {
          addDoc(
            `/international-holidays/${style.slug}/${dest.slug}`,
            dest.updatedAt || style.updatedAt,
          )
        }
      }
    }
  } catch {
    // Fallback to static routes if DB is unavailable at build time
  }

  return Array.from(entries.values())
}
