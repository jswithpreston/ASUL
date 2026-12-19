/**
 * Preview photos for the UI-only Vercel preview (USE_MOCK_DATA=true).
 *   node scripts/preview-media.mjs pack    copy every variant of the photos the site references from
 *                                          public/media into preview-media/ (commit the result)
 *   node scripts/preview-media.mjs unpack  (runs in `pnpm build`) copy preview-media/ into public/media
 *                                          when USE_MOCK_DATA=true; does nothing otherwise
 * Only PLACEHOLDER web variants are committed, never originals. Real launch uses the full approved set.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const [mode] = process.argv.slice(2)
const SRC = 'public/media'
const PREVIEW = 'preview-media'

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]))
const copyAll = (from, to, only) => {
  mkdirSync(to, { recursive: true })
  let n = 0
  let bytes = 0
  for (const f of readdirSync(from)) {
    if (only && !only(f)) continue
    const dest = join(to, f)
    if (existsSync(dest)) continue
    copyFileSync(join(from, f), dest)
    n++
    bytes += statSync(dest).size
  }
  return { n, mb: (bytes / 1e6).toFixed(1) }
}

if (mode === 'pack') {
  const manifest = JSON.parse(readFileSync('src/media.json', 'utf8'))
  const haystack = [readFileSync('src/mock/data.json', 'utf8'), ...walk('src').filter((f) => /\.(tsx?|css)$/.test(f)).map((f) => readFileSync(f, 'utf8'))].join('\n')
  const used = Object.keys(manifest.assets).filter((id) => haystack.includes(`"${id}"`) || haystack.includes(`'${id}'`))
  console.log(`preview photos: ${used.length}`)
  const r = copyAll(SRC, PREVIEW, (f) => used.some((id) => f.startsWith(`${id}-`)))
  console.log(`packed ${r.n} files (${r.mb} MB) into ${PREVIEW}/`)
} else if (mode === 'unpack') {
  // Same rule as src/lib/mock-mode.ts
  const mock = process.env.USE_MOCK_DATA === 'true' || (process.env.VERCEL && !process.env.DATABASE_URL && process.env.ASUL_ENV !== 'production')
  if (!mock) process.exit(0)
  if (!existsSync(PREVIEW)) {
    console.log('preview-media: nothing to unpack')
    process.exit(0)
  }
  const r = copyAll(PREVIEW, SRC)
  console.log(`preview-media: unpacked ${r.n} files (${r.mb} MB) into ${SRC}/`)
} else {
  console.error('usage: node scripts/preview-media.mjs pack|unpack')
  process.exit(1)
}
