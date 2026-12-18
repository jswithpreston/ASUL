import type { CollectionConfig } from 'payload'
import { PHASE2 } from '@/lib/features'
import { assetImageField } from '@/fields/images'
import { sampleField } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

/** Phase 2: hidden until FEATURE_PHASE2=true. */
export const Events: CollectionConfig = {
  slug: 'events',
  admin: { useAsTitle: 'title', hidden: !PHASE2, group: 'Phase 2' },
  access: { read: () => PHASE2 },
  versions: { drafts: true },
  hooks: { afterChange: [revalidateCollection('events')], afterDelete: [revalidateAfterDelete('events')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'start', type: 'date', required: true, admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'end', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'location', type: 'text' },
    assetImageField(),
    { name: 'description', type: 'richText' },
    sampleField,
  ],
}
