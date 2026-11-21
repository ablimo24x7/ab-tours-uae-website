import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook } from 'payload'
import { buildCollectionUrl, buildPageUrl } from '../lib/urlResolver'

export const revalidatePage: CollectionAfterChangeHook = ({
  collection,
  doc,
}) => {
  try {
    if (collection.slug === 'pages') {
      const url = buildPageUrl(doc)
      revalidatePath(url)
      revalidatePath('/')
    } else if (typeof doc?.slug === 'string') {
      const url = buildCollectionUrl(collection.slug, doc.slug)
      revalidatePath(url)
      revalidatePath('/')
    }
  } catch {
    // Ignore when running outside a Next.js server request (e.g. CLI scripts)
  }
  return doc
}
