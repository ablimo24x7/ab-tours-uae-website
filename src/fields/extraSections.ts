import type { Field } from 'payload'
import { GENERAL_BLOCKS } from '../blocks'

export const extraSectionsField = (): Field => ({
  name: 'extraSections',
  type: 'blocks',
  label: 'Extra sections',
  // @ts-expect-error Payload's Postgres adapter reads dbName on blocks fields to stay under 63-char identifier limits
  dbName: 'xsec',
  blocks: GENERAL_BLOCKS,
  admin: {
    description: 'Optional additional sections rendered after the template defaults.',
  },
})
