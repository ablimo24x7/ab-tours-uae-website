import type { Block } from 'payload'
import { blockSettingsField } from '../fields/blockSettings'

export const HeroSliderBlockConfig: Block = {
  slug: 'heroSlider',
  labels: { singular: 'Hero Slider', plural: 'Hero Sliders' },
  fields: [
    blockSettingsField(),
    {
      name: 'slides',
      type: 'array',
      minRows: 1,
      fields: [
        { name: 'locationLabel', type: 'text', required: true },
        { name: 'headline', type: 'text', required: true },
        { name: 'video', type: 'upload', relationTo: 'media' },
        { name: 'fallbackImage', type: 'upload', relationTo: 'media', required: true },
      ],
    },
    { name: 'filmButtonLabel', type: 'text', defaultValue: 'Watch the film' },
    { name: 'filmAnchorId', type: 'text', defaultValue: 'cine' },
  ],
}

export const PlanBarBlockConfig: Block = {
  slug: 'planBar',
  labels: { singular: 'Plan Bar', plural: 'Plan Bars' },
  fields: [
    blockSettingsField(),
    { name: 'exploreLabel', type: 'text', defaultValue: 'Explore' },
    { name: 'datesLabel', type: 'text', defaultValue: 'Travel dates' },
    { name: 'submitLabel', type: 'text', defaultValue: 'Start planning' },
    {
      name: 'dateOptions',
      type: 'array',
      fields: [{ name: 'label', type: 'text', required: true }],
    },
  ],
}

export const ThingsToDoBlockConfig: Block = {
  slug: 'thingsToDo',
  labels: { singular: 'Things To Do', plural: 'Things To Do' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'Day trips & tickets' },
    { name: 'heading', type: 'text', defaultValue: 'Top things to do' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'What’s your travel mood? Pick one — every idea is arranged by our UAE team.',
    },
    { name: 'linkLabel', type: 'text', defaultValue: 'View all day trips' },
    { name: 'linkHref', type: 'text', defaultValue: '/uae-experiences/day-trips' },
    { name: 'allLabel', type: 'text', defaultValue: 'All day trips' },
    {
      name: 'moods',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'line', type: 'text' },
        {
          name: 'iconKey',
          type: 'select',
          required: true,
          defaultValue: 'thrill',
          options: [
            { label: 'Thrill', value: 'thrill' },
            { label: 'Culture', value: 'culture' },
            { label: 'Relax', value: 'relax' },
            { label: 'Family', value: 'family' },
            { label: 'City lights', value: 'city' },
          ],
        },
        {
          name: 'items',
          type: 'array',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'emirate', type: 'relationship', relationTo: 'emirates' },
            { name: 'activity', type: 'relationship', relationTo: 'activities' },
            { name: 'image', type: 'upload', relationTo: 'media' },
            { name: 'link', type: 'text' },
          ],
        },
      ],
    },
  ],
}

export const PackagesStackBlockConfig: Block = {
  slug: 'packagesStack',
  labels: { singular: 'Packages Stack', plural: 'Packages Stacks' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'UAE Packages' },
    { name: 'heading', type: 'text', defaultValue: 'Journeys across the Emirates' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'Ready-made routes our travel designers adjust to your dates, pace and budget.',
    },
    { name: 'linkLabel', type: 'text', defaultValue: 'All packages' },
    {
      name: 'linkHref',
      type: 'text',
      defaultValue: '/uae-experiences/uae-packages',
    },
    {
      name: 'packages',
      type: 'relationship',
      relationTo: 'packages',
      hasMany: true,
      admin: { description: 'Leave empty to show all packages.' },
    },
  ],
}

export const AdventuresRailBlockConfig: Block = {
  slug: 'adventuresRail',
  labels: { singular: 'Adventures Rail', plural: 'Adventures Rails' },
  fields: [
    blockSettingsField({ withTheme: true }),
    { name: 'eyebrow', type: 'text', defaultValue: 'Bucket-list adventures' },
    { name: 'heading', type: 'text', defaultValue: 'Go big. The UAE does.' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'Skies, dunes, mountains and sea — the experiences guests talk about for years.',
    },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'all',
      options: [
        { label: 'All adventures', value: 'all' },
        { label: 'By emirate', value: 'emirate' },
        { label: 'Selected adventures', value: 'selected' },
      ],
    },
    {
      name: 'emirate',
      type: 'relationship',
      relationTo: 'emirates',
      admin: { condition: (_, siblingData) => siblingData?.source === 'emirate' },
    },
    {
      name: 'selectedAdventures',
      type: 'relationship',
      relationTo: 'adventures',
      hasMany: true,
      admin: { condition: (_, siblingData) => siblingData?.source === 'selected' },
    },
  ],
}

export const HolidayStylesFilterBlockConfig: Block = {
  slug: 'holidayStylesFilter',
  labels: { singular: 'Holiday Styles Filter', plural: 'Holiday Styles Filters' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'International Outbound Holidays' },
    { name: 'heading', type: 'text', defaultValue: 'Beyond the UAE' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'Holidays for UAE residents, from easy-visa escapes to premium journeys — planned by the same team.',
    },
    { name: 'linkLabel', type: 'text', defaultValue: 'All holidays' },
    { name: 'linkHref', type: 'text', defaultValue: '/international-holidays' },
    {
      name: 'holidayStyles',
      type: 'relationship',
      relationTo: 'holidayStyles',
      hasMany: true,
      admin: { description: 'Leave empty to show all holiday styles.' },
    },
  ],
}

export const FilmChaptersBlockConfig: Block = {
  slug: 'filmChapters',
  labels: { singular: 'Film Chapters', plural: 'Film Chapters' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'Watch the UAE' },
    { name: 'heading', type: 'text', defaultValue: 'See it before you go' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue: 'Five short films from the places our guests love most.',
    },
    {
      name: 'chapters',
      type: 'array',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'place', type: 'text', required: true },
        { name: 'video', type: 'upload', relationTo: 'media' },
        { name: 'poster', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}

export const StatementBlockConfig: Block = {
  slug: 'statement',
  labels: { singular: 'Statement', plural: 'Statements' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'AB Tours UAE' },
    {
      name: 'prefixText',
      type: 'text',
      defaultValue: 'Desert, mountains, sea and city. ',
    },
    {
      name: 'highlightedPhrase',
      type: 'text',
      defaultValue: 'Every journey planned by locals',
    },
    {
      name: 'suffixText',
      type: 'text',
      defaultValue: ' — and every request answered by a real person.',
    },
  ],
}

export const EmiratesRailBlockConfig: Block = {
  slug: 'emiratesRail',
  labels: { singular: 'Emirates Rail', plural: 'Emirates Rails' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'UAE Experiences' },
    { name: 'heading', type: 'text', defaultValue: 'Discover the Emirates' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'Each emirate has its own character. Most guests combine two or three. Tap the heart to save one to your trip.',
    },
    {
      name: 'emirates',
      type: 'relationship',
      relationTo: 'emirates',
      hasMany: true,
      admin: { description: 'Leave empty to show all emirates.' },
    },
  ],
}

export const SpinCompassBlockConfig: Block = {
  slug: 'spinCompass',
  labels: { singular: 'Spin Compass', plural: 'Spin Compasses' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'Can’t decide?' },
    { name: 'heading', type: 'text', defaultValue: 'Spin for an adventure' },
    {
      name: 'line',
      type: 'text',
      defaultValue: 'Let the compass choose your next UAE experience.',
    },
    { name: 'buttonLabel', type: 'text', defaultValue: 'Spin the compass' },
  ],
}

export const SeasonCampaignBlockConfig: Block = {
  slug: 'seasonCampaign',
  labels: { singular: 'Season Campaign', plural: 'Season Campaigns' },
  fields: [
    blockSettingsField(),
    { name: 'tag', type: 'text', defaultValue: 'This season' },
    { name: 'headlinePrefix', type: 'text', defaultValue: 'Winter in the UAE is' },
    { name: 'headlineHighlight', type: 'text', defaultValue: 'on' },
    {
      name: 'text',
      type: 'textarea',
      defaultValue:
        'Desert camps under the stars, sunrise balloon flights, mountain trails and beach days — the best months to be outside.',
    },
    {
      name: 'quickLinks',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
    { name: 'buttonLabel', type: 'text', defaultValue: 'Plan my winter escape' },
    { name: 'quoteItem', type: 'text', defaultValue: 'Winter in the UAE' },
    { name: 'backgroundImage', type: 'upload', relationTo: 'media' },
    {
      name: 'bridgeToDark',
      type: 'checkbox',
      label: 'Bridge into dark section below',
      defaultValue: true,
    },
  ],
}

export const B2BAccordionBlockConfig: Block = {
  slug: 'b2bAccordion',
  labels: { singular: 'B2B Accordion', plural: 'B2B Accordions' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'B2B & Corporate Solutions' },
    { name: 'heading', type: 'text', defaultValue: 'A partner on the ground' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue:
        'For travel agencies, companies and event organisers working in the UAE.',
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'b2bServices',
      hasMany: true,
      admin: { description: 'Leave empty to show all B2B services.' },
    },
  ],
}

export const PartnersStripBlockConfig: Block = {
  slug: 'partnersStrip',
  labels: { singular: 'Partners Strip', plural: 'Partners Strips' },
  fields: [
    blockSettingsField(),
    { name: 'label', type: 'text', defaultValue: 'Strategic Partners' },
    { name: 'heading', type: 'text', label: 'Optional heading' },
    {
      name: 'filterGroup',
      type: 'select',
      dbName: 'ps_grp',
      label: 'Filter partners by',
      defaultValue: 'homepage',
      options: [
        { label: 'Show on homepage', value: 'homepage' },
        { label: 'Hotels & resorts', value: 'Hotels & resorts' },
        { label: 'Attractions', value: 'Attractions' },
        { label: 'Airlines & cruise lines', value: 'Airlines & cruise lines' },
      ],
    },
    {
      name: 'partners',
      type: 'relationship',
      relationTo: 'partners',
      hasMany: true,
      admin: { description: 'Leave empty to use the filter above.' },
    },
  ],
}

export const MomentsWallBlockConfig: Block = {
  slug: 'momentsWall',
  labels: { singular: 'Moments Wall', plural: 'Moments Walls' },
  fields: [
    blockSettingsField(),
    { name: 'hashtag', type: 'text', defaultValue: '#ABToursUAE' },
    { name: 'heading', type: 'text', defaultValue: 'Moments from our travellers' },
    {
      name: 'intro',
      type: 'textarea',
      defaultValue: 'Share yours with #ABToursUAE — the best ones end up here.',
    },
    {
      name: 'photos',
      type: 'array',
      fields: [
        { name: 'image', type: 'upload', relationTo: 'media', required: true },
        { name: 'caption', type: 'text', required: true },
      ],
    },
  ],
}

export const GuidesGridBlockConfig: Block = {
  slug: 'guidesGrid',
  labels: { singular: 'Guides Grid', plural: 'Guides Grids' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'Resources' },
    { name: 'heading', type: 'text', defaultValue: 'Travel guides' },
    { name: 'linkLabel', type: 'text', defaultValue: 'All guides' },
    { name: 'linkHref', type: 'text', defaultValue: '/resources/travel-guides' },
    { name: 'count', type: 'number', defaultValue: 4, min: 1, max: 12 },
  ],
}

export const ContactRowsBlockConfig: Block = {
  slug: 'contactRows',
  labels: { singular: 'Contact Rows', plural: 'Contact Rows' },
  fields: [
    blockSettingsField(),
    { name: 'eyebrow', type: 'text', defaultValue: 'Contact & Enquiries' },
    { name: 'headingPrefix', type: 'text', defaultValue: 'Three ways' },
    { name: 'headingHighlight', type: 'text', defaultValue: 'to start.' },
    {
      name: 'rows',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'line', type: 'text', required: true },
        { name: 'href', type: 'text', required: true },
      ],
    },
  ],
}
