import type { CollectionConfig } from 'payload'
import { assetImageField } from '@/fields/images'
import { sampleField, verifiedGroup } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

export const Campuses: CollectionConfig = {
  slug: 'campuses',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'town', 'isMain'] },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidateCollection('campuses', 'programmes')], afterDelete: [revalidateAfterDelete('campuses')] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField(),
    { name: 'confirmation', label: 'Name and town confirmed by ASUL', type: 'group', fields: [verifiedGroup()] },
    { name: 'town', type: 'text' },
    { name: 'address', type: 'text' },
    { name: 'mapLink', type: 'text', admin: { description: 'Google Maps link' } },
    assetImageField(),
    { name: 'isMain', type: 'checkbox', defaultValue: false },
    { name: 'order', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
    sampleField,
  ],
}
