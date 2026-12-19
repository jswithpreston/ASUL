/** Content report for the content approver (Jasper Otim): `pnpm content-report` writes content-report.md */
import { writeFileSync } from 'node:fs'
import config from '@payload-config'
import { getPayload } from 'payload'
import manifest from '../src/media.json'
import { renderReport, scanDoc, imageRefs, type Issue } from '../src/lib/guard'

const payload = await getPayload({ config })
const issues: Issue[] = []
const stats: Record<string, number> = {}
const used = new Set<string>()

for (const c of ['programmes', 'faculties', 'campuses', 'pages', 'departments', 'gallery', 'downloads'] as const) {
  const { docs } = await payload.find({ collection: c, limit: 500, depth: 0, pagination: false, ...(c === 'departments' || c === 'gallery' || c === 'downloads' ? {} : { where: { _status: { equals: 'published' } } }) })
  stats[`${c} (published)`] = docs.length
  for (const d of docs) {
    issues.push(...scanDoc(c, d as never, manifest as never))
    imageRefs(d).forEach((r) => used.add(r))
  }
}
const assets = Object.values((manifest as { assets: Record<string, { status?: string }> }).assets)
stats['photos in library'] = assets.length
stats['photos still placeholder'] = assets.filter((a) => a.status !== 'approved').length
stats['photos used on pages'] = used.size
writeFileSync('content-report.md', renderReport(issues, stats))
console.log(`content-report.md written: ${issues.length} items to resolve`)
process.exit(0)
