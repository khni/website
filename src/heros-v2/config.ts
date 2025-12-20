// heros/config.ts
import type { Field } from 'payload'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'heroImageType',
      type: 'select',
      defaultValue: 'none',
      label: 'Hero Image Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'Comet Card',
          value: 'CometCard',
        },
        {
          label: 'Pixelated Canvas',
          value: 'pixelatedCanvas',
        },
      ],
      required: true,
    },
    {
      name: 'Background',
      type: 'select',
      defaultValue: 'none',
      label: 'Background Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'Beams with Collision',
          value: 'beamsWithCollision',
        },
        {
          label: 'Image',
          value: 'image',
        },
      ],
      required: true,
    },
    {
      name: 'backgroundImageUrl',
      type: 'text',
      label: 'Background Image URL',
      admin: {
        placeholder: 'https://example.com/image.jpg',
        condition: (_, siblingData) => siblingData?.backgroundType === 'image',
      },
    },
    { name: 'headline', type: 'text', required: true },
    { name: 'subheadline', type: 'text' },
    { name: 'content', type: 'richText' },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'cta',
      type: 'array',
      maxRows: 2,
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'link', type: 'text', required: true },
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Primary', value: 'primary' },
            { label: 'Secondary', value: 'secondary' },
          ],
        },
      ],
    },
  ],
}
