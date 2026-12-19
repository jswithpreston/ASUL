import { unstable_cache } from 'next/cache'
import config from '@payload-config'
import { getPayload } from 'payload'
import { compareProgrammes, type LevelSlug } from './levels'
import type { ProgrammeIndexEntry } from './programmes'
import { siteDefaults, type Fact, type Site } from './site'

/**
 * Read side of the CMS. Everything is cached by tag and revalidated by the Payload hooks
 * (src/hooks/revalidate.ts), so visitors almost never reach the database.
 */
const payload = () => getPayload({ config })

type FactGroup<T> = { value?: T | null; verified?: { status?: string | null } | null } | null | undefined
const toFact = <T,>(g: FactGroup<T>, fallback: Fact<T>): Fact<T> =>
  g && g.value ? { value: g.value, verified: g.verified?.status === 'verified' } : { ...fallback, verified: false }

export const getSite = unstable_cache(
  async (): Promise<Site> => {
    const s = await (await payload()).findGlobal({ slug: 'siteSettings' })
    return {
      name: s.name || siteDefaults.name,
      shortName: siteDefaults.shortName,
      motto: s.motto || siteDefaults.motto,
      address: s.address || siteDefaults.address,
      poBox: s.poBox || siteDefaults.poBox,
      country: siteDefaults.country,
      phoneMain: toFact(s.phoneMain, siteDefaults.phoneMain),
      phoneAdmissions: toFact(s.phoneAdmissions, siteDefaults.phoneAdmissions),
      whatsappNumber: toFact(s.whatsappNumber, siteDefaults.whatsappNumber),
      whatsappText: s.whatsappText || siteDefaults.whatsappText,
      admissionsEmail: toFact(s.admissionsEmail, siteDefaults.admissionsEmail),
      applyUrl: toFact(s.applyUrl, siteDefaults.applyUrl),
    }
  },
  ['site'],
  { tags: ['site'] },
)

export type FacultyCard = { slug: string; name: string; summary: string; image: string; isSample: boolean }
export type CampusCard = { slug: string; name: string; place: string; isMain: boolean; confirmed: boolean }

export const getFaculties = unstable_cache(
  async (): Promise<FacultyCard[]> => {
    const { docs } = await (await payload()).find({ collection: 'faculties', where: { _status: { equals: 'published' } }, sort: 'order', limit: 20, depth: 0, pagination: false })
    return docs.map((f) => ({ slug: f.slug, name: f.name, summary: f.summary ?? '', image: f.image ?? '', isSample: Boolean(f.isSample) }))
  },
  ['faculties'],
  { tags: ['faculties'] },
)

export const getCampuses = unstable_cache(
  async (): Promise<CampusCard[]> => {
    const { docs } = await (await payload()).find({ collection: 'campuses', where: { _status: { equals: 'published' } }, sort: 'order', limit: 10, depth: 0, pagination: false })
    return docs.map((c) => ({
      slug: c.slug,
      name: c.name,
      place: c.town ?? '',
      isMain: Boolean(c.isMain),
      confirmed: c.confirmation?.verified?.status === 'verified',
    }))
  },
  ['campuses'],
  { tags: ['campuses'] },
)

/** The small prebuilt index the /programmes page filters on the client (kept well under 10 KB). */
export const getProgrammeIndex = unstable_cache(
  async (): Promise<ProgrammeIndexEntry[]> => {
    const p = await payload()
    const [{ docs }, faculties, campuses] = await Promise.all([
      p.find({ collection: 'programmes', where: { _status: { equals: 'published' } }, limit: 200, depth: 0, pagination: false }),
      p.find({ collection: 'faculties', limit: 50, depth: 0, pagination: false }),
      p.find({ collection: 'campuses', limit: 50, depth: 0, pagination: false }),
    ])
    const fac = new Map(faculties.docs.map((f) => [f.id, f.slug]))
    const camp = new Map(campuses.docs.map((c) => [c.id, c.slug]))
    return docs
      .map((d) => ({
        slug: d.slug,
        name: d.name,
        level: d.level as LevelSlug,
        faculty: fac.get(d.faculty as number) ?? '',
        campuses: ((d.campuses as number[]) ?? []).map((id) => camp.get(id)).filter((x): x is string => Boolean(x)),
        duration: d.duration?.value ?? '',
      }))
      .sort(compareProgrammes)
  },
  ['programme-index'],
  { tags: ['programmes', 'faculties', 'campuses'] },
)
