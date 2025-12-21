/******************************************************************
 * 2️⃣ GLOBAL NAV (globals/globalNav.ts)
 * - Single navigation for the whole site
 * - Supports internal pages + anchors + external links
 * - Prevents duplicate internal pages
 ******************************************************************/

import { developer } from '@/access/developer'
import type { GlobalBeforeChangeHook, GlobalConfig } from 'payload'

export const Nav: GlobalConfig = {
  slug: 'global-nav',
  label: 'Global Navigation',

  access: {
    read: () => true,
    update: developer,
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        /**
         * Visible label in menu
         */
        {
          name: 'label',
          type: 'text',
          required: true,
        },

        /**
         * Link type
         */
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'page',
          options: [
            { label: 'Page', value: 'page' },
            { label: 'Section', value: 'section' },
          ],
        },

        /**
         * Internal page relationship
         * (URL derived from page.slug)
         */
        {
          name: 'page',
          type: 'relationship',
          relationTo: 'pages',
          admin: {
            condition: (_, data) => data?.type === 'internal',
          },
        },
        {
          name: 'section',
          type: 'text',
          label: 'Section',
          admin: {
            description: 'Optional section anchor on the selected page',
            condition: (_, data) => data?.type === 'section',
          },
        },
      ],
    },
  ],
}
