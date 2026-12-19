import type { CollectionConfig } from 'payload'
import { PHASE2 } from '@/lib/features'
import { assetImageField } from '@/fields/images'
import { sampleField } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

/** Phase 2: built and tested, hidden from the admin, nav and sitemap until FEATURE_PHASE2=true. */
export const News: CollectionConfig = {
  slug: 'news',
  admin: { useAsTitle: 'title', hidden: !PHASE2, group: 'Phase 2' },
  access: { read: () => PHASE2 },
  versions: { drafts: true },
  hooks: { afterChange: [revalidateCollection('news')], afterDelete: [revalidateAfterDelete('news')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'category', type: 'select', options: ['News', 'Announcement', 'Campus life'], defaultValue: 'News' },
    { name: 'publishedOn', type: 'date', required: true },
    { name: 'excerpt', type: 'textarea' },
    assetImageField(),
    { name: 'body', type: 'richText' },
    sampleField,
  ],
}
