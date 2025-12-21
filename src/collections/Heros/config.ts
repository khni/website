import { developer } from '@/access/developer'
import type { CollectionConfig } from 'payload'

export const Hero: CollectionConfig = {
  slug: 'heroes',
  labels: {
    singular: 'Hero Config',
    plural: 'Hero Configs',
  },
  admin: {
    useAsTitle: 'name',
    hidden: !developer,
  },
  access: {
    read: developer,
    create: developer,
    update: developer,
    delete: developer,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Internal Name',
    },
    {
      name: 'heroImageType',
      type: 'select',
      defaultValue: 'none',
      label: 'Hero Image Type',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Comet Card', value: 'CometCard' },
        { label: 'Pixelated Canvas', value: 'pixelatedCanvas' },
      ],
      required: true,
    },
    {
      name: 'backgroundType',
      type: 'select',
      defaultValue: 'none',
      label: 'Background Type',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Beams with Collision', value: 'beamsWithCollision' },
        { label: 'Image', value: 'image' },
      ],
      required: true,
    },
    {
      name: 'backgroundImageUrl',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.backgroundType === 'image',
      },
    },
  ],
}
