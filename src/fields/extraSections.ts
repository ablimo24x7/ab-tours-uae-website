import type { Field } from 'payload'
import { GENERAL_BLOCKS } from '../blocks'

export const extraSectionsField = (): Field => ({
  name: 'extraSections',
  type: 'blocks',
  label: 'Extra sections',
  blocks: GENERAL_BLOCKS,
  admin: {
    description: 'Optional additional sections rendered after the template defaults.',
  },
})
