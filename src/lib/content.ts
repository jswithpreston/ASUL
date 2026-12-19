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

// ───────────── Milestone 3: pages, programme detail, faculties, gallery ─────────────
import type { Campus, Download, Faculty, Gallery, Page, Programme } from '@/payload-types'

const published = { _status: { equals: 'published' } } as const

export const getPage = unstable_cache(
  async (slug: string): Promise<Page | null> => {
    const { docs } = await (await payload()).find({ collection: 'pages', where: { slug: { equals: slug }, ...published }, limit: 1, depth: 2 })
    return docs[0] ?? null
  },
  ['page'],
  { tags: ['pages', 'downloads'] },
)

export const getPageSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const { docs } = await (await payload()).find({ collection: 'pages', where: published, limit: 100, depth: 0, pagination: false, select: { slug: true } })
    return docs.map((d) => d.slug)
  },
  ['page-slugs'],
  { tags: ['pages'] },
)

export type ProgrammeFull = Omit<Programme, 'faculty' | 'campuses' | 'brochure'> & {
  faculty: Faculty
  campuses: Campus[]
  brochure?: Download | null
}

export const getProgramme = unstable_cache(
  async (slug: string): Promise<ProgrammeFull | null> => {
    const { docs } = await (await payload()).find({ collection: 'programmes', where: { slug: { equals: slug }, ...published }, limit: 1, depth: 1 })
    return (docs[0] as unknown as ProgrammeFull) ?? null
  },
  ['programme'],
  { tags: ['programmes', 'faculties', 'campuses', 'downloads'] },
)

export const getFacultyPage = unstable_cache(
  async (slug: string) => {
    const p = await payload()
    const { docs } = await p.find({ collection: 'faculties', where: { slug: { equals: slug }, ...published }, limit: 1, depth: 1 })
    const faculty = docs[0]
    if (!faculty) return null
    const [{ docs: departments }, index] = await Promise.all([
      p.find({ collection: 'departments', where: { faculty: { equals: faculty.id } }, limit: 50, depth: 0, pagination: false, sort: 'name' }),
      getProgrammeIndex(),
    ])
    return { faculty: faculty as Faculty, departments, programmes: index.filter((x) => x.faculty === slug) }
  },
  ['faculty-page'],
  { tags: ['faculties', 'programmes', 'campuses'] },
)

export const getGallery = unstable_cache(
  async (): Promise<Gallery[]> => {
    const { docs } = await (await payload()).find({ collection: 'gallery', sort: 'order', limit: 20, depth: 0, pagination: false })
    return docs
  },
  ['gallery'],
  { tags: ['gallery'] },
)

export const getDownloads = unstable_cache(
  async (): Promise<Download[]> => {
    const { docs } = await (await payload()).find({ collection: 'downloads', sort: 'title', limit: 100, depth: 0, pagination: false })
    return docs
  },
  ['downloads'],
  { tags: ['downloads'] },
)
