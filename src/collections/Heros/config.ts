import { anyone } from '@/access/anyone'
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
    read: anyone,
    create: developer,
    update: developer,
    delete: developer,
  },
  fields: [
    /* ------------------------------
     * Internal
     * ------------------------------ */
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Internal Name',
    },

    /* ------------------------------
     * Headline
     * ------------------------------ */
    {
      name: 'headline',
      type: 'group',
      label: 'Headline',
      fields: [
        {
          name: 'fontSize',
          type: 'select',
          defaultValue: 'xl',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
            { label: 'Extra Large', value: 'xl' },
            { label: 'Hero', value: 'hero' },
          ],
        },
        {
          name: 'color',
          type: 'select',
          defaultValue: 'foreground',
          options: [
            { label: 'Default', value: 'foreground' },
            { label: 'Muted', value: 'muted' },
            { label: 'Primary', value: 'primary' },
            { label: 'Accent', value: 'accent' },
          ],
        },
        {
          name: 'align',
          type: 'select',
          defaultValue: 'center',
          options: [
            { label: 'Left', value: 'left' },
            { label: 'Center', value: 'center' },
            { label: 'Right', value: 'right' },
          ],
        },
        {
          name: 'maxWidth',
          type: 'select',
          defaultValue: 'xl',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
            { label: 'Extra Large', value: 'xl' },
            { label: 'Full', value: 'full' },
          ],
        },

        /* ------------------------------
         * Developer Rendering Hook
         * ------------------------------ */
        {
          name: 'customComponent',
          type: 'select',
          label: 'Custom React Component Key',
          defaultValue: 'none',
          options: [
            { label: 'ColourfulText', value: 'colourfulText' },
            { label: 'Gradient Reveal', value: 'gradientReveal' },
            { label: 'None', value: 'none' },
          ],
        },
      ],
    },

    /* ------------------------------
     * Subheadline
     * ------------------------------ */
    {
      name: 'subheadline',
      type: 'group',
      label: 'Subheadline',
      fields: [
        {
          name: 'fontSize',
          type: 'select',
          defaultValue: 'md',
          options: [
            { label: 'Small', value: 'sm' },
            { label: 'Medium', value: 'md' },
            { label: 'Large', value: 'lg' },
          ],
        },
        {
          name: 'color',
          type: 'select',
          defaultValue: 'muted',
          options: [
            { label: 'Muted', value: 'muted' },
            { label: 'Foreground', value: 'foreground' },
            { label: 'Primary', value: 'primary' },
          ],
        },
      ],
    },

    /* ------------------------------
     * Visual Types
     * ------------------------------ */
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
    },
    {
      name: 'backgroundType',
      type: 'select',
      defaultValue: 'none',
      label: 'Background Type',
      options: [
        { label: 'None', value: 'none' },
        { label: 'Beams with Collision', value: 'beamsWithCollision' },
      ],
    },
  ],
}
