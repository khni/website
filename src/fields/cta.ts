import { developer } from '@/access/developer'
import { payloadCtaOptions } from '@/features/constants'
import type { Field } from 'payload'

export const cta: Field = {
  name: 'ctas',
  type: 'array',
  label: 'CTAs',
  minRows: 0,
  maxRows: 5, // optional safeguard
  interfaceName: 'Cta',
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
      localized: true,
    },

    {
      name: 'action',
      type: 'select',
      required: true,
      defaultValue: 'link',
      options: [
        { label: 'Link', value: 'link' },
        { label: 'Open Dialog', value: 'dialog' },
      ],
      admin: {
        hidden: !developer,
      },
    },

    {
      name: 'href',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData.action === 'link',
        hidden: !developer,
      },
    },

    {
      name: 'dialogId',
      type: 'select',
      options: payloadCtaOptions,
      admin: {
        condition: (_, siblingData) => siblingData.action === 'dialog',
        hidden: !developer,
      },
    },
  ],
}
