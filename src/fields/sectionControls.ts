import type { Field } from 'payload'

export interface SectionControlSpec {
  key: string
  label: string
  /** Show heading override field (defaults to true). */
  heading?: boolean
  /** Show intro override field (defaults to false). */
  intro?: boolean
}

export const sectionControlsField = (sections: SectionControlSpec[]): Field => ({
  name: 'sectionControls',
  type: 'group',
  label: 'Section controls',
  admin: {
    description:
      'Hide any default template section or override its supported heading and intro. Leave empty for the default text.',
  },
  fields: sections.map((sec) => {
    const fields: Field[] = [
      {
        name: 'hidden',
        type: 'checkbox',
        label: `Hide "${sec.label}" section`,
        defaultValue: false,
      },
    ]
    if (sec.heading !== false) {
      fields.push({
        name: 'heading',
        type: 'text',
        label: 'Heading override',
      })
    }
    if (sec.intro === true) {
      fields.push({
        name: 'intro',
        type: 'textarea',
        label: 'Intro override',
      })
    }
    return {
      name: sec.key,
      type: 'group',
      label: sec.label,
      fields,
    }
  }),
})
