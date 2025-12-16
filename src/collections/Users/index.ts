import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { developer } from '@/access/developer'
import { admin } from '@/access/admin'
import { adminOrDeveloper } from '@/access/adminOrDeveloper'

export const Users: CollectionConfig = {
  slug: 'users',

  auth: true,

  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
  },

  access: {
    admin: adminOrDeveloper,
    create: adminOrDeveloper,
    read: adminOrDeveloper,
    update: adminOrDeveloper,
    delete: adminOrDeveloper,
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'user',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Developer', value: 'developer' },
        { label: 'Editor', value: 'editor' },
        { label: 'User', value: 'user' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],

  timestamps: true,
}
