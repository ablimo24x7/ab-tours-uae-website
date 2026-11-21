import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { extraSectionsField } from '../fields/extraSections'
import { faqsField } from '../fields/faqs'
import { marketField } from '../fields/market'
import { priceField } from '../fields/price'
import { sectionControlsField } from '../fields/sectionControls'
import { slugField } from '../fields/slug'
import { checkUrlClash } from '../hooks/checkUrlClash'
import { createAutoRedirect } from '../hooks/createAutoRedirect'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const DayTrips: CollectionConfig = {
  slug: 'dayTrips',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'emirate', 'price.priceType', 'price.amountAED'],
  },
  access: contentCollectionAccess,
  versions: {
    drafts: {
      schedulePublish: true,
    },
  },
  hooks: {
    beforeValidate: [checkUrlClash],
    afterChange: [createAutoRedirect, revalidatePage],
    afterDelete: [revalidateAfterDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField('title'),
    {
      name: 'emirate',
      type: 'relationship',
      relationTo: 'emirates',
      required: true,
    },
    {
      name: 'shortDescription',
      type: 'text',
      required: true,
      admin: {
        description: 'One line for the card.',
      },
    },
    {
      name: 'cardImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Card photo',
      admin: {
        description: 'Landscape photo, at least 1600 × 1200 px (4:3).',
      },
    },
    {
      name: 'durationAndTransport',
      type: 'text',
      label: 'Duration and transport',
      defaultValue: 'Full day · private transport',
    },
    {
      name: 'pickup',
      type: 'text',
      admin: {
        description: 'Where and when guests are collected.',
      },
    },
    {
      name: 'highlights',
      type: 'array',
      admin: {
        description: '3–6 key points.',
      },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'included',
      type: 'array',
      admin: {
        description: 'What the price includes.',
      },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    priceField(),
    {
      name: 'gallery',
      type: 'array',
      admin: {
        description: '3–6 more landscape photos (at least 1600 × 1200 px).',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    faqsField(),
    sectionControlsField([
      { key: 'keyFacts', label: 'Key facts', heading: false, intro: false },
      {
        key: 'highlightsAndIncluded',
        label: 'Highlights & Included',
        heading: false,
        intro: false,
      },
      { key: 'gallery', label: 'Gallery', heading: false, intro: false },
      { key: 'faqs', label: 'FAQs', heading: true, intro: false },
      { key: 'enquiryBand', label: 'Enquiry band', heading: true, intro: true },
    ]),
    extraSectionsField(),
    marketField(),
  ],
}
