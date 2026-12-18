import type { CollectionConfig } from 'payload'
import { sampleField } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

export const Departments: CollectionConfig = {
  slug: 'departments',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'faculty'] },
  access: { read: () => true },
  hooks: { afterChange: [revalidateCollection('faculties')], afterDelete: [revalidateAfterDelete('faculties')] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField(),
    { name: 'faculty', type: 'relationship', relationTo: 'faculties', required: true, index: true },
    sampleField,
  ],
}
