import type { CollectionConfig } from 'payload'

/** Contact form submissions. Created only by the server (local API); readable by admins only. */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  admin: { useAsTitle: 'subject', defaultColumns: ['name', 'subject', 'status', 'createdAt'] },
  access: {
    create: () => false,
    read: ({ req }) => req.user?.role === 'admin',
    update: ({ req }) => req.user?.role === 'admin',
    delete: ({ req }) => req.user?.role === 'admin',
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'subject', type: 'text', required: true },
    { name: 'message', type: 'textarea', required: true },
    { name: 'status', type: 'select', defaultValue: 'new', options: ['new', 'answered', 'spam'] },
    { name: 'emailSent', type: 'checkbox', defaultValue: false },
    { name: 'ipHash', type: 'text', admin: { readOnly: true, description: 'Salted hash, never the raw IP' } },
  ],
}
