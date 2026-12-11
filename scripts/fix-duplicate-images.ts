import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import {
  ACTIVITY_DISTINCT_IMAGES,
  PACKAGE_DISTINCT_IMAGES,
  TICKET_DISTINCT_IMAGES,
} from '../src/seed/distinctImageMap'

const ASSETS_DIR = path.resolve(process.cwd(), 'scripts', 'assets', 'distinct')

function isSharedSeedImage(mediaDoc: unknown): boolean {
  if (!mediaDoc) return true
  if (typeof mediaDoc === 'object' && 'filename' in mediaDoc) {
    const filename = String((mediaDoc as { filename?: string }).filename || '')
    return !filename || filename.startsWith('unsplash-')
  }
  return false
}

async function ensureDistinctMedia(
  payload: Payload,
  filename: string,
  alt: string,
  dryRun: boolean,
): Promise<number> {
  const absPath = path.join(ASSETS_DIR, filename)
  if (!fs.existsSync(absPath)) {
    throw new Error(`[fix-duplicate-images] Missing asset file: ${absPath}`)
  }
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
    select: { filename: true },
    overrideAccess: true,
  })
  if (existing.docs[0]) {
    return existing.docs[0].id
  }
  if (dryRun) {
    return 0
  }
  const buffer = fs.readFileSync(absPath)
  const created = await payload.create({
    collection: 'media',
    data: {
      alt: alt || 'AB Tours UAE',
      caption: 'Client content',
    },
    file: {
      data: buffer,
      mimetype: 'image/jpeg',
      name: filename,
      size: buffer.length,
    },
    overrideAccess: true,
  })
  return created.id
}

async function run() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const allowProduction = args.includes('--allow-production')

  const dbUri = process.env.DATABASE_URI || process.env.DATABASE_URL || ''
  const isProdDb =
    process.env.VERCEL_ENV === 'production' ||
    (process.env.NODE_ENV === 'production' && !dbUri.includes('localhost'))

  if (isProdDb && !allowProduction && !dryRun) {
    console.error(
      '[fix-duplicate-images] Refusing to write to production without --allow-production (or use --dry-run).',
    )
    process.exit(1)
  }

  for (const filename of [
    ...Object.values(TICKET_DISTINCT_IMAGES),
    ...Object.values(ACTIVITY_DISTINCT_IMAGES),
    ...Object.values(PACKAGE_DISTINCT_IMAGES).flatMap((p) => [
      ...(p.card ? [p.card] : []),
      ...Object.values(p.days || {}),
    ]),
  ]) {
    const absPath = path.join(ASSETS_DIR, filename)
    if (!fs.existsSync(absPath)) {
      throw new Error(`[fix-duplicate-images] Missing required asset: ${absPath}`)
    }
  }

  const payload = await getPayload({ config })
  let updated = 0
  let skippedClient = 0

  // 1. Tickets
  const ticketsRes = await payload.find({
    collection: 'tickets',
    limit: 100,
    depth: 1,
    overrideAccess: true,
  })
  for (const doc of ticketsRes.docs) {
    const targetFile = TICKET_DISTINCT_IMAGES[doc.slug]
    if (!targetFile) continue
    if (!isSharedSeedImage(doc.image)) {
      skippedClient++
      continue
    }
    const mediaId = await ensureDistinctMedia(payload, targetFile, doc.name, dryRun)
    console.log(`[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}ticket ${doc.slug} -> ${targetFile}`)
    if (!dryRun) {
      await payload.update({
        collection: 'tickets',
        id: doc.id,
        data: { image: mediaId },
        overrideAccess: true,
      })
    }
    updated++
  }

  // 2. Activities
  const activitiesRes = await payload.find({
    collection: 'activities',
    limit: 100,
    depth: 1,
    overrideAccess: true,
  })
  for (const doc of activitiesRes.docs) {
    const targetFile = ACTIVITY_DISTINCT_IMAGES[doc.slug]
    if (!targetFile) continue
    if (!isSharedSeedImage(doc.cardImage)) {
      skippedClient++
      continue
    }
    const mediaId = await ensureDistinctMedia(payload, targetFile, doc.title, dryRun)
    console.log(`[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}activity ${doc.slug} -> ${targetFile}`)
    if (!dryRun) {
      await payload.update({
        collection: 'activities',
        id: doc.id,
        data: { cardImage: mediaId },
        overrideAccess: true,
      })
    }
    updated++
  }

  // 3. Packages
  const packagesRes = await payload.find({
    collection: 'packages',
    limit: 50,
    depth: 1,
    overrideAccess: true,
  })
  for (const doc of packagesRes.docs) {
    const map = PACKAGE_DISTINCT_IMAGES[doc.slug]
    if (!map) continue

    const updateData: Record<string, unknown> = {}
    let changed = false

    if (map.card && isSharedSeedImage(doc.mainImage)) {
      const mediaId = await ensureDistinctMedia(payload, map.card, doc.title, dryRun)
      updateData.mainImage = mediaId
      changed = true
      console.log(`[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}package ${doc.slug} mainImage -> ${map.card}`)
    } else if (map.card) {
      skippedClient++
    }

    if (map.days && Array.isArray(doc.itinerary)) {
      const nextItinerary = []
      for (let i = 0; i < doc.itinerary.length; i++) {
        const day = doc.itinerary[i]
        const dayFile = map.days[i]
        if (dayFile && isSharedSeedImage(day.image)) {
          const mediaId = await ensureDistinctMedia(payload, dayFile, day.title, dryRun)
          nextItinerary.push({
            id: day.id,
            place: day.place,
            title: day.title,
            text: day.text,
            image: mediaId,
          })
          changed = true
          console.log(`[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}package ${doc.slug} day ${i + 1} -> ${dayFile}`)
        } else {
          if (dayFile) skippedClient++
          const existingImgId =
            day.image && typeof day.image === 'object' && 'id' in day.image
              ? day.image.id
              : day.image
          nextItinerary.push({
            id: day.id,
            place: day.place,
            title: day.title,
            text: day.text,
            image: existingImgId || undefined,
          })
        }
      }
      if (changed) {
        updateData.itinerary = nextItinerary
      }
    }

    if (changed) {
      if (!dryRun) {
        await payload.update({
          collection: 'packages',
          id: doc.id,
          data: updateData,
          overrideAccess: true,
        })
      }
      updated++
    }
  }

  console.log(
    `[fix-duplicate-images] Done. updatedDocs=${updated} skippedClientSet=${skippedClient}`,
  )
  process.exit(0)
}

run().catch((err) => {
  console.error('[fix-duplicate-images] Fatal error:', err)
  process.exit(1)
})
