import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { priceField } from '../fields/price'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const Tickets: CollectionConfig = {
  slug: 'tickets',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'emirate', 'price.priceType', 'price.amountAED'],
  },
  access: contentCollectionAccess,
  versions: {
    drafts: {
      schedulePublish: true,
    },
  },
  hooks: {
    afterChange: [revalidatePage],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'emirate',
      type: 'relationship',
      relationTo: 'emirates',
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Photo',
      admin: {
        description: 'Landscape photo, at least 1600 × 1200 px (4:3).',
      },
    },
    {
      name: 'whatsIncluded',
      type: 'array',
      label: 'What’s included',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'ticketTypes',
      type: 'array',
      admin: {
        description: 'For example standard, prime time, combo.',
      },
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'description', type: 'text' },
      ],
    },
    priceField(),
    marketField(),
  ],
}
