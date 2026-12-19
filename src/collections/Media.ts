import type { CollectionConfig } from 'payload'
import { imageEngineAfterDelete, imageEngineField } from 'image-engine/payload'
import { imageEngineAfterChange } from '@/lib/image-engine-payload'
import { engine, imageQueue, ORIGINALS_DIR } from '@/lib/image-engine'
import { PHASE2 } from '@/lib/features'
import { revalidateCollection } from '@/hooks/revalidate'

/**
 * Staff uploads (Phase 2) processed by image-engine in the background (one at a time).
 * The adapter marks processed images `approved`, so ASUL's publication approval is tracked
 * separately in `publicationApproved`, which the production guard checks.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  admin: { hidden: !PHASE2, group: 'Phase 2' },
  access: { read: () => true },
  upload: {
    staticDir: ORIGINALS_DIR,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/heic'],
    imageSizes: [], // image-engine makes every variant; Payload must not
    adminThumbnail: undefined,
  },
  fields: [
    { name: 'alt', type: 'text', required: true },
    { name: 'credit', type: 'text' },
    { name: 'consent', type: 'text', admin: { description: 'Where consent to publish people in this photo is recorded.' } },
    {
      name: 'publicationApproved',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'ASUL has approved publishing this photo. Placeholders block production.' },
    },
    imageEngineField as never,
  ],
  hooks: {
    afterChange: [
      imageEngineAfterChange({ engine, staticDir: ORIGINALS_DIR, collection: 'media', queue: imageQueue }),
      revalidateCollection('media'),
    ],
    afterDelete: [imageEngineAfterDelete({ engine })],
  },
}
