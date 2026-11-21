import type { CollectionAfterChangeHook } from 'payload'
import { buildCollectionUrl, buildPageUrl } from '../lib/urlResolver'

function getDocUrl(collectionSlug: string, doc: Record<string, unknown> | undefined): string | null {
  if (!doc) return null
  if (collectionSlug === 'pages') {
    if (doc.isHomepage) return '/'
    return buildPageUrl(doc)
  }
  if (typeof doc.slug === 'string' && doc.slug) {
    return buildCollectionUrl(collectionSlug, doc.slug)
  }
  return null
}

export const createAutoRedirect: CollectionAfterChangeHook = async ({
  collection,
  doc,
  previousDoc,
  req,
}) => {
  const current = doc as Record<string, unknown> | undefined
  const prev = previousDoc as Record<string, unknown> | undefined

  if (!current || !prev) return doc
  if (current._status !== 'published' || prev._status !== 'published') return doc

  const oldPath = getDocUrl(collection.slug, prev)
  const newPath = getDocUrl(collection.slug, current)

  if (!oldPath || !newPath || oldPath === newPath) return doc

  try {
    // 1. Avoid redirect loops: remove any redirect starting at newPath
    const loopRedirects = await req.payload.find({
      collection: 'redirects',
      where: { from: { equals: newPath } },
      limit: 50,
      overrideAccess: true,
      req,
    })
    for (const r of loopRedirects.docs) {
      await req.payload.delete({
        collection: 'redirects',
        id: r.id,
        overrideAccess: true,
        req,
      })
    }

    // 2. Avoid redirect chains: update redirects whose target is oldPath to point to newPath
    const chainRedirects = await req.payload.find({
      collection: 'redirects',
      where: { 'to.url': { equals: oldPath } },
      limit: 100,
      overrideAccess: true,
      req,
    })
    for (const r of chainRedirects.docs) {
      await req.payload.update({
        collection: 'redirects',
        id: r.id,
        data: {
          to: {
            type: 'custom',
            url: newPath,
          },
        },
        overrideAccess: true,
        req,
      })
    }

    // 3. Create or update the 301 redirect from oldPath -> newPath
    const existing = await req.payload.find({
      collection: 'redirects',
      where: { from: { equals: oldPath } },
      limit: 1,
      overrideAccess: true,
      req,
    })

    if (existing.docs[0]) {
      await req.payload.update({
        collection: 'redirects',
        id: existing.docs[0].id,
        data: {
          type: '301',
          to: {
            type: 'custom',
            url: newPath,
          },
        },
        overrideAccess: true,
        req,
      })
    } else {
      await req.payload.create({
        collection: 'redirects',
        data: {
          from: oldPath,
          type: '301',
          to: {
            type: 'custom',
            url: newPath,
          },
        },
        overrideAccess: true,
        req,
      })
    }
  } catch {
    // Never block saving a document if redirect creation fails
  }

  return doc
}
