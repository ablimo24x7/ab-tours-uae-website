import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'
import { buildCollectionUrl, buildPageUrl } from '../lib/urlResolver'

function revalidateDocPaths(
  collectionSlug: string,
  doc: Record<string, unknown> | undefined,
  previousDoc?: Record<string, unknown>,
) {
  try {
    revalidatePath('/', 'layout')

    if (collectionSlug === 'pages') {
      if (doc) revalidatePath(buildPageUrl(doc))
      if (previousDoc) revalidatePath(buildPageUrl(previousDoc))
    } else {
      if (typeof doc?.slug === 'string') {
        revalidatePath(buildCollectionUrl(collectionSlug, doc.slug))
      }
      if (typeof previousDoc?.slug === 'string') {
        revalidatePath(buildCollectionUrl(collectionSlug, previousDoc.slug))
      }
    }
  } catch {
    // Ignore when running outside a Next.js server request (e.g. CLI scripts)
  }
}

export const revalidatePage: CollectionAfterChangeHook = ({
  collection,
  doc,
  previousDoc,
}) => {
  revalidateDocPaths(
    collection.slug,
    doc as Record<string, unknown> | undefined,
    previousDoc as Record<string, unknown> | undefined,
  )
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({
  collection,
  doc,
}) => {
  revalidateDocPaths(collection.slug, doc as Record<string, unknown> | undefined)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc }) => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Ignore outside Next.js server request
  }
  return doc
}
