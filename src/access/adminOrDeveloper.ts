import type { AccessArgs } from 'payload'

import type { User } from '@/payload-types'

type isAuthenticated = (args: AccessArgs<User>) => boolean

export const adminOrDeveloper: isAuthenticated = ({ req: { user } }) => {
  return Boolean(user?.role === 'developer' || user?.role === 'admin')
}
