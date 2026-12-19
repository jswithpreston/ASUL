import type { CollectionConfig } from 'payload'
import { pageBlocks } from '@/blocks'
import { assetImageField } from '@/fields/images'
import { sampleField } from '@/fields/verified'
import { slugField } from '@/fields/slug'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

/** Flexible template: About, Governance, Student Services, Fees, Contact, Downloads, Gallery, Privacy… */
export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'slug', 'template', '_status'] },
  access: { read: () => true },
  versions: { drafts: true },
  hooks: { afterChange: [revalidateCollection('pages')], afterDelete: [revalidateAfterDelete('pages')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      name: 'template',
      type: 'select',
      defaultValue: 'generic',
      options: ['generic', 'admissions', 'about', 'governance', 'student-services', 'fees', 'contact', 'downloads', 'gallery', 'privacy'],
      admin: { description: 'Contact, Downloads and Gallery add their own sections (form, file list, photo grid).' },
    },
    { name: 'intro', type: 'textarea' },
    assetImageField('heroImage', 'Hero image'),
    { name: 'layout', type: 'blocks', blocks: pageBlocks },
    { name: 'metaDescription', type: 'textarea', maxLength: 170 },
    sampleField,
  ],
}
