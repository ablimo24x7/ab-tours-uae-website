import type { CollectionConfig } from 'payload'
import { adminFieldOnly, contentCollectionAccess } from '../access'
import { ALL_BLOCKS } from '../blocks'
import { marketField } from '../fields/market'
import { checkUrlClash } from '../hooks/checkUrlClash'
import { createAutoRedirect } from '../hooks/createAutoRedirect'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

const formatSlug = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    group: 'Pages',
    defaultColumns: ['title', 'slug', 'isHomepage', 'updatedAt'],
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
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'Lower-case, hyphenated URL segment. Full URL is built from parent + slug.',
      },
      hooks: {
        beforeValidate: [
          ({ data, value }) => {
            if (typeof value === 'string' && value.trim().length > 0) {
              return formatSlug(value)
            }
            if (typeof data?.title === 'string' && data.title.trim().length > 0) {
              return formatSlug(data.title)
            }
            return value
          },
        ],
      },
    },
    {
      name: 'isHomepage',
      type: 'checkbox',
      defaultValue: false,
      access: adminFieldOnly,
      admin: {
        position: 'sidebar',
        description: 'Set this page as the site homepage (only one allowed; Admin only).',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page sections',
      blocks: ALL_BLOCKS,
    },
    marketField(),
  ],
}
