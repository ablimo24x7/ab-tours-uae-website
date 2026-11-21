import type { Field } from 'payload'

export interface SectionControlSpec {
  key: string
  label: string
}

export const sectionControlsField = (sections: SectionControlSpec[]): Field => ({
  name: 'sectionControls',
  type: 'group',
  label: 'Section controls',
  admin: {
    description:
      'Hide any default template section or override its heading and intro. Leave empty for the default text.',
  },
  fields: sections.map((sec) => ({
    name: sec.key,
    type: 'group',
    label: sec.label,
    fields: [
      {
        name: 'hidden',
        type: 'checkbox',
        label: `Hide "${sec.label}" section`,
        defaultValue: false,
      },
      {
        name: 'heading',
        type: 'text',
        label: 'Heading override',
      },
      {
        name: 'intro',
        type: 'textarea',
        label: 'Intro override',
      },
    ],
  })),
})
