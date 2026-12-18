/**
 * Official ASUL level order (from ASUL):
 * Masters → Postgraduate diploma → Bachelor's degree → Diploma → Certificate.
 * Use LEVELS everywhere: menus, filters, selects, lists and sorting.
 */
export const LEVEL_ORDER = ['masters', 'postgraduate', 'degree', 'diploma', 'certificate'] as const
export type LevelSlug = (typeof LEVEL_ORDER)[number]

export const LEVELS: ReadonlyArray<{ slug: LevelSlug; label: string; blurb: string }> = [
  { slug: 'masters', label: 'Masters', blurb: 'Advanced study and research' },
  {
    slug: 'postgraduate',
    label: 'Postgraduate diploma',
    blurb: 'Professional study after a degree',
  },
  { slug: 'degree', label: 'Bachelor’s degree', blurb: 'Full undergraduate programmes' },
  { slug: 'diploma', label: 'Diploma', blurb: 'Career-ready study' },
  { slug: 'certificate', label: 'Certificate', blurb: 'Short, practical starting points' },
]

export const levelRank = (slug: LevelSlug): number => LEVEL_ORDER.indexOf(slug)

/** Sort by official level order, then by name. */
export function compareProgrammes(
  a: { level: LevelSlug; name: string },
  b: { level: LevelSlug; name: string },
): number {
  return levelRank(a.level) - levelRank(b.level) || a.name.localeCompare(b.name)
}
