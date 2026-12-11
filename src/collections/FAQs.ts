import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { richTextEditor } from '../fields/richText'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  admin: {
    useAsTitle: 'question',
    group: 'Content',
    listSearchableFields: ['question'],
    defaultColumns: ['question', 'group', 'sortOrder'],
    components: {
      beforeListTable: [
        '/components/admin/CollectionQuickFilters#CollectionQuickFilters',
      ],
    },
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
      name: 'question',
      type: 'text',
      required: true,
    },
    {
      name: 'answer',
      type: 'richText',
      editor: richTextEditor(),
      required: true,
      admin: {
        description: 'Answer in 1–3 clear sentences.',
      },
    },
    {
      name: 'group',
      type: 'select',
      required: true,
      options: [
        { label: 'UAE experiences', value: 'UAE experiences' },
        { label: 'International holidays', value: 'International holidays' },
        { label: 'B2B & corporate', value: 'B2B & corporate' },
      ],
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
