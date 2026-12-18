import type { CollectionConfig } from 'payload'
import { LEVELS } from '@/lib/levels'
import { fact, sampleField, verifiedGroup } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

export const Programmes: CollectionConfig = {
  slug: 'programmes',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'level', 'faculty', '_status'] },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidateCollection('programmes')], afterDelete: [revalidateAfterDelete('programmes')] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField(),
    // Order of options is the official ASUL level order.
    { name: 'level', type: 'select', required: true, index: true, options: LEVELS.map((l) => ({ label: l.label, value: l.slug })) },
    { name: 'faculty', type: 'relationship', relationTo: 'faculties', required: true, index: true },
    { name: 'departments', type: 'relationship', relationTo: 'departments', hasMany: true },
    { name: 'campuses', type: 'relationship', relationTo: 'campuses', hasMany: true, required: true },
    fact('duration', 'Duration', { type: 'text', required: true }),
    {
      name: 'studyModes',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Day', value: 'day' },
        { label: 'Evening', value: 'evening' },
        { label: 'Weekend', value: 'weekend' },
        { label: 'Distance', value: 'distance' },
      ],
    },
    fact('intakes', 'Intakes', { type: 'text', admin: { description: 'e.g. "August and January"' }}),
    {
      name: 'fees',
      type: 'group',
      fields: [
        { name: 'currency', type: 'text', defaultValue: 'UGX', admin: { readOnly: true } },
        {
          name: 'items',
          type: 'array',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'amount', type: 'number', required: true },
            { name: 'period', type: 'select', options: ['semester', 'year', 'total', 'once'] },
          ],
        },
        verifiedGroup(),
      ],
    },
    fact('entryRequirements', 'Entry requirements', { type: 'richText' }),
    { name: 'overview', type: 'richText' },
    { name: 'outcomes', type: 'array', fields: [{ name: 'text', type: 'text', required: true }] },
    { name: 'brochure', type: 'relationship', relationTo: 'downloads' },
    { name: 'applyUrl', type: 'text', admin: { description: 'Leave empty to use the site-wide Apply URL' } },
    sampleField,
  ],
}
