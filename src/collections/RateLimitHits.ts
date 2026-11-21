import type { CollectionConfig } from 'payload'

const denyAll = () => false

export const RateLimitHits: CollectionConfig = {
  slug: 'rateLimitHits',
  admin: {
    hidden: true,
  },
  access: {
    read: denyAll,
    create: denyAll,
    update: denyAll,
    delete: denyAll,
  },
  fields: [
    {
      name: 'ip',
      type: 'text',
      required: true,
      index: true,
    },
  ],
}
