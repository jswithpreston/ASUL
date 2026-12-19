/** Shapes and helpers for site settings. Values come from the Payload `siteSettings` global (see content.ts). */
export type Fact<T> = { value: T; verified: boolean }

export type Site = {
  name: string
  shortName: string
  motto: string
  address: string
  poBox: string
  country: string
  phoneMain: Fact<string>
  phoneAdmissions: Fact<string>
  whatsappNumber: Fact<string>
  whatsappText: string
  admissionsEmail: Fact<string>
  applyUrl: Fact<string>
}

/** Used only until the global is filled in. Always unverified. Phones are from uniRank, not ASUL. */
export const siteDefaults: Site = {
  name: 'All Saints University Lango',
  shortName: 'ASUL',
  motto: 'Enlightenment with Godliness',
  address: 'Canon Lawrence Campus, Boroboro, Lira City',
  poBox: 'P.O. Box 32, Lira',
  country: 'Uganda',
  phoneMain: { value: '+256 782 003 301', verified: false },
  phoneAdmissions: { value: '+256 779 399 341', verified: false },
  whatsappNumber: { value: '256782003301', verified: false },
  whatsappText: 'Hello ASUL admissions, I would like to ask about applying.',
  admissionsEmail: { value: '', verified: false },
  applyUrl: { value: '/admissions', verified: false },
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`

export const whatsappHref = (site: Pick<Site, 'whatsappNumber' | 'whatsappText'>) =>
  `https://wa.me/${site.whatsappNumber.value}?text=${encodeURIComponent(site.whatsappText)}`
