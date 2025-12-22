// heros/config.ts
import { developer } from '@/access/developer'
import { cta } from '@/fields/cta'
import type { Field } from 'payload'
import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    { name: 'headline', type: 'text', required: true },
    { name: 'subheadline', type: 'textarea' },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },

    {
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
    },

    cta,
    {
      name: 'config',
      type: 'relationship',
      relationTo: 'heroes',
      required: true,
      label: 'Hero Configuration - Developer-only',
      admin: {
        description: 'Developer-only hero behavior',
        hidden: !developer,
      },
    },
  ],
}
