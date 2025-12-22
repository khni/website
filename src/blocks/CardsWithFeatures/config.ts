import { developer } from '@/access/developer'
import { cta } from '@/fields/cta'
import { slugField, type Block } from 'payload'

export const CardsWithFeatures: Block = {
  slug: 'cardsWithFeatures',
  interfaceName: 'CardsWithFeaturesBlock',
  labels: {
    singular: 'Cards With Features',
    plural: 'Cards With Features',
  },
  fields: [
    // ===== Section Content =====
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
      required: true,
      label: 'Headline',
    },
    {
      name: 'subheadline',
      type: 'text',
      label: 'Subheadline',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    cta,

    // ===== Cards =====
    {
      name: 'cards',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Cards',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Card Title',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Card Image',
        },
        {
          name: 'features',
          type: 'array',
          required: true,
          minRows: 1,
          label: 'Features',
          fields: [
            {
              name: 'text',
              type: 'text',
              required: true,
              label: 'Feature Text',
            },
          ],
        },
      ],
    },
  ],
}
