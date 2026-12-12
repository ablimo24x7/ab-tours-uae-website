import type { Block } from 'payload'
import { blockSettingsField } from '../fields/blockSettings'
import { linkField } from '../fields/link'
import { richTextEditor } from '../fields/richText'

export const PageHeroBlockConfig: Block = {
  slug: 'pageHero',
  labels: { singular: 'Page Hero', plural: 'Page Heroes' },
  fields: [
    blockSettingsField(),
    { name: 'image', type: 'upload', relationTo: 'media', required: true },
    { name: 'video', type: 'upload', relationTo: 'media' },
    { name: 'eyebrow', type: 'text' },
    { name: 'title', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    { name: 'showBreadcrumbs', type: 'checkbox', defaultValue: true },
    {
      name: 'buttons',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        linkField('link', 'Link'),
        { name: 'quoteItem', type: 'text' },
        {
          name: 'variant',
          type: 'select',
          dbName: 'btn_var',
          defaultValue: 'green',
          options: [
            { label: 'Green', value: 'green' },
            { label: 'Sun (Yellow)', value: 'sun' },
            { label: 'Ghost', value: 'ghost' },
            { label: 'Outline', value: 'line' },
          ],
        },
      ],
    },
  ],
}

export const PlainHeroBlockConfig: Block = {
  slug: 'plainHero',
  labels: { singular: 'Plain Hero', plural: 'Plain Heroes' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text' },
    { name: 'title', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
  ],
}

export const LinkCardsBlockConfig: Block = {
  slug: 'linkCards',
  labels: { singular: 'Link Cards', plural: 'Link Cards' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    {
      name: 'showChildPagesAutomatically',
      type: 'checkbox',
      label: 'Show child pages automatically',
      defaultValue: false,
    },
    {
      name: 'cards',
      type: 'array',
      admin: {
        condition: (_, siblingData) => !siblingData?.showChildPagesAutomatically,
      },
      fields: [
        { name: 'eyebrow', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'text' },
        linkField('link', 'Link'),
      ],
    },
  ],
}

export const CardGridBlockConfig: Block = {
  slug: 'cardGrid',
  labels: { singular: 'Card Grid', plural: 'Card Grids' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text' },
    {
      name: 'source',
      type: 'select',
      dbName: 'cg_src',
      required: true,
      defaultValue: 'dayTrips',
      options: [
        { label: 'Activities', value: 'activities' },
        { label: 'Day trips', value: 'dayTrips' },
        { label: 'Attraction tickets', value: 'tickets' },
        { label: 'Travel guides', value: 'guides' },
        { label: 'Destinations', value: 'destinations' },
        { label: 'Packages', value: 'packages' },
        { label: 'Manual cards', value: 'manual' },
      ],
    },
    {
      name: 'emirateFilter',
      type: 'relationship',
      relationTo: 'emirates',
    },
    {
      name: 'cardStyle',
      type: 'select',
      dbName: 'cg_sty',
      defaultValue: 'wide',
      options: [
        { label: 'Wide (4:3)', value: 'wide' },
        { label: 'Portrait (4:5)', value: 'portrait' },
      ],
    },
    {
      name: 'manualCards',
      type: 'array',
      admin: { condition: (_, siblingData) => siblingData?.source === 'manual' },
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media' },
        { name: 'tag', type: 'text' },
        { name: 'meta', type: 'text' },
        { name: 'title', type: 'text', required: true },
        { name: 'text', type: 'textarea' },
        linkField('link', 'Link'),
        { name: 'quoteItem', type: 'text' },
      ],
    },
    {
      name: 'showFilters',
      type: 'checkbox',
      label: 'Show filter bar when > 6 items',
      defaultValue: true,
    },
    { name: 'noteBelow', type: 'textarea' },
  ],
}

export const PackageRowsBlockConfig: Block = {
  slug: 'packageRows',
  labels: { singular: 'Package Rows', plural: 'Package Rows' },
  fields: [
    blockSettingsField(),
    { name: 'heading', type: 'text' },
    {
      name: 'packages',
      type: 'relationship',
      relationTo: 'packages',
      hasMany: true,
      admin: { description: 'Leave empty to show all packages.' },
    },
    {
      name: 'showFilters',
      type: 'checkbox',
      label: 'Show filter bar when > 6 items',
      defaultValue: true,
    },
  ],
}

export const EditorialTextImageBlockConfig: Block = {
  slug: 'editorialTextImage',
  dbName: ({ tableName }) => `${tableName ?? 'shared'}_eti`,
  labels: { singular: 'Editorial Text & Image', plural: 'Editorial Text & Images' },
  fields: [
    blockSettingsField(),
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'richText', editor: richTextEditor() },
    {
      name: 'list',
      type: 'array',
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'buttonLabel', type: 'text' },
    linkField('buttonLink', 'Button link'),
    { name: 'downloadFile', type: 'upload', relationTo: 'media' },
  ],
}

export const StepsBlockConfig: Block = {
  slug: 'steps',
  labels: { singular: 'Steps', plural: 'Steps' },
  fields: [
    blockSettingsField({ withTheme: true }),
    { name: 'heading', type: 'text', required: true },
    {
      name: 'steps',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'line', type: 'text', required: true },
      ],
    },
  ],
}

export const KeyFactsBlockConfig: Block = {
  slug: 'keyFacts',
  labels: { singular: 'Key Facts', plural: 'Key Facts' },
  fields: [
    blockSettingsField(),
    {
      name: 'facts',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'value', type: 'text', required: true },
      ],
    },
  ],
}

export const NumberedCardsBlockConfig: Block = {
  slug: 'numberedCards',
  labels: { singular: 'Numbered Cards', plural: 'Numbered Cards' },
  fields: [
    blockSettingsField(),
    {
      name: 'cards',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', required: true },
      ],
    },
  ],
}

export const LogoGridBlockConfig: Block = {
  slug: 'logoGrid',
  labels: { singular: 'Logo Grid', plural: 'Logo Grids' },
  fields: [
    blockSettingsField(),
    {
      name: 'groupByType',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'partners',
      type: 'relationship',
      relationTo: 'partners',
      hasMany: true,
      admin: { description: 'Leave empty to show all partners.' },
    },
    { name: 'buttonLabel', type: 'text' },
    linkField('buttonLink', 'Button link'),
  ],
}

export const TestimonialsGridBlockConfig: Block = {
  slug: 'testimonialsGrid',
  labels: { singular: 'Testimonials Grid', plural: 'Testimonials Grids' },
  fields: [
    blockSettingsField(),
    {
      name: 'testimonials',
      type: 'relationship',
      relationTo: 'testimonials',
      hasMany: true,
      admin: { description: 'Leave empty to show all testimonials.' },
    },
  ],
}

export const BlogListBlockConfig: Block = {
  slug: 'blogList',
  labels: { singular: 'Blog List', plural: 'Blog Lists' },
  fields: [
    blockSettingsField(),
    {
      name: 'posts',
      type: 'relationship',
      relationTo: 'blogPosts',
      hasMany: true,
      admin: { description: 'Leave empty to show all blog posts.' },
    },
  ],
}

export const FAQGroupsBlockConfig: Block = {
  slug: 'faqGroups',
  labels: { singular: 'FAQ Groups', plural: 'FAQ Groups' },
  fields: [
    blockSettingsField(),
    {
      name: 'selectedFaqs',
      type: 'relationship',
      relationTo: 'faqs',
      hasMany: true,
      admin: { description: 'Leave empty to show all FAQs grouped by category.' },
    },
  ],
}

export const EnquiryBandBlockConfig: Block = {
  slug: 'enquiryBand',
  labels: { singular: 'Enquiry Band', plural: 'Enquiry Bands' },
  fields: [
    blockSettingsField(),
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    { name: 'defaultInterest', type: 'text' },
  ],
}

export const ContactCardsBlockConfig: Block = {
  slug: 'contactCards',
  labels: { singular: 'Contact Cards', plural: 'Contact Cards' },
  fields: [
    blockSettingsField(),
    {
      name: 'cards',
      type: 'array',
      maxRows: 3,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'text', required: true },
        { name: 'linkLabel', type: 'text', defaultValue: 'Start' },
        linkField('link', 'Link'),
        {
          name: 'colour',
          type: 'select',
          dbName: 'cc_col',
          defaultValue: 'green',
          options: [
            { label: 'Green', value: 'green' },
            { label: 'Blue', value: 'blue' },
            { label: 'Tint Blue', value: 'tintBlue' },
          ],
        },
      ],
    },
  ],
}

export const RichTextBlockConfig: Block = {
  slug: 'richText',
  labels: { singular: 'Rich Text', plural: 'Rich Text' },
  fields: [
    blockSettingsField(),
    { name: 'body', type: 'richText', editor: richTextEditor(), required: true },
  ],
}

export const FormBlockConfig: Block = {
  slug: 'form',
  labels: { singular: 'Enquiry Form', plural: 'Enquiry Forms' },
  fields: [
    blockSettingsField(),
    {
      name: 'formType',
      type: 'select',
      required: true,
      defaultValue: 'quote',
      options: [
        { label: 'Request a Quote (3-step)', value: 'quote' },
        { label: 'Book a Consultation', value: 'consultation' },
        { label: 'Partner Enquiry', value: 'partner' },
      ],
    },
  ],
}

export const AdventuresBlockConfig: Block = {
  slug: 'adventures',
  labels: { singular: 'Adventures Section', plural: 'Adventures Sections' },
  fields: [
    blockSettingsField({ withTheme: true }),
    { name: 'heading', type: 'text', defaultValue: 'Go big. The UAE does.' },
    {
      name: 'emirate',
      type: 'relationship',
      relationTo: 'emirates',
      admin: { description: 'Optional filter by emirate.' },
    },
  ],
}
