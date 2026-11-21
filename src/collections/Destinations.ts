import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { priceField } from '../fields/price'

export const Destinations: CollectionConfig = {
  slug: 'destinations',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'bestSeason', 'price.priceType'],
  },
  access: contentCollectionAccess,
  fields: [
    {
      name: 'name',
      type: 'text',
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
      name: 'shortDescription',
      type: 'textarea',
      admin: {
        description: '2–3 line description.',
      },
    },
    {
      name: 'included',
      type: 'array',
      label: 'What is included',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'bestSeason',
      type: 'text',
    },
    priceField(),
    {
      name: 'visaNote',
      type: 'text',
    },
    {
      name: 'holidayStyles',
      type: 'relationship',
      relationTo: 'holidayStyles',
      hasMany: true,
    },
    marketField(),
  ],
}
