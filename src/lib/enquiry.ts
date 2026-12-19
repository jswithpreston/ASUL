import { createHash } from 'node:crypto'
import { z } from 'zod'

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(40).optional().default(''),
  email: z.string().trim().toLowerCase().email().max(200),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(4000),
})
export type Enquiry = z.infer<typeof enquirySchema>

/** Salted hash so we can rate-limit and spot abuse without storing raw IPs. */
export const hashIp = (ip: string) =>
  createHash('sha256').update(`${process.env.PAYLOAD_SECRET ?? ''}:${ip}`).digest('hex').slice(0, 32)

/** Per-IP limit: 5 enquiries per hour. In memory (one app instance); Cloudflare rules add a second layer. */
const hits = new Map<string, number[]>()
export function rateLimited(key: string, limit = 5, windowMs = 60 * 60 * 1000, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= limit) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k)
  return false
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

/**
 * Sends through a transactional provider (Resend). Never from the VPS directly.
 * Returns false (and sends nothing) unless RESEND_API_KEY, ENQUIRY_FROM and ENQUIRY_INBOX are all set,
 * so no email can reach a real ASUL address until Preston configures it.
 */
export async function sendEnquiryEmails(e: Enquiry): Promise<boolean> {
  const { RESEND_API_KEY: key, ENQUIRY_FROM: from, ENQUIRY_INBOX: inbox } = process.env
  if (!key || !from || !inbox) return false
  const send = (body: object) =>
    fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, ...body }),
    }).then((r) => r.ok)
  const summary = `<p><b>${esc(e.name)}</b> (${esc(e.email)}${e.phone ? `, ${esc(e.phone)}` : ''})</p><p>${esc(e.message).replace(/\n/g, '<br>')}</p>`
  const [toInbox, copy] = await Promise.all([
    send({ to: [inbox], reply_to: e.email, subject: `[Website] ${e.subject}`, html: summary }),
    send({ to: [e.email], subject: `We received your enquiry: ${e.subject}`, html: `<p>Thank you for contacting All Saints University Lango. Admissions will reply soon.</p><hr>${summary}` }),
  ])
  return toInbox && copy
}
