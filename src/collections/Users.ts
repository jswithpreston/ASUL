import type { CollectionConfig } from 'payload'

/**
 * Phase 1: only `admin` (the developer) can sign in to /admin.
 * `editor` and `publisher` are defined now but stay disabled until Phase 2.
 */
export const Users: CollectionConfig = {
  slug: 'users',
  admin: { useAsTitle: 'email' },
  auth: { tokenExpiration: 60 * 60 * 8, maxLoginAttempts: 5, lockTime: 15 * 60 * 1000 },
  access: {
    admin: ({ req }) => req.user?.role === 'admin',
    create: ({ req }) => req.user?.role === 'admin',
    update: ({ req }) => req.user?.role === 'admin',
    delete: ({ req }) => req.user?.role === 'admin',
    read: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      saveToJWT: true,
      options: [
        { label: 'Admin (developer)', value: 'admin' },
        { label: 'Editor (Phase 2, disabled)', value: 'editor' },
        { label: 'Publisher (Phase 2, disabled)', value: 'publisher' },
      ],
    },
  ],
}
