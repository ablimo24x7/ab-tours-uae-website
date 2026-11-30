import type { Metadata } from 'next'
import {
  getActivity,
  getB2BService,
  getBlogPost,
  getDayTrip,
  getDestinationForStyle,
  getEmirate,
  getGuide,
  getHolidayStyle,
  getHomepagePageFromCMS,
  getPackage,
  getPageByPathFromCMS,
  getSeoForCollectionDoc,
  getTicket,
} from '@/content'
import { getCMSSiteShell } from '@/content/globals'
import type { Media } from '@/payload-types'

const STATIC_TITLES: Record<string, { title: string; description: string }> = {
  '/uae-experiences/activities': {
    title: 'Activities',
    description:
      'Iconic UAE activities, expertly arranged standalone or bundled into your trip.',
  },
  '/uae-experiences/day-trips': {
    title: 'Day Trips',
    description:
      'Full days out from Dubai with a guide and private transport — the easiest way to see more of the Emirates.',
  },
  '/uae-experiences/uae-packages': {
    title: 'UAE Packages',
    description:
      'Packages in one emirate or across several, tailored to your dates, pace and budget.',
  },
  '/uae-experiences/attraction-tickets': {
    title: 'Attraction Tickets',
    description:
      'Tickets for the UAE’s best-known attractions, arranged by our team.',
  },
  '/international-holidays/bespoke-itineraries': {
    title: 'Bespoke Itineraries',
    description:
      'A holiday designed from a blank page — around your dates, interests and budget.',
  },
  '/about/company-profile': {
    title: 'Company Profile',
    description: 'The destination management company of AB Group, based in the UAE.',
  },
  '/about/why-ab-tours': {
    title: 'Why AB Tours',
    description: 'Six reasons guests and partners choose AB Tours UAE.',
  },
  '/about/strategic-partners': {
    title: 'Strategic Partners',
    description: 'Hotels, attractions, airlines and suppliers we work with.',
  },
  '/about/testimonials': {
    title: 'Testimonials',
    description: 'What guests and partners say about travelling with us.',
  },
  '/resources/travel-guides': {
    title: 'Travel Guides',
    description: 'Practical guides to plan with confidence.',
  },
  '/resources/blog': {
    title: 'Blog',
    description: 'Stories and news from the AB Tours UAE team.',
  },
  '/resources/faqs': {
    title: 'FAQs',
    description: 'Quick answers to common questions.',
  },
  '/contact': {
    title: 'Contact',
    description: 'Choose the best way to start. Every request reaches a real person on our UAE team.',
  },
  '/contact/request-a-quote': {
    title: 'Request a Quote',
    description: 'Three short steps. A travel designer replies with a tailored proposal.',
  },
  '/contact/consultation-request': {
    title: 'Book a Consultation',
    description: 'A 20-minute conversation with a travel designer.',
  },
  '/contact/partner-enquiries': {
    title: 'Partner Enquiries',
    description: 'For travel agencies, tour operators, suppliers and corporate partners.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: 'How AB Tours UAE collects and handles enquiry details.',
  },
  '/terms': {
    title: 'Terms & Conditions',
    description: 'Website terms and enquiry conditions for AB Tours UAE.',
  },
}

export async function buildPageMetadata(
  segments: string[],
  isDraft: boolean,
): Promise<Metadata> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  ).replace(/\/$/, '')
  const path = segments.length === 0 ? '/' : `/${segments.join('/')}`
  const canonical = `${baseUrl}${path === '/' ? '' : path}`

  const shell = await getCMSSiteShell()
  let title = 'AB Tours UAE'
  let description =
    shell.defaultSeoDescription || 'AB Tours UAE — Destination Management Company'
  let imageUrl = shell.shareImageUrl || undefined
  let noindex = false

  if (segments.length === 0) {
    const home = await getHomepagePageFromCMS(isDraft)
    if (home?.meta?.title) title = home.meta.title
    if (home?.meta?.description) description = home.meta.description
    if (home?.meta?.noindex) noindex = true
    const mImg = home?.meta?.image as Media | number | null | undefined
    if (mImg && typeof mImg === 'object' && mImg.url) imageUrl = mImg.url
  } else {
    const cmsPage = await getPageByPathFromCMS(segments, isDraft)
    if (cmsPage) {
      title = cmsPage.meta?.title || `${cmsPage.title} | AB Tours UAE`
      if (cmsPage.meta?.description) description = cmsPage.meta.description
      if (cmsPage.meta?.noindex) noindex = true
      const mImg = cmsPage.meta?.image as Media | number | null | undefined
      if (mImg && typeof mImg === 'object' && mImg.url) imageUrl = mImg.url
    } else {
      const [a, b, c] = segments
      if (a === 'uae-experiences' && b === 'activities' && c) {
        const [item, seo] = await Promise.all([
          getActivity(c, isDraft),
          getSeoForCollectionDoc('activities', c, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.shortDescription || item.title
          imageUrl = seo?.imageUrl || item.cardImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'uae-experiences' && b === 'day-trips' && c) {
        const [item, seo] = await Promise.all([
          getDayTrip(c, isDraft),
          getSeoForCollectionDoc('dayTrips', c, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.shortDescription
          imageUrl = seo?.imageUrl || item.cardImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'uae-experiences' && b === 'attraction-tickets' && c) {
        const [item, seo] = await Promise.all([
          getTicket(c, isDraft),
          getSeoForCollectionDoc('tickets', c, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || `${item.title} — ${item.emirate || 'UAE'} attraction tickets`
          imageUrl = seo?.imageUrl || item.cardImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'uae-experiences' && b === 'uae-packages' && c) {
        const [item, seo] = await Promise.all([
          getPackage(c, isDraft),
          getSeoForCollectionDoc('packages', c, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.intro
          imageUrl = seo?.imageUrl || item.cardImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'uae-experiences' && b && !c && !STATIC_TITLES[path]) {
        const [item, seo] = await Promise.all([
          getEmirate(b, isDraft),
          getSeoForCollectionDoc('emirates', b, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.name} | AB Tours UAE`
          description = seo?.description || item.tagline
          imageUrl = seo?.imageUrl || item.heroImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'international-holidays' && b && c) {
        const match = await getDestinationForStyle(b, c, isDraft)
        if (match) {
          title = `${match.destination.name} — ${match.style.title} | AB Tours UAE`
          description =
            match.destination.shortDescription || match.style.lead || description
          imageUrl = match.destination.cardImage.url || imageUrl
        }
      } else if (a === 'international-holidays' && b && !c) {
        const [item, seo] = await Promise.all([
          getHolidayStyle(b, isDraft),
          getSeoForCollectionDoc('holidayStyles', b, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.lead
          imageUrl = seo?.imageUrl || item.heroImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        } else if (STATIC_TITLES[path]) {
          title = `${STATIC_TITLES[path].title} | AB Tours UAE`
          description = STATIC_TITLES[path].description
        }
      } else if (a === 'b2b-corporate' && b && !c) {
        const [item, seo] = await Promise.all([
          getB2BService(b, isDraft),
          getSeoForCollectionDoc('b2bServices', b, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.lead
          imageUrl = seo?.imageUrl || item.heroImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'resources' && b === 'travel-guides' && c) {
        const [item, seo] = await Promise.all([
          getGuide(c, isDraft),
          getSeoForCollectionDoc('guides', c, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.intro
          imageUrl = seo?.imageUrl || item.cardImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (a === 'resources' && b === 'blog' && c) {
        const [item, seo] = await Promise.all([
          getBlogPost(c, isDraft),
          getSeoForCollectionDoc('blogPosts', c, isDraft),
        ])
        if (item) {
          title = seo?.title || `${item.title} | AB Tours UAE`
          description = seo?.description || item.summary
          imageUrl = seo?.imageUrl || item.cardImage.url || imageUrl
          noindex = Boolean(seo?.noindex)
        }
      } else if (STATIC_TITLES[path]) {
        title = `${STATIC_TITLES[path].title} | AB Tours UAE`
        description = STATIC_TITLES[path].description
      }
    }
  }

  const absoluteImage =
    imageUrl && imageUrl.startsWith('/') ? `${baseUrl}${imageUrl}` : imageUrl

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'AB Tours UAE',
      type: 'website',
      ...(absoluteImage ? { images: [{ url: absoluteImage }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(absoluteImage ? { images: [absoluteImage] } : {}),
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  }
}
