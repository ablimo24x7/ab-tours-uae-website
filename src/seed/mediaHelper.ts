import type { Payload } from 'payload'

export interface MediaSeeder {
  ensureImage: (url: string, alt: string) => Promise<number | null>
  ensureVideo: (url: string, alt: string) => Promise<number | null>
  failures: string[]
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

export function createMediaSeeder(payload: Payload): MediaSeeder {
  const cache = new Map<string, number | null>()
  const failures: string[] = []

  async function ensureAsset(
    url: string,
    alt: string,
    isVideo: boolean,
  ): Promise<number | null> {
    if (!url) return null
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
        overrideAccess: true,
      })
      if (existing.docs[0]) {
        cache.set(filename, existing.docs[0].id)
        return existing.docs[0].id
      }

      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 30000)
      const res = await fetch(url, { signal: controller.signal })

      if (!res.ok) {
        clearTimeout(timer)
        throw new Error(`HTTP ${res.status}`)
      }

      const arrayBuffer = await res.arrayBuffer()
      clearTimeout(timer)
      const buffer = Buffer.from(arrayBuffer)
      const mimetype = isVideo
        ? 'video/mp4'
        : res.headers.get('content-type') || 'image/jpeg'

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
      console.warn(`[seed:media] Failed to download ${url}: ${msg}`)
      failures.push(`${url} (${msg})`)
      cache.set(filename, null)
      return null
    }
  }

  return {
    ensureImage: (url: string, alt: string) => ensureAsset(url, alt, false),
    ensureVideo: (url: string, alt: string) => ensureAsset(url, alt, true),
    failures,
  }
}
