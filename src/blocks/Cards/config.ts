import { slugField, type Block } from 'payload'
import { CARD_COLORS, SPARKLE_COLORS, CARD_EMOJIS, CARD_VARIANTS, CARD_ALIGNMENTS } from './options'
import { developer } from '@/access/developer'
import { cta } from '@/fields/cta'

export const ColourfulCards: Block = {
  slug: 'colourfulCards',

  labels: {
    singular: 'Cards Section',
    plural: 'Cards Sections',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    slugField(),
    {
      name: 'showInNav',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        hidden: !developer,
        description: 'Allow this page to appear in the global navigation',
      },
    },
    {
      name: 'headline',
      type: 'text',
    },

    {
      name: 'subheadline',
      type: 'textarea',
    },
    {
      name: 'alignment',
      type: 'select',
      defaultValue: 'center',
      options: CARD_ALIGNMENTS,
    },
    cta,
    {
      name: 'cards',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'emoji',
          type: 'select',
          required: true,
          options: CARD_EMOJIS,
        },
        {
          name: 'color',
          type: 'select',
          required: true,
          options: CARD_COLORS,
        },
        {
          name: 'sparkleColor',
          type: 'select',
          required: true,
          options: SPARKLE_COLORS,
        },
        {
          name: 'variant',
          type: 'select',
          defaultValue: 'default',
          options: CARD_VARIANTS,
        },
        {
          name: 'featured',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
  ],
}
