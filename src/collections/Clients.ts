import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminOrEditor } from '../access'

export function normalizePhone(value: string | null | undefined): string {
  if (!value) return ''
  const trimmed = value.trim()
  const hasPlus = trimmed.startsWith('+')
  const digits = trimmed.replace(/\D/g, '')
  if (!digits) return ''
  return hasPlus ? `+${digits}` : digits
}

export const Clients: CollectionConfig = {
  slug: 'clients',
  admin: {
    useAsTitle: 'name',
    group: 'Enquiries',
    defaultColumns: ['name', 'email', 'phone', 'clientType', 'lastEnquiryDate'],
  },
  access: {
    read: isAdminOrEditor,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data
        if (typeof data.email === 'string') {
          const cleaned = data.email.trim().toLowerCase()
          data.email = cleaned || null
        }
        if (typeof data.phone === 'string') {
          data.phone = normalizePhone(data.phone) || null
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      unique: true,
      index: true,
    },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone / WhatsApp',
      index: true,
    },
    {
      name: 'country',
      type: 'text',
    },
    {
      name: 'company',
      type: 'text',
    },
    {
      name: 'clientType',
      type: 'select',
      defaultValue: 'Individual',
      options: [
        { label: 'Individual', value: 'Individual' },
        {
          label: 'Travel agency / tour operator',
          value: 'Travel agency / tour operator',
        },
        { label: 'Hotel or attraction', value: 'Hotel or attraction' },
        { label: 'Corporate client', value: 'Corporate client' },
        { label: 'Other supplier', value: 'Other supplier' },
      ],
    },
    {
      name: 'preferredContact',
      type: 'text',
      label: 'Preferred contact method',
    },
    {
      name: 'firstSourcePage',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'firstEnquiryDate',
      type: 'date',
      admin: { readOnly: true },
    },
    {
      name: 'lastEnquiryDate',
      type: 'date',
      admin: { readOnly: true },
    },
    {
      name: 'enquiries',
      type: 'join',
      collection: 'enquiries',
      on: 'client',
      admin: {
        allowCreate: false,
        defaultColumns: ['createdAt', 'type', 'route', 'interestedIn', 'status'],
      },
    },
    {
      name: 'owner',
      type: 'relationship',
      relationTo: 'users',
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text', required: true }],
    },
    {
      name: 'internalNotes',
      type: 'textarea',
    },
  ],
}
