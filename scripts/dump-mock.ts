/**
 * Writes src/mock/data.json from the seeded dev database, for UI-only previews (USE_MOCK_DATA=true).
 * Run: pnpm mock:dump (needs the dev DB seeded with `pnpm seed`). The snapshot is SAMPLE content only.
 */
import { writeFileSync } from 'node:fs'
import { getCampuses, getDownloads, getFaculties, getFacultyPage, getGallery, getPage, getPageSlugs, getProgramme, getProgrammeIndex, getSite } from '../src/lib/content'

const [site, faculties, campuses, index, slugs, gallery, downloads] = await Promise.all([
  getSite(), getFaculties(), getCampuses(), getProgrammeIndex(), getPageSlugs(), getGallery(), getDownloads(),
])
const pick = async <T,>(keys: string[], fn: (k: string) => Promise<T>) => Object.fromEntries(await Promise.all(keys.map(async (k) => [k, await fn(k)])))

const data = {
  site,
  faculties,
  campuses,
  'programme-index': index,
  'page-slugs': slugs,
  page: await pick(slugs, getPage),
  programme: await pick(index.map((p) => p.slug), getProgramme),
  'faculty-page': await pick(faculties.map((f) => f.slug), getFacultyPage),
  gallery,
  downloads,
}
writeFileSync('src/mock/data.json', JSON.stringify(data, null, 1) + '\n')
console.log(`mock snapshot: ${index.length} programmes, ${faculties.length} faculties, ${slugs.length} pages, ${gallery.length} gallery`)
process.exit(0)
