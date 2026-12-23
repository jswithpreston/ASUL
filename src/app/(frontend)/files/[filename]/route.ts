import config from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse, type NextRequest } from 'next/server'
import { MOCK } from '@/lib/mock-mode'

export const dynamic = 'force-dynamic'

/** Crawlers and link-preview fetchers must not inflate the count. */
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|monitor|uptime/i

/**
 * GET /files/<name>: counts the download, then redirects to the real file.
 * Only a counter and a timestamp are stored (no IP address, no cookie, no visitor data).
 * A counting failure never blocks the download.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params
  const name = decodeURIComponent(filename)
  if (name.includes('/') || name.includes('..')) return new NextResponse('Not found', { status: 404 })

  // Preview mode has no database or /api: serve the committed sample file and count nothing.
  if (MOCK) return NextResponse.redirect(new URL(`/samples/${encodeURIComponent(name)}`, req.url), 302)

  const countable = req.method === 'GET' && !BOT.test(req.headers.get('user-agent') ?? '')
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({ collection: 'downloads', where: { filename: { equals: name } }, limit: 1, depth: 0 })
    const doc = docs[0]
    if (!doc) return new NextResponse('Not found', { status: 404 })
    if (countable) {
      await payload.update({
        collection: 'downloads',
        id: doc.id,
        data: { downloadCount: (doc.downloadCount ?? 0) + 1, lastDownloadedAt: new Date().toISOString() },
        context: { skipRevalidate: true },
      })
    }
  } catch (err) {
    // A counting failure must never block the download.
    console.error('download count failed', err)
  }
  return NextResponse.redirect(new URL(`/api/downloads/file/${encodeURIComponent(name)}`, req.url), 302)
}
