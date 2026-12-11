import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'

export interface MediaSeeder {
  ensureImage: (url: string, alt: string) => Promise<number | null>
  ensureLocalOrImage: (
    localPath: string | null | undefined,
    fallbackUrl: string,
    alt: string,
  ) => Promise<number | null>
  ensureVideo: (url: string, alt: string) => Promise<number | null>
  failures: string[]
  stats: { repaired: number; verified: number }
}

function filenameFromUrl(url: string, isVideo: boolean): string {
  if (isVideo) {
    const match = url.match(/\/([^/]+\.mp4)(?:\?|$)/i)
    const base = match?.[1] || `video-${Buffer.from(url).toString('base64url').slice(0, 12)}.mp4`
    return `pexels-${base}`
  }
  const match = url.match(/photo-([^?&/]+)/)
  const wMatch = url.match(/[?&]w=(\d+)/)
  const id = match?.[1] || Buffer.from(url).toString('base64url').slice(0, 12)
  const w = wMatch?.[1] || '1600'
  return `unsplash-${id}-${w}.jpg`
}

function getBlobBaseUrl(): string | null {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) return null
  const storeId = token.split('_')[3]
  return storeId ? `https://${storeId}.public.blob.vercel-storage.com` : null
}

async function isFileInStorage(filename: string, docUrl?: string | null): Promise<boolean> {
  const blobBase = getBlobBaseUrl()
  if (blobBase) {
    const candidateUrl =
      docUrl && docUrl.startsWith('https://')
        ? docUrl
        : `${blobBase}/${encodeURIComponent(filename)}`
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 10000)
    try {
      const res = await fetch(candidateUrl, { method: 'HEAD', signal: controller.signal })
      return res.ok
    } catch {
      return false
    } finally {
      clearTimeout(timer)
    }
  }
  return fs.existsSync(path.resolve(process.cwd(), 'media', filename))
}

async function downloadAsset(url: string, isVideo: boolean): Promise<{ buffer: Buffer; mimetype: string }> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 30000)
  try {
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const arrayBuffer = await res.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const mimetype = isVideo
      ? 'video/mp4'
      : res.headers.get('content-type') || 'image/jpeg'
    return { buffer, mimetype }
  } finally {
    clearTimeout(timer)
  }
}

export function createMediaSeeder(
  payload: Payload,
  options?: { repairMedia?: boolean; dryRun?: boolean },
): MediaSeeder {
  const cache = new Map<string, number | null>()
  const failures: string[] = []
  const stats = { repaired: 0, verified: 0 }
  const repairMedia = Boolean(options?.repairMedia)
  const dryRun = Boolean(options?.dryRun)
  let queue: Promise<void> = Promise.resolve()

  async function ensureAssetSerialized(
    url: string,
    alt: string,
    isVideo: boolean,
  ): Promise<number | null> {
    if (!url || dryRun) return null
    const filename = filenameFromUrl(url, isVideo)
    if (cache.has(filename)) {
      return cache.get(filename) ?? null
    }

    try {
      const existing = await payload.find({
        collection: 'media',
        where: { filename: { equals: filename } },
        limit: 1,
        depth: 0,
        select: {
          url: true,
          alt: true,
          caption: true,
          credit: true,
        },
        overrideAccess: true,
      })
      const existingDoc = existing.docs[0]

      if (existingDoc) {
        if (!repairMedia) {
          cache.set(filename, existingDoc.id)
          return existingDoc.id
        }

        const existsInStorage = await isFileInStorage(filename, existingDoc.url)
        if (existsInStorage) {
          stats.verified++
          cache.set(filename, existingDoc.id)
          return existingDoc.id
        }

        const { buffer, mimetype } = await downloadAsset(url, isVideo)
        await payload.update({
          collection: 'media',
          id: existingDoc.id,
          data: {
            alt: existingDoc.alt || alt || 'AB Tours UAE',
            caption: existingDoc.caption || 'Replace with AB Tours content',
            credit:
              existingDoc.credit ||
              (isVideo ? 'Placeholder — Pexels' : 'Placeholder — Unsplash'),
          },
          file: {
            data: buffer,
            mimetype,
            name: filename,
            size: buffer.length,
          },
          overrideAccess: true,
        })
        stats.repaired++
        cache.set(filename, existingDoc.id)
        return existingDoc.id
      }

      const { buffer, mimetype } = await downloadAsset(url, isVideo)
      const created = await payload.create({
        collection: 'media',
        data: {
          alt: alt || 'AB Tours UAE',
          caption: 'Replace with AB Tours content',
          credit: isVideo ? 'Placeholder — Pexels' : 'Placeholder — Unsplash',
        },
        file: {
          data: buffer,
          mimetype,
          name: filename,
          size: buffer.length,
        },
        overrideAccess: true,
      })

      cache.set(filename, created.id)
      return created.id
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      console.warn(`[seed:media] Failed ${repairMedia ? 'to repair' : 'to download'} ${filename} (${url}): ${msg}`)
      failures.push(`${filename}: ${url} (${msg})`)
      cache.set(filename, null)
      return null
    }
  }

  function ensureAsset(url: string, alt: string, isVideo: boolean): Promise<number | null> {
    if (!url || dryRun) return Promise.resolve(null)
    const run = queue.then(() => ensureAssetSerialized(url, alt, isVideo))
    queue = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }

  async function ensureLocalSerialized(
    localPath: string,
    alt: string,
  ): Promise<number | null> {
    if (dryRun || !fs.existsSync(localPath)) return null
    const filename = path.basename(localPath)
    if (cache.has(filename)) {
      return cache.get(filename) ?? null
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
      cache.set(filename, existing.docs[0].id)
      return existing.docs[0].id
    }
    const buffer = fs.readFileSync(localPath)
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
    cache.set(filename, created.id)
    return created.id
  }

  return {
    ensureImage: (url: string, alt: string) => ensureAsset(url, alt, false),
    ensureLocalOrImage: (localPath, fallbackUrl, alt) => {
      if (localPath && fs.existsSync(localPath) && !dryRun) {
        const run = queue.then(() => ensureLocalSerialized(localPath, alt))
        queue = run.then(
          () => undefined,
          () => undefined,
        )
        return run
      }
      return ensureAsset(fallbackUrl, alt, false)
    },
    ensureVideo: (url: string, alt: string) => ensureAsset(url, alt, true),
    failures,
    stats,
  }
}
