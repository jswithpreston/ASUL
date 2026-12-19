import config from '@payload-config'
import { NextResponse, type NextRequest } from 'next/server'
import { getPayload } from 'payload'
import { MOCK } from '@/lib/content'
import { enquirySchema, hashIp, rateLimited, sendEnquiryEmails } from '@/lib/enquiry'

export const dynamic = 'force-dynamic'

// Relative Location: behind Caddy/Cloudflare `req.url` carries the container's host, not the public one.
const to = (_req: NextRequest, path: string) => new NextResponse(null, { status: 303, headers: { Location: path } })

export async function POST(req: NextRequest) {
  const form = await req.formData()
  // Honeypot: real visitors never see or fill this field. Pretend success so bots learn nothing.
  if (String(form.get('website') ?? '').trim()) return to(req, '/contact/thanks')

  const ip = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const ipHash = hashIp(ip)
  if (rateLimited(ipHash)) return to(req, '/contact/problem?why=limit')

  const parsed = enquirySchema.safeParse(Object.fromEntries(form))
  if (!parsed.success) return to(req, '/contact/problem?why=invalid')

  // UI-only preview: no database, so nothing is saved or sent.
  if (MOCK) return to(req, '/contact/thanks')
  const payload = await getPayload({ config })
  const doc = await payload.create({ collection: 'enquiries', data: { ...parsed.data, ipHash } })
  try {
    if (await sendEnquiryEmails(parsed.data)) await payload.update({ collection: 'enquiries', id: doc.id, data: { emailSent: true } })
  } catch (err) {
    payload.logger.error({ err }, 'enquiry email failed (enquiry is saved)')
  }
  return to(req, '/contact/thanks')
}
