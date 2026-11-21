import type { Field } from 'payload'

export const faqsField = (name = 'faqs', label = 'FAQs'): Field => ({
  name,
  type: 'relationship',
  label,
  relationTo: 'faqs',
  hasMany: true,
  admin: {
    description: 'Select reusable FAQs to display on this page.',
  },
})
