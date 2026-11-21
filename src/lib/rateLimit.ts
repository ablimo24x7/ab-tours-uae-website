import type { Payload } from 'payload'

const MAX_SUBMISSIONS = 5
const WINDOW_MS = 10 * 60 * 1000

export async function checkEnquiryRateLimit(
  payload: Payload,
  ip: string,
): Promise<{ allowed: boolean }> {
  const cutoff = new Date(Date.now() - WINDOW_MS).toISOString()

  await payload.delete({
    collection: 'rateLimitHits',
    where: {
      createdAt: { less_than: cutoff },
    },
    overrideAccess: true,
  })

  const { totalDocs } = await payload.count({
    collection: 'rateLimitHits',
    where: {
      and: [
        { ip: { equals: ip } },
        { createdAt: { greater_than_equal: cutoff } },
      ],
    },
    overrideAccess: true,
  })

  if (totalDocs >= MAX_SUBMISSIONS) {
    return { allowed: false }
  }

  await payload.create({
    collection: 'rateLimitHits',
    data: { ip },
    overrideAccess: true,
  })

  return { allowed: true }
}
