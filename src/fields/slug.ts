import type { Field } from 'payload'

const formatSlug = (val: string): string =>
  val
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export const slugField = (sourceField = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description:
      'Lower-case, hyphenated URL slug. Suggested from the title; changing it after publish creates a redirect (Phase 10).',
  },
  hooks: {
    beforeValidate: [
      ({ data, value }) => {
        if (typeof value === 'string' && value.trim().length > 0) {
          return formatSlug(value)
        }
        const source = data?.[sourceField]
        if (typeof source === 'string' && source.trim().length > 0) {
          return formatSlug(source)
        }
        return value
      },
    ],
  },
})
