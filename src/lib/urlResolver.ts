export const COLLECTION_URL_PREFIX: Record<string, string> = {
  emirates: '/uae-experiences',
  activities: '/uae-experiences/activities',
  dayTrips: '/uae-experiences/day-trips',
  packages: '/uae-experiences/uae-packages',
  tickets: '/uae-experiences/attraction-tickets',
  holidayStyles: '/international-holidays',
  b2bServices: '/b2b-corporate',
  guides: '/resources/travel-guides',
  blogPosts: '/resources/blog',
}

export function buildCollectionUrl(collection: string, slug: string): string {
  const prefix = COLLECTION_URL_PREFIX[collection]
  if (!prefix) return `/${slug}`
  return `${prefix}/${slug}`
}

export function buildPageUrl(doc: {
  isHomepage?: boolean | null
  slug?: string | null
  breadcrumbs?: Array<{ url?: string | null }> | null
}): string {
  if (doc.isHomepage) return '/'
  const lastCrumb = doc.breadcrumbs?.[doc.breadcrumbs.length - 1]?.url
  if (lastCrumb && typeof lastCrumb === 'string') {
    return lastCrumb.startsWith('/') ? lastCrumb : `/${lastCrumb}`
  }
  return doc.slug ? `/${doc.slug}` : '/'
}
