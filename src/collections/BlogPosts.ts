import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { richTextEditor } from '../fields/richText'
import { slugField } from '../fields/slug'
import { checkUrlClash } from '../hooks/checkUrlClash'
import { createAutoRedirect } from '../hooks/createAutoRedirect'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const BlogPosts: CollectionConfig = {
  slug: 'blogPosts',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'category', 'publishedDate', 'author'],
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
      name: 'category',
      type: 'text',
      required: true,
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
      name: 'summary',
      type: 'textarea',
      required: true,
      maxLength: 90,
      admin: {
        description: 'Short summary for the blog list (up to 90 characters).',
      },
    },
    {
      name: 'body',
      type: 'richText',
      editor: richTextEditor(),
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
