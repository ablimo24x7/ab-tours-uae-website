import type { CollectionConfig } from 'payload'
import { contentCollectionAccess } from '../access'
import { extraSectionsField } from '../fields/extraSections'
import { marketField } from '../fields/market'
import { richTextEditor } from '../fields/richText'
import { sectionControlsField } from '../fields/sectionControls'
import { slugField } from '../fields/slug'
import { checkUrlClash } from '../hooks/checkUrlClash'
import { createAutoRedirect } from '../hooks/createAutoRedirect'
import { revalidateAfterDelete, revalidatePage } from '../hooks/revalidatePage'

export const B2BServices: CollectionConfig = {
  slug: 'b2bServices',
  admin: {
    useAsTitle: 'title',
    group: 'Content',
    defaultColumns: ['title', 'slug', 'rowLine', 'sortOrder'],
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
      maxLength: 50,
      admin: {
        description: 'Card & page title (up to 50 characters).',
      },
    },
    slugField('title'),
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Cover photo',
      admin: {
        description: 'Landscape photo, at least 2400 × 1350 px (16:9).',
      },
    },
    {
      name: 'intro',
      type: 'textarea',
      required: true,
    },
    {
      name: 'serviceDescription',
      type: 'richText',
      editor: richTextEditor(),
      admin: {
        description: '1–2 paragraphs.',
      },
    },
    {
      name: 'whatWeHandle',
      type: 'array',
      label: 'What we handle',
      admin: {
        description: '4–6 points.',
      },
      fields: [
        {
          name: 'text',
          type: 'text',
          required: true,
          maxLength: 200,
          admin: { description: 'Up to 200 characters.' },
        },
      ],
    },
    {
      name: 'sectionImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Section photo',
      admin: {
        description: 'Portrait photo, at least 1200 × 1600 px (3:4).',
      },
    },
    {
      name: 'externalLink',
      type: 'group',
      label: 'Optional external link',
      admin: {
        description: 'Used by Transportation Services to link to AB Transport at ab.limo.',
      },
      fields: [
        { name: 'label', type: 'text' },
        { name: 'url', type: 'text' },
      ],
    },
    {
      name: 'enquiryBandHeading',
      type: 'text',
      label: 'Enquiry band heading',
    },
    {
      name: 'rowLine',
      type: 'text',
      label: 'Row line',
      admin: {
        description: 'Short line used in the homepage accordion.',
      },
    },
    sectionControlsField([
      { key: 'whatWeHandle', label: 'What we handle', heading: true, intro: false },
      { key: 'howWeWork', label: 'How we work', heading: true, intro: false },
      { key: 'enquiryBand', label: 'Enquiry band', heading: true, intro: true },
    ]),
    extraSectionsField(),
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
    marketField(),
  ],
}
