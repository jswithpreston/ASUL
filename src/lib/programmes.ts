import { LEVEL_ORDER, compareProgrammes, type LevelSlug } from './levels'

/** One row of the small prebuilt index the programmes page filters on the client. */
export type ProgrammeIndexEntry = {
  slug: string
  name: string
  level: LevelSlug
  faculty: string // faculty slug
  campuses: string[] // campus slugs
  duration: string
}

export type ProgrammeFilters = { level?: string; faculty?: string; campus?: string; q?: string }

const isLevel = (v: string | undefined): v is LevelSlug => !!v && (LEVEL_ORDER as readonly string[]).includes(v)

/** Pure filter used by the client island (and unit tests). Result is in official level order. */
export function filterProgrammes(
  list: ProgrammeIndexEntry[],
  f: ProgrammeFilters,
  facultyName: (slug: string) => string = (s) => s,
): ProgrammeIndexEntry[] {
  const q = f.q?.trim().toLowerCase()
  return list
    .filter(
      (p) =>
        (!isLevel(f.level) || p.level === f.level) &&
        (!f.faculty || p.faculty === f.faculty) &&
        (!f.campus || p.campuses.includes(f.campus)) &&
        (!q || `${p.name} ${facultyName(p.faculty)}`.toLowerCase().includes(q)),
    )
    .sort(compareProgrammes)
}
