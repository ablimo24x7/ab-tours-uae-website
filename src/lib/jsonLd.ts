import type { CrumbItem, FAQItem } from '@/components/types'

export function buildTravelAgencyJsonLd(args: {
  name: string
  url: string
  logo?: string
  address?: string
  telephone?: string
  sameAs?: string[]
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: args.name,
    url: args.url,
    ...(args.logo ? { logo: args.logo } : {}),
    ...(args.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: args.address,
            addressCountry: 'AE',
          },
        }
      : {}),
    ...(args.telephone ? { telephone: args.telephone } : {}),
    ...(args.sameAs && args.sameAs.length > 0 ? { sameAs: args.sameAs } : {}),
  }
}

export function buildBreadcrumbJsonLd(
  baseUrl: string,
  crumbs: CrumbItem[],
  currentPath: string,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.label,
      item: c.href ? `${baseUrl}${c.href}` : `${baseUrl}${currentPath}`,
    })),
  }
}

export function buildFaqPageJsonLd(items: FAQItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildArticleJsonLd(args: {
  title: string
  description: string
  url: string
  image?: string
  datePublished?: string
  publisherName?: string
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: args.title,
    description: args.description,
    mainEntityOfPage: args.url,
    ...(args.image ? { image: [args.image] } : {}),
    ...(args.datePublished ? { datePublished: args.datePublished } : {}),
    publisher: {
      '@type': 'Organization',
      name: args.publisherName || 'AB Tours UAE',
    },
  }
}
