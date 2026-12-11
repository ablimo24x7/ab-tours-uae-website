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
const LIVE_API_DEFAULT = 'https://ab-tours-uae-website.vercel.app'

interface MediaRefInfo {
  id: number | null
  filename: string
}

function getMediaRef(mediaDoc: unknown): MediaRefInfo {
  if (!mediaDoc) return { id: null, filename: '' }
  if (typeof mediaDoc === 'number') return { id: mediaDoc, filename: '' }
  if (typeof mediaDoc === 'object') {
    const obj = mediaDoc as { id?: number | string; filename?: string }
    const id = typeof obj.id === 'number' ? obj.id : Number(obj.id) || null
    const filename = typeof obj.filename === 'string' ? obj.filename : ''
    return { id, filename }
  }
  return { id: null, filename: '' }
}

function shouldReplaceImage(
  ref: MediaRefInfo,
  sharedMediaIds: Set<number>,
): { replace: boolean; reason: string } {
  if (ref.id === null) {
    return { replace: true, reason: 'no image set' }
  }
  if (ref.filename.startsWith('unsplash-')) {
    return { replace: true, reason: `unsplash placeholder (${ref.filename})` }
  }
  if (sharedMediaIds.has(ref.id)) {
    return { replace: true, reason: `shared media ID ${ref.id} (${ref.filename || 'unknown'})` }
  }
  return {
    replace: false,
    reason: `unique client-set image (media ID ${ref.id}, ${ref.filename || 'unknown'})`,
  }
}

async function ensureDistinctMedia(
  payload: Payload | null,
  filename: string,
  alt: string,
  dryRun: boolean,
): Promise<number> {
  const absPath = path.join(ASSETS_DIR, filename)
  if (!fs.existsSync(absPath)) {
    throw new Error(`[fix-duplicate-images] Missing asset file: ${absPath}`)
  }
  if (dryRun || !payload) {
    return 0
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

async function fetchLiveCollection<T>(baseUrl: string, collection: string): Promise<T[]> {
  const res = await fetch(`${baseUrl}/api/${collection}?limit=200&depth=1`)
  if (!res.ok) {
    throw new Error(`Failed to fetch ${baseUrl}/api/${collection}: HTTP ${res.status}`)
  }
  const json = (await res.json()) as { docs?: T[] }
  return json.docs || []
}

async function run() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const allowProduction = args.includes('--allow-production')
  const useLiveApi = args.includes('--live-api')
  const liveBaseArg = args.find((a) => a.startsWith('--live-api='))
  const liveBaseUrl = liveBaseArg ? liveBaseArg.split('=')[1] : LIVE_API_DEFAULT

  if (useLiveApi && !dryRun) {
    console.error('[fix-duplicate-images] --live-api is read-only and requires --dry-run.')
    process.exit(1)
  }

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

  const payload = useLiveApi ? null : await getPayload({ config })

  const ticketDocs = payload
    ? (
        await payload.find({
          collection: 'tickets',
          limit: 100,
          depth: 1,
          overrideAccess: true,
        })
      ).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        name: string
        image?: unknown
      }>(liveBaseUrl, 'tickets')

  const activityDocs = payload
    ? (
        await payload.find({
          collection: 'activities',
          limit: 100,
          depth: 1,
          overrideAccess: true,
        })
      ).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        title: string
        cardImage?: unknown
      }>(liveBaseUrl, 'activities')

  const packageDocs = payload
    ? (
        await payload.find({
          collection: 'packages',
          limit: 50,
          depth: 1,
          overrideAccess: true,
        })
      ).docs
    : await fetchLiveCollection<{
        id: number
        slug: string
        title: string
        mainImage?: unknown
        itinerary?: Array<{
          id?: string | null
          place: string
          title: string
          text: string
          image?: unknown
        }> | null
      }>(liveBaseUrl, 'packages')

  // Count how many distinct items use each media ID across tickets, activities, and packages
  const mediaItemUsers = new Map<number, Set<string>>()
  const recordMediaUse = (ref: MediaRefInfo, itemKey: string) => {
    if (ref.id === null) return
    let set = mediaItemUsers.get(ref.id)
    if (!set) {
      set = new Set<string>()
      mediaItemUsers.set(ref.id, set)
    }
    set.add(itemKey)
  }

  for (const doc of ticketDocs) {
    recordMediaUse(getMediaRef(doc.image), `ticket:${doc.slug}`)
  }
  for (const doc of activityDocs) {
    recordMediaUse(getMediaRef(doc.cardImage), `activity:${doc.slug}`)
  }
  for (const doc of packageDocs) {
    recordMediaUse(getMediaRef(doc.mainImage), `package:${doc.slug}`)
    for (const day of doc.itinerary || []) {
      recordMediaUse(getMediaRef(day.image), `package:${doc.slug}`)
    }
  }

  const sharedMediaIds = new Set<number>()
  for (const [mediaId, users] of mediaItemUsers.entries()) {
    if (users.size > 1) {
      sharedMediaIds.add(mediaId)
    }
  }

  let updated = 0
  let skippedClient = 0

  // 1. Tickets
  for (const doc of ticketDocs) {
    const targetFile = TICKET_DISTINCT_IMAGES[doc.slug]
    if (!targetFile) continue
    const ref = getMediaRef(doc.image)
    const check = shouldReplaceImage(ref, sharedMediaIds)
    if (!check.replace) {
      console.log(`[fix-duplicate-images] SKIP ticket ${doc.slug}: ${check.reason}`)
      skippedClient++
      continue
    }
    const mediaId = await ensureDistinctMedia(payload, targetFile, doc.name, dryRun)
    console.log(
      `[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}REPLACE ticket ${doc.slug} (${check.reason}) -> ${targetFile}`,
    )
    if (!dryRun && payload) {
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
  for (const doc of activityDocs) {
    const targetFile = ACTIVITY_DISTINCT_IMAGES[doc.slug]
    if (!targetFile) continue
    const ref = getMediaRef(doc.cardImage)
    const check = shouldReplaceImage(ref, sharedMediaIds)
    if (!check.replace) {
      console.log(`[fix-duplicate-images] SKIP activity ${doc.slug}: ${check.reason}`)
      skippedClient++
      continue
    }
    const mediaId = await ensureDistinctMedia(payload, targetFile, doc.title, dryRun)
    console.log(
      `[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}REPLACE activity ${doc.slug} (${check.reason}) -> ${targetFile}`,
    )
    if (!dryRun && payload) {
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
  for (const doc of packageDocs) {
    const map = PACKAGE_DISTINCT_IMAGES[doc.slug]
    if (!map) continue

    const updateData: Record<string, unknown> = {}
    let changed = false

    if (map.card) {
      const ref = getMediaRef(doc.mainImage)
      const check = shouldReplaceImage(ref, sharedMediaIds)
      if (check.replace) {
        const mediaId = await ensureDistinctMedia(payload, map.card, doc.title, dryRun)
        updateData.mainImage = mediaId
        changed = true
        console.log(
          `[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}REPLACE package ${doc.slug} mainImage (${check.reason}) -> ${map.card}`,
        )
      } else {
        console.log(
          `[fix-duplicate-images] SKIP package ${doc.slug} mainImage: ${check.reason}`,
        )
        skippedClient++
      }
    }

    if (map.days && Array.isArray(doc.itinerary)) {
      const nextItinerary = []
      for (let i = 0; i < doc.itinerary.length; i++) {
        const day = doc.itinerary[i]
        const dayFile = map.days[i]
        if (dayFile) {
          const ref = getMediaRef(day.image)
          const check = shouldReplaceImage(ref, sharedMediaIds)
          if (check.replace) {
            const mediaId = await ensureDistinctMedia(payload, dayFile, day.title, dryRun)
            nextItinerary.push({
              id: day.id,
              place: day.place,
              title: day.title,
              text: day.text,
              image: mediaId,
            })
            changed = true
            console.log(
              `[fix-duplicate-images] ${dryRun ? '[dry-run] ' : ''}REPLACE package ${doc.slug} day ${i + 1} (${check.reason}) -> ${dayFile}`,
            )
            continue
          }
          console.log(
            `[fix-duplicate-images] SKIP package ${doc.slug} day ${i + 1}: ${check.reason}`,
          )
          skippedClient++
        }
        const existingRef = getMediaRef(day.image)
        nextItinerary.push({
          id: day.id,
          place: day.place,
          title: day.title,
          text: day.text,
          image: existingRef.id || undefined,
        })
      }
      if (changed) {
        updateData.itinerary = nextItinerary
      }
    }

    if (changed) {
      if (!dryRun && payload) {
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
    `[fix-duplicate-images] Done. sharedMediaIds=${sharedMediaIds.size} updatedDocs=${updated} skippedClientSet=${skippedClient}`,
  )
  process.exit(0)
}

run().catch((err) => {
  console.error('[fix-duplicate-images] Fatal error:', err)
  process.exit(1)
})
