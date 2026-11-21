import type { Field } from 'payload'

export const linkField = (name = 'link', label = 'Link'): Field => ({
  name,
  type: 'group',
  label,
  fields: [
    {
      name: 'type',
      type: 'radio',
      defaultValue: 'internal',
      options: [
        { label: 'Internal document', value: 'internal' },
        { label: 'External URL', value: 'external' },
      ],
      admin: {
        layout: 'horizontal',
      },
    },
    {
      name: 'reference',
      type: 'relationship',
      label: 'Document to link to',
      relationTo: [
        'pages',
        'emirates',
        'dayTrips',
        'packages',
        'holidayStyles',
        'b2bServices',
        'guides',
        'blogPosts',
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.type !== 'external',
      },
    },
    {
      name: 'internalPath',
      type: 'text',
      label: 'Fallback internal path',
      admin: {
        condition: (_, siblingData) => siblingData?.type !== 'external',
        description: 'Optional fallback path (e.g. /uae-experiences/dubai) when no document is selected.',
      },
    },
    {
      name: 'url',
      type: 'text',
      label: 'External URL',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'external',
      },
    },
    {
      name: 'newTab',
      type: 'checkbox',
      label: 'Open in new tab',
      defaultValue: false,
    },
  ],
})
