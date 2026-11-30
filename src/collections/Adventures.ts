import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const Adventures: CollectionConfig = {
  slug: 'adventures',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'emirate', 'badge', 'sortOrder'],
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
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 50,
      admin: {
        description: 'Card title (up to 50 characters).',
      },
    },
    {
      name: 'emirate',
      type: 'relationship',
      relationTo: 'emirates',
      required: true,
    },
    {
      name: 'badge',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. Bucket list, Sunrise, Thrill, Golden hour, Underwater.',
      },
    },
    {
      name: 'description',
      type: 'text',
      label: 'One-line description',
      required: true,
      maxLength: 90,
      admin: {
        description: 'Up to 90 characters.',
      },
    },
    {
      name: 'portraitImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Portrait photo',
      admin: {
        description: 'Portrait photo, at least 1200 × 1600 px (3:4).',
      },
    },
    {
      name: 'hoverVideo',
      type: 'upload',
      relationTo: 'media',
      label: 'Optional hover video',
      admin: {
        description: 'Optional short MP4 clip played on hover (or when visible on touch devices).',
      },
    },
    {
      name: 'activity',
      type: 'relationship',
      relationTo: 'activities',
      admin: {
        description: 'Optional: link this card to an activity page.',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
    marketField(),
  ],
}
