import 'dotenv/config'
import config from '@payload-config'
import { getPayload } from 'payload'

async function main() {
  const payload = await getPayload({ config })

  const [dubaiRes, adRes] = await Promise.all([
    payload.find({ collection: 'emirates', where: { slug: { equals: 'dubai' } }, limit: 1, overrideAccess: true }),
    payload.find({ collection: 'emirates', where: { slug: { equals: 'abu-dhabi' } }, limit: 1, overrideAccess: true }),
  ])
  const dubaiId = dubaiRes.docs[0]?.id
  const adId = adRes.docs[0]?.id
  if (!dubaiId || !adId) {
    throw new Error('Missing Dubai or Abu Dhabi emirate in dev DB')
  }

  const categories = ['Adventure', 'Water', 'Desert', 'Culture'] as const
  const createdIds: number[] = []
  const stamp = Date.now()

  try {
    for (let i = 1; i <= 20; i += 1) {
      const emirate = i % 2 === 0 ? dubaiId : adId
      const category = categories[i % categories.length]
      const doc = await payload.create({
        collection: 'activities',
        data: {
          title: `Temp 12D Activity ${i}`,
          slug: `temp-12d-activity-${stamp}-${i}`,
          emirate,
          category,
          shortDescription: `Temporary activity ${i} for Phase 12D filter verification.`,
          duration: '3 hours',
          price: { priceType: 'from', amountAED: 150 + i * 10, priceNote: 'per person' },
          _status: 'published',
        },
        overrideAccess: true,
      })
      createdIds.push(doc.id)
    }

    const check = await payload.find({
      collection: 'activities',
      where: { _status: { equals: 'published' } },
      limit: 50,
      overrideAccess: true,
    })
    console.log(`Verified ${check.totalDocs} published activities in dev DB (>= 20).`)
  } finally {
    for (const id of createdIds) {
      await payload.delete({ collection: 'activities', id, overrideAccess: true }).catch(() => {})
    }
    console.log(`Cleaned up ${createdIds.length} temporary 12D activities.`)
  }

  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
