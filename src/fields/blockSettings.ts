import type { Field } from 'payload'

export const blockSettingsField = (options?: { withTheme?: boolean }): Field => ({
  name: 'settings',
  type: 'group',
  label: 'Section settings',
  fields: [
    {
      name: 'hidden',
      type: 'checkbox',
      label: 'Hide this section',
      defaultValue: false,
    },
    {
      name: 'anchorId',
      type: 'text',
      label: 'Anchor ID',
      admin: {
        description: 'Optional HTML id for in-page links (no #).',
      },
    },
    ...(options?.withTheme
      ? [
          {
            name: 'theme',
            type: 'select' as const,
            dbName: 'blk_thm',
            defaultValue: 'default',
            options: [
              { label: 'Default', value: 'default' },
              { label: 'Light / Sand', value: 'light' },
              { label: 'Dark / Night', value: 'dark' },
            ],
          },
        ]
      : []),
  ],
})
