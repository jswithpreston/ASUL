import type { CollectionConfig } from 'payload'

/** Milestone 1 placeholder. Milestone 2 wires in the image-engine Payload adapter. */
export const Media: CollectionConfig = {
  slug: 'media',
  access: { read: () => true },
  fields: [{ name: 'alt', type: 'text', required: true }],
  upload: true,
}
