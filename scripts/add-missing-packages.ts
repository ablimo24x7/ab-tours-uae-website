import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { packages } from '../src/content/static/packages'
import type { PriceInfo } from '../src/content/types'
import { createMediaSeeder, type MediaSeeder } from '../src/seed/mediaHelper'
import { paragraphsToLexical } from '../src/seed/richText'

const TARGET_SLUGS = ['adrenaline-emirates', 'adrenaline-northern-emirates'] as const

const IMAGES_ROOT =
  'E:\\AB Group Planning\\AB Tours UAE Website Content\\Images\\UAE Experiences'

const CLIENT_PACKAGE_IMAGES: Record<string, string[]> = {
  'adrenaline-emirates': [
    'UAE Packages\\Adrenaline Emirates\\Gemini_Dubai_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Emirates\\Gemini_Dubai Desert Safari1_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Emirates\\Gemini_Aventura Park Dubai_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Emirates\\Gemini_Abu Dhabi Eastern Mangrove Kayaking_Generated_Image.jpg',
    'Attraction Tickets\\Gemini_SeaWorld Abu Dhabi_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Emirates\\Gemini_Dubai Marina2_Generated_Image.jpg',
  ],
  'adrenaline-northern-emirates': [
    'UAE Packages\\Adrenaline Northern Emirates\\Gemini_Al Hamra Marina Ras Al Khaimah_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Northern Emirates\\Gemini_RAK Desert Safari_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Northern Emirates\\Gemini_Dibba Fujairah_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Northern Emirates\\Gemini_Fujairah Fort_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Northern Emirates\\Gemini_Wasit Wetland Sharjah_Generated_Image.jpg',
    'UAE Packages\\Adrenaline Northern Emirates\\Gemini_Sharjah_Generated_Image.jpg',
  ],
}

function toCmsPrice(p: PriceInfo) {
  return {
    priceType: p.priceType === 'from_aed' ? ('from' as const) : ('onRequest' as const),
    amountAED: p.amountAED,
    priceNote: p.unit,
  }
}

async function ensureLocalImage(
  payload: Payload,
  mediaSeeder: MediaSeeder,
  relPath: string | undefined,
  fallbackUrl: string,
  alt: string,
  dryRun: boolean,
): Promise<number | null> {
  if (relPath) {
    const absPath = path.join(IMAGES_ROOT, relPath)
    if (fs.existsSync(absPath)) {
      const filename = path.basename(absPath)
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
        console.log(`  [dry-run] Would upload local image: ${filename}`)
        return null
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
  }
  return mediaSeeder.ensureImage(fallbackUrl, alt)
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
      '[add-missing-packages] Refusing to write to production without --allow-production (or use --dry-run).',
    )
    process.exit(1)
  }

  const payload = await getPayload({ config })
  const mediaSeeder = createMediaSeeder(payload, { dryRun })

  const emiratesRes = await payload.find({
    collection: 'emirates',
    limit: 50,
    depth: 0,
    select: { name: true },
    overrideAccess: true,
  })
  const emirateIdByName = new Map<string, number>()
  for (const e of emiratesRes.docs) {
    emirateIdByName.set(e.name, e.id)
  }

  let createdCount = 0
  let skippedCount = 0

  for (const slug of TARGET_SLUGS) {
    const pkg = packages.find((p) => p.slug === slug)
    if (!pkg) {
      console.warn(`[add-missing-packages] Static package not found: ${slug}`)
      continue
    }

    const existing = await payload.find({
      collection: 'packages',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
      draft: true,
      select: { slug: true },
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      console.log(`[add-missing-packages] SKIP (already exists): ${slug}`)
      skippedCount++
      continue
    }

    if (dryRun) {
      console.log(`[add-missing-packages] [dry-run] CREATE package: ${slug} (${pkg.title})`)
      createdCount++
      continue
    }

    const clientImgs = CLIENT_PACKAGE_IMAGES[slug] || []
    const mainImgId = await ensureLocalImage(
      payload,
      mediaSeeder,
      clientImgs[0],
      pkg.cardImage.url,
      pkg.cardImage.alt,
      dryRun,
    )

    const itinerary = []
    for (let idx = 0; idx < pkg.itinerary.length; idx++) {
      const d = pkg.itinerary[idx]
      const dayImgId = d.image
        ? await ensureLocalImage(
            payload,
            mediaSeeder,
            clientImgs[idx],
            d.image.url,
            d.image.alt,
            dryRun,
          )
        : null
      itinerary.push({
        place: d.place,
        title: d.title,
        text: d.text,
        image: dayImgId || undefined,
      })
    }

    const faqIds: number[] = []
    for (let fIdx = 0; fIdx < pkg.faqs.length; fIdx++) {
      const f = pkg.faqs[fIdx]
      const existingFaq = await payload.find({
        collection: 'faqs',
        where: { question: { equals: f.question } },
        limit: 1,
        depth: 0,
        select: { question: true },
        overrideAccess: true,
      })
      if (existingFaq.docs[0]) {
        faqIds.push(existingFaq.docs[0].id)
      } else {
        const createdFaq = await payload.create({
          collection: 'faqs',
          data: {
            question: f.question,
            answer: paragraphsToLexical([f.answer]),
            group: 'UAE experiences',
            sortOrder: 450 + fIdx,
          },
          overrideAccess: true,
        })
        faqIds.push(createdFaq.id)
      }
    }

    const routeIds = pkg.route
      .map((name) => emirateIdByName.get(name))
      .filter((id): id is number => typeof id === 'number')

    await payload.create({
      collection: 'packages',
      data: {
        title: pkg.title,
        slug: pkg.slug,
        days: pkg.days,
        style: pkg.style as 'Adventure',
        route: routeIds,
        intro: pkg.intro,
        mainImage: mainImgId || undefined,
        summary: pkg.summary,
        itinerary,
        included: pkg.included.map((text) => ({ text })),
        shapedAroundYou: pkg.shapedAroundYou.map((text) => ({ text })),
        price: toCmsPrice(pkg.price),
        faqs: faqIds,
        _status: 'published',
      },
      overrideAccess: true,
    })

    const oldUrl = `/uae-experiences/multi-city-packages/${pkg.slug}`
    const newUrl = `/uae-experiences/uae-packages/${pkg.slug}`
    const existingRedirect = await payload.find({
      collection: 'redirects',
      where: { from: { equals: oldUrl } },
      limit: 1,
      depth: 0,
      select: { from: true },
      overrideAccess: true,
    })
    if (existingRedirect.docs.length === 0) {
      await payload.create({
        collection: 'redirects',
        data: {
          from: oldUrl,
          to: { type: 'custom', url: newUrl },
          type: '301',
        },
        overrideAccess: true,
      })
    }

    console.log(`[add-missing-packages] CREATED package: ${slug}`)
    createdCount++
  }

  console.log(
    `[add-missing-packages] Done. created=${createdCount} skipped=${skippedCount}`,
  )
  process.exit(0)
}

run().catch((err) => {
  console.error('[add-missing-packages] Fatal error:', err)
  process.exit(1)
})
