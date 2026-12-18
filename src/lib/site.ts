/**
 * Site-wide settings used by the layout shell.
 * Milestone 2 moves these into the Payload `siteSettings` global.
 * Every value here that ASUL has not confirmed is marked `verified: false`.
 */
export type Fact<T> = { value: T; verified: boolean }

const unverified = <T>(value: T): Fact<T> => ({ value, verified: false })

export const site = {
  name: 'All Saints University Lango',
  shortName: 'ASUL',
  motto: 'Enlightenment with Godliness',
  // Phone numbers are from a public listing (uniRank), NOT confirmed by ASUL.
  phoneMain: unverified('+256 782 003 301'),
  phoneAdmissions: unverified('+256 779 399 341'),
  // WhatsApp number and Apply URL are pending from ASUL: placeholders.
  whatsappNumber: unverified('256782003301'),
  whatsappText: 'Hello ASUL admissions, I would like to ask about applying.',
  applyUrl: unverified('/admissions'),
  address: 'Canon Lawrence Campus, Boroboro, Lira City',
  poBox: 'P.O. Box 32, Lira',
  country: 'Uganda',
}

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`

export const whatsappHref = () =>
  `https://wa.me/${site.whatsappNumber.value}?text=${encodeURIComponent(site.whatsappText)}`

export const campuses = [
  { slug: 'main', name: 'Lira main campus', place: 'Boroboro', confirmed: true },
  { slug: 'campus-2', name: 'Second campus', place: 'TBC', confirmed: false },
  { slug: 'campus-3', name: 'Third campus', place: 'TBC', confirmed: false },
] as const

export const faculties = [
  { slug: 'education', name: 'Education', blurb: 'Teachers and education leaders', image: 'events-classroom-session-8760' },
  { slug: 'business-and-management', name: 'Business and Management', blurb: 'Accounting, management, enterprise', image: 'events-boardroom-meeting-6051' },
  { slug: 'science-and-technology', name: 'Science and Technology', blurb: 'Computing and applied science', image: 'campus-building-entrance-6927' },
  { slug: 'theology-and-humanities', name: 'Theology and Humanities', blurb: 'Theology, ministry, humanities', image: 'events-bishop-at-lectern-6107' },
] as const
