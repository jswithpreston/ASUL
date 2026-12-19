import type { CollectionConfig } from 'payload'
import { assetImageField } from '@/fields/images'
import { fact, sampleField } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

export const Faculties: CollectionConfig = {
  slug: 'faculties',
  admin: { useAsTitle: 'name' },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidateCollection('faculties', 'programmes')], afterDelete: [revalidateAfterDelete('faculties')] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField(),
    { name: 'summary', type: 'text', admin: { description: 'One line, shown in menus and cards' } },
    { name: 'lead', type: 'textarea', admin: { description: 'Intro paragraph for the faculty page' } },
    fact('dean', 'Dean', { type: 'text' }),
    assetImageField(),
    { name: 'departments', type: 'join', collection: 'departments', on: 'faculty' },
    { name: 'order', type: 'number', defaultValue: 10, admin: { position: 'sidebar' } },
    sampleField,
  ],
}
