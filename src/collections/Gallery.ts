import type { CollectionConfig } from 'payload'
import { assetImageField } from '@/fields/images'
import { sampleField } from '@/fields/verified'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

export const GALLERY_LIMIT = 20 // from the signed proposal

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  admin: { useAsTitle: 'caption', defaultColumns: ['caption', 'image', 'order'] },
  access: { read: () => true },
  hooks: {
    beforeValidate: [
      async ({ operation, req }) => {
        if (operation !== 'create') return
        const { totalDocs } = await req.payload.count({ collection: 'gallery' })
        if (totalDocs >= GALLERY_LIMIT) throw new Error(`The gallery is limited to ${GALLERY_LIMIT} photos (signed proposal). Change request needed for more.`)
      },
    ],
    afterChange: [revalidateCollection('gallery')],
    afterDelete: [revalidateAfterDelete('gallery')],
  },
  fields: [
    assetImageField('image', 'Photo', true),
    { name: 'caption', type: 'text', required: true },
    { name: 'alt', type: 'text', admin: { description: 'Leave empty to use the photo\'s own alt text' } },
    { name: 'order', type: 'number', defaultValue: 10 },
    sampleField,
  ],
}
