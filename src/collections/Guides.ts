import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { richTextEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { checkUrlClash } from '../hooks/checkUrlClash'
import { createAutoRedirect } from '../hooks/createAutoRedirect'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const Guides: CollectionConfig = {
  slug: 'guides',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'tag', 'publishedDate', 'author'],
  },
  access: contentCollectionAccess,
  versions: {
    drafts: {
      schedulePublish: true,
    },
  },
  hooks: {
    beforeValidate: [checkUrlClash],
    afterChange: [createAutoRedirect, revalidatePage],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 50,
      admin: {
        description: 'Card & page title (up to 50 characters).',
      },
    },
    slugField('title'),
    {
      name: 'tag',
      type: 'text',
      required: true,
      admin: {
        description: 'e.g. Planning, Culture, Dubai, Family, Adventure, Outbound.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover photo',
      admin: {
        description: 'Landscape photo, at least 1600 × 1200 px (4:3).',
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      required: true,
      maxLength: 90,
      admin: {
        description: 'One-line intro for cards (up to 90 characters).',
      },
    },
    {
      name: 'body',
      type: 'richText',
      editor: richTextEditor(),
      admin: {
        description: 'Article text (about 600–1,200 words).',
      },
    },
    {
      name: 'relatedItems',
      type: 'relationship',
      relationTo: ['emirates', 'dayTrips', 'packages', 'destinations'],
      hasMany: true,
    },
    {
      name: 'publishedDate',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
      },
    },
    marketField(),
  ],
}
