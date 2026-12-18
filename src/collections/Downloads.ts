import type { CollectionConfig } from 'payload'
import { sampleField } from '@/fields/verified'
import { revalidateAfterDelete, revalidateCollection } from '@/hooks/revalidate'

/** Forms, brochures, prospectus. The file size is shown next to each link on the site. */
export const Downloads: CollectionConfig = {
  slug: 'downloads',
  admin: { useAsTitle: 'title' },
  access: { read: () => true },
  upload: { staticDir: 'uploads/downloads', mimeTypes: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'] },
  hooks: { afterChange: [revalidateCollection('downloads', 'pages')], afterDelete: [revalidateAfterDelete('downloads')] },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'category', type: 'select', options: ['Admissions', 'Fees', 'Policies', 'Forms', 'Other'], defaultValue: 'Other' },
    sampleField,
  ],
}
