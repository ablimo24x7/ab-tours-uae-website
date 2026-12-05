import { APIError, type CollectionBeforeValidateHook } from 'payload'
import { COLLECTION_URL_PREFIX, buildCollectionUrl } from '../lib/urlResolver'

const formatSlug = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

async function resolvePageCandidateUrl(
  data: Record<string, unknown>,
  originalDoc: Record<string, unknown> | undefined,
  req: Parameters<CollectionBeforeValidateHook>[0]['req'],
): Promise<string> {
  const isHomepage = data.isHomepage ?? originalDoc?.isHomepage
  if (isHomepage) return '/'

  const rawSlug =
    typeof data.slug === 'string' && data.slug.trim()
      ? formatSlug(data.slug)
      : typeof data.title === 'string' && data.title.trim()
        ? formatSlug(data.title)
        : typeof originalDoc?.slug === 'string'
          ? originalDoc.slug
          : ''

  if (!rawSlug) return ''

  const parentVal = data.parent !== undefined ? data.parent : originalDoc?.parent
  const parentId =
    parentVal && typeof parentVal === 'object' && 'id' in parentVal
      ? (parentVal as { id: string | number }).id
      : (parentVal as string | number | null | undefined)

  if (!parentId) return `/${rawSlug}`

  const parentDoc = await req.payload.findByID({
    collection: 'pages',
    id: parentId,
    depth: 0,
    select: {
      slug: true,
      breadcrumbs: true,
    },
    overrideAccess: true,
    req,
  })

  const parentCrumbs = Array.isArray(parentDoc?.breadcrumbs)
    ? parentDoc.breadcrumbs
    : []
  const lastParentUrl = parentCrumbs[parentCrumbs.length - 1]?.url
  const base =
    typeof lastParentUrl === 'string' && lastParentUrl.length > 0
      ? lastParentUrl.replace(/\/$/, '')
      : parentDoc?.slug
        ? `/${parentDoc.slug}`
        : ''

  return `${base}/${rawSlug}`
}

export const checkUrlClash: CollectionBeforeValidateHook = async ({
  collection,
  data,
  originalDoc,
  req,
}) => {
  if (!data) return data

  const currentId = originalDoc?.id

  if (collection.slug === 'pages') {
    const candidateUrl = await resolvePageCandidateUrl(data, originalDoc, req)
    if (!candidateUrl) return data

    if (candidateUrl === '/') {
      const existingHome = await req.payload.find({
        collection: 'pages',
        where: {
          and: [
            { isHomepage: { equals: true } },
            ...(currentId ? [{ id: { not_equals: currentId } }] : []),
          ],
        },
        depth: 0,
        limit: 1,
        select: {},
        overrideAccess: true,
        req,
      })
      if (existingHome.totalDocs > 0) {
        throw new APIError(
          'Another page is already set as the homepage. Unset it first before assigning a new homepage.',
          400,
        )
      }
      return data
    }

    // Check against other Pages by full nested breadcrumb URL
    const allPages = await req.payload.find({
      collection: 'pages',
      limit: 500,
      depth: 0,
      select: {
        title: true,
        slug: true,
        breadcrumbs: true,
        parent: true,
      },
      overrideAccess: true,
      req,
      where: currentId ? { id: { not_equals: currentId } } : undefined,
    })

    const clashingPage = allPages.docs.find((doc) => {
      const crumbs = Array.isArray(doc.breadcrumbs) ? doc.breadcrumbs : []
      const lastUrl = crumbs[crumbs.length - 1]?.url
      const docUrl =
        typeof lastUrl === 'string' && lastUrl
          ? lastUrl
          : doc.slug
            ? `/${doc.slug}`
            : ''
      return docUrl === candidateUrl
    })

    if (clashingPage) {
      throw new APIError(
        `The URL "${candidateUrl}" already belongs to another page ("${clashingPage.title}").`,
        400,
      )
    }

    // Check against typed routed collections
    for (const [colSlug, prefix] of Object.entries(COLLECTION_URL_PREFIX)) {
      if (candidateUrl.startsWith(`${prefix}/`)) {
        const tailSlug = candidateUrl.slice(prefix.length + 1)
        if (!tailSlug.includes('/')) {
          const match = await req.payload.find({
            collection: colSlug as keyof typeof COLLECTION_URL_PREFIX & 'emirates',
            where: { slug: { equals: tailSlug } },
            depth: 0,
            limit: 1,
            select: {},
            overrideAccess: true,
            req,
          })
          if (match.totalDocs > 0) {
            throw new APIError(
              `The URL "${candidateUrl}" already belongs to an item in ${colSlug}.`,
              400,
            )
          }
        }
      }
    }

    return data
  }

  // Typed routed collections: ensure their URL doesn't clash with a Page at the same nested URL
  const rawSlug =
    typeof data.slug === 'string' && data.slug.trim()
      ? formatSlug(data.slug)
      : typeof data.title === 'string' && data.title.trim()
        ? formatSlug(data.title)
        : typeof data.name === 'string' && data.name.trim()
          ? formatSlug(data.name)
          : typeof originalDoc?.slug === 'string'
            ? originalDoc.slug
            : ''

  if (!rawSlug) return data

  const candidateUrl = buildCollectionUrl(collection.slug, rawSlug)
  const pagesRes = await req.payload.find({
    collection: 'pages',
    where: {
      'breadcrumbs.url': { equals: candidateUrl },
    },
    limit: 10,
    depth: 0,
    select: {
      title: true,
      slug: true,
      breadcrumbs: true,
    },
    overrideAccess: true,
    req,
  })

  const clashingPage = pagesRes.docs.find((doc) => {
    const crumbs = Array.isArray(doc.breadcrumbs) ? doc.breadcrumbs : []
    const lastUrl = crumbs[crumbs.length - 1]?.url
    return lastUrl === candidateUrl
  })

  if (clashingPage) {
    throw new APIError(
      `The URL "${candidateUrl}" already belongs to the page "${clashingPage.title}".`,
      400,
    )
  }

  return data
}
