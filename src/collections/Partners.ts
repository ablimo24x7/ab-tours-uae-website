import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { marketField } from '../fields/market'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const Partners: CollectionConfig = {
  slug: 'partners',
  admin: {
    useAsTitle: 'name',
    group: 'Content',
    listSearchableFields: ['name'],
    defaultColumns: ['name', 'group', 'showOnHomepage', 'permissionConfirmed'],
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
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Logo as SVG or transparent PNG, at least 600 px wide. Placeholder — replace with real logo.',
      },
    },
    {
      name: 'group',
      type: 'select',
      required: true,
      options: [
        { label: 'Hotels & resorts', value: 'Hotels & resorts' },
        { label: 'Attractions', value: 'Attractions' },
        { label: 'Airlines & cruise lines', value: 'Airlines & cruise lines' },
        { label: 'Other', value: 'Other' },
      ],
    },
    {
      name: 'website',
      type: 'text',
      label: 'Website link',
    },
    {
      name: 'showOnHomepage',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'permissionConfirmed',
      type: 'checkbox',
      label: 'Permission confirmed',
      defaultValue: false,
      admin: {
        description: 'Confirm you may show this partner’s logo.',
      },
    },
    marketField(),
  ],
}
