/**
 * Production guard. Run before a build: `pnpm guard`.
 * ASUL_ENV=production (the LIVE site): fails on unverified facts, placeholder images,
 * sample data and any placeholder/missing-alt image in the manifest.
 * Anything else: prints the counts and exits 0 (visible markers show in the UI instead).
 */
import config from '@payload-config'
import { checkManifest } from 'image-engine'
import { getPayload } from 'payload'
import manifest from '../src/media.json'
import { MOCK } from '../src/lib/mock-mode'
import { scanDoc, type Issue } from '../src/lib/guard'

if (process.env.USE_MOCK_DATA === 'true' && process.env.ASUL_ENV === 'production') {
  console.error('guard: USE_MOCK_DATA=true is not allowed with ASUL_ENV=production (sample snapshot would go live).')
  process.exit(1)
}
if (MOCK) {
  console.log('guard: mock mode (UI-only preview, no database), nothing to scan.')
  process.exit(0)
}
const live = process.env.ASUL_ENV === 'production'
const payload = await getPayload({ config })
const issues: Issue[] = []

const drafts = ['programmes', 'faculties', 'campuses', 'pages'] as const
const plain = ['departments', 'gallery', 'downloads'] as const

for (const c of drafts) {
  const { docs } = await payload.find({ collection: c, where: { _status: { equals: 'published' } }, limit: 500, depth: 0, pagination: false })
  for (const d of docs) issues.push(...scanDoc(c, d as never, manifest as never))
}
for (const c of plain) {
  const { docs } = await payload.find({ collection: c, limit: 500, depth: 0, pagination: false })
  for (const d of docs) issues.push(...scanDoc(c, d as never, manifest as never))
}
const settings = await payload.findGlobal({ slug: 'siteSettings', depth: 0 })
issues.push(...scanDoc('siteSettings', { ...settings, title: 'Site settings' } as never, manifest as never))

const manifestIssues = checkManifest(manifest as never)
const count = (k: string) => issues.filter((i) => i.kind === k).length
console.log(`Guard (${live ? 'LIVE' : 'preview'}): ${count('unverified')} unverified, ${count('placeholder-image')} placeholder images, ${count('sample')} sample records, ${count('unknown-image')} broken image refs; manifest: ${manifestIssues.length} placeholder/missing-alt`)

if (live && (issues.length || manifestIssues.length)) {
  for (const i of issues.slice(0, 40)) console.error(` - [${i.kind}] ${i.collection}/${i.doc} ${i.path}: ${i.detail}`)
  if (issues.length > 40) console.error(` …and ${issues.length - 40} more (run pnpm content-report)`)
  console.error('LIVE build blocked: resolve the items above or build with ASUL_ENV=preview.')
  process.exit(1)
}
process.exit(0)
