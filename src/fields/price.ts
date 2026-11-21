import type { Field } from 'payload'

export const priceField = (name = 'price', label = 'Price'): Field => ({
  name,
  type: 'group',
  label,
  admin: {
    description: 'Renders as "From AED …" or "Price on request".',
  },
  fields: [
    {
      name: 'priceType',
      type: 'select',
      required: true,
      defaultValue: 'onRequest',
      options: [
        { label: 'From AED', value: 'from' },
        { label: 'Price on request', value: 'onRequest' },
      ],
    },
    {
      name: 'amountAED',
      type: 'number',
      label: 'Amount (AED)',
      min: 0,
      admin: {
        condition: (_, siblingData) => siblingData?.priceType === 'from',
      },
      validate: (val: number | null | undefined, { siblingData }: { siblingData?: Record<string, unknown> }) => {
        if (siblingData?.priceType === 'from' && (val === null || val === undefined)) {
          return 'Enter an AED amount when Price type is "From AED".'
        }
        return true
      },
    },
    {
      name: 'priceNote',
      type: 'text',
      defaultValue: 'per person',
      admin: {
        description: 'e.g. per person, per ticket, or a group note.',
      },
    },
  ],
})
