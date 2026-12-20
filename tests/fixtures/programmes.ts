import type { ProgrammeIndexEntry } from '@/lib/programmes'

/**
 * SAMPLE DATA from the demo site, NOT ASUL's real programme list.
 * Milestone 2 replaces this with Payload content (marked unverified until ASUL confirms).
 */
const rows: Array<[string, string, ProgrammeIndexEntry['level'], string]> = [
  ['Bachelor of Arts with Education', 'education', 'degree', '3 years'],
  ['Bachelor of Science with Education', 'education', 'degree', '3 years'],
  ['Diploma in Primary Education', 'education', 'diploma', '2 years'],
  ['Postgraduate Studies in Education', 'education', 'postgraduate', '1 year'],
  ['Master of Education', 'education', 'masters', '2 years'],
  ['Bachelor of Business Administration', 'business-and-management', 'degree', '3 years'],
  ['Bachelor of Accounting and Finance', 'business-and-management', 'degree', '3 years'],
  ['Diploma in Business Administration', 'business-and-management', 'diploma', '2 years'],
  ['Certificate in Accounting', 'business-and-management', 'certificate', '1 year'],
  ['Bachelor of Information Technology', 'science-and-technology', 'degree', '3 years'],
  ['Diploma in Computer Science', 'science-and-technology', 'diploma', '2 years'],
  ['Certificate in ICT', 'science-and-technology', 'certificate', '1 year'],
  ['Bachelor of Divinity', 'theology-and-humanities', 'degree', '3 years'],
  ['Diploma in Theology', 'theology-and-humanities', 'diploma', '2 years'],
  ['Certificate in Christian Ministry', 'theology-and-humanities', 'certificate', '1 year'],
  ['Master of Arts in Theology', 'theology-and-humanities', 'masters', '2 years'],
]

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const sampleProgrammes: ProgrammeIndexEntry[] = rows.map(([name, faculty, level, duration]) => ({
  slug: slugify(name),
  name,
  level,
  faculty,
  duration,
  // Demo assignment of campuses: sample only.
  campuses: ['main'],
}))
