// collections/Sections.ts

import type { CollectionConfig } from 'payload'

export const Sections: CollectionConfig = {
  slug: 'sections',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Section Name',
    },

    {
      name: 'page',
      type: 'relationship',
      relationTo: 'pages',
      required: true,
      label: 'Page',
    },

    {
      name: 'anchor',
      type: 'text',
      required: true,
      label: 'Anchor ID',
      admin: {
        description: 'Example: about-us, camps, contact',
      },
    },

    {
      name: 'link',
      type: 'text',
      admin: {
        readOnly: true,
      },
      hooks: {
        beforeChange: [
          ({ data }) => {
            if (!data?.anchor) return ''
            return `#${data.anchor}`
          },
        ],
      },
    },
  ],
}
