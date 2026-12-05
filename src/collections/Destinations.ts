import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { priceField } from '../fields/price'
import { slugField } from '../fields/slug'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const Destinations: CollectionConfig = {
  slug: 'destinations',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    defaultColumns: ['name', 'bestSeason', 'price.priceType'],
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
      maxLength: 50,
      admin: {
        description: 'Card & page title (up to 50 characters).',
      },
    },
    slugField('name'),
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
      maxLength: 500,
      admin: {
        description: '2–3 line description (up to 500 characters).',
      },
    },
    {
      name: 'longDescription',
      type: 'textarea',
      label: 'Longer description',
      admin: {
        description: 'Optional longer description shown on the destination detail page.',
      },
    },
    {
      name: 'included',
      type: 'array',
      label: 'What is included',
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
          maxLength: 80,
          admin: { description: 'Up to 80 characters.' },
        },
      ],
    },
    {
      name: 'bestSeason',
      type: 'text',
      maxLength: 40,
      admin: {
        description: 'Fact tile value (up to 40 characters).',
      },
    },
    {
      name: 'tripLength',
      type: 'text',
      label: 'Trip length',
      maxLength: 40,
      admin: {
        description: 'e.g. 5 Days, 7 nights (up to 40 characters). Used for the Length filter.',
      },
    },
    {
      name: 'region',
      type: 'select',
      label: 'Region',
      options: [
        { label: 'Middle East & Gulf', value: 'Middle East & Gulf' },
        { label: 'Caucasus & Central Asia', value: 'Caucasus & Central Asia' },
        { label: 'Europe', value: 'Europe' },
        { label: 'Europe & Mediterranean', value: 'Europe & Mediterranean' },
        { label: 'Scandinavia', value: 'Scandinavia' },
        { label: 'Asia', value: 'Asia' },
        { label: 'Indian Ocean', value: 'Indian Ocean' },
        { label: 'Africa', value: 'Africa' },
        { label: 'Americas', value: 'Americas' },
      ],
      admin: {
        description: 'Optional region used for filtering on holiday style pages.',
      },
    },
    priceField(),
    {
      name: 'visaNote',
      type: 'text',
      maxLength: 40,
      admin: {
        description: 'Fact tile value (up to 40 characters).',
      },
    },
    {
      name: 'gallery',
      type: 'array',
      admin: {
        description: 'Optional landscape photos (at least 1600 × 1200 px).',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'holidayStyles',
      type: 'join',
      collection: 'holidayStyles',
      on: 'destinations',
      admin: {
        allowCreate: false,
        defaultColumns: ['title', 'variant', 'sortOrder'],
        description:
          'Read-only reverse view of holiday styles that include this destination. Edit the ordered list on each Holiday Style.',
      },
    },
    marketField(),
  ],
}
