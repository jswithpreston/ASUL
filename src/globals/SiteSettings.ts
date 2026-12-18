import type { GlobalConfig } from 'payload'
import { fact } from '@/fields/verified'
import { revalidateGlobal } from '@/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'siteSettings',
  label: 'Site settings',
  access: { read: () => true },
  hooks: { afterChange: [revalidateGlobal('site')] },
  fields: [
    { name: 'name', type: 'text', defaultValue: 'All Saints University Lango', required: true },
    { name: 'motto', type: 'text', defaultValue: 'Enlightenment with Godliness', required: true },
    { name: 'address', type: 'text', defaultValue: 'Canon Lawrence Campus, Boroboro, Lira City', required: true },
    { name: 'poBox', type: 'text', defaultValue: 'P.O. Box 32, Lira' },
    fact('phoneMain', 'Main phone', { type: 'text' }),
    fact('phoneAdmissions', 'Admissions phone', { type: 'text' }),
    fact('whatsappNumber', 'WhatsApp number (digits only, with country code)', { type: 'text' }),
    { name: 'whatsappText', type: 'text', defaultValue: 'Hello ASUL admissions, I would like to ask about applying.' },
    fact('admissionsEmail', 'Admissions inbox', { type: 'email' }),
    fact('applyUrl', 'Apply URL', { type: 'text' }),
    {
      name: 'social',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
    {
      name: 'statistics',
      type: 'array',
      fields: [
        { name: 'label', type: 'text', required: true },
        fact('stat', 'Value', { type: 'text' }),
      ],
    },
  ],
}
