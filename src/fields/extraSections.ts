import type { Field } from 'payload'

export const extraSectionsField = (): Field => ({
  name: 'extraSections',
  type: 'blocks',
  label: 'Extra sections',
  // Populated with the shared block library in Phase 05
  blocks: [],
  admin: {
    description:
      'Optional additional sections rendered after the template defaults (block library connected in Phase 05).',
  },
})
