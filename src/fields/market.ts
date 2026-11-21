import type { Field } from 'payload'

export const marketField = (): Field => ({
  name: 'market',
  type: 'select',
  defaultValue: 'UAE',
  options: [{ label: 'UAE', value: 'UAE' }],
  admin: {
    hidden: true,
  },
})
