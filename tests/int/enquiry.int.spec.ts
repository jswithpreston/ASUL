import { describe, expect, it } from 'vitest'
import { enquirySchema, hashIp, rateLimited } from '@/lib/enquiry'

describe('enquiry', () => {
  it('accepts a valid enquiry and normalises the email', () => {
    const r = enquirySchema.safeParse({ name: 'Ann', email: 'ANN@Example.com', subject: 'Fees', message: 'What are the fees?' })
    expect(r.success && r.data.email).toBe('ann@example.com')
  })
  it('rejects bad email and short message', () => {
    expect(enquirySchema.safeParse({ name: 'Ann', email: 'nope', subject: 'Fees', message: 'What are the fees?' }).success).toBe(false)
    expect(enquirySchema.safeParse({ name: 'Ann', email: 'a@b.co', subject: 'Fees', message: 'short' }).success).toBe(false)
  })
  it('rate limits per key and never stores the raw ip', () => {
    const key = hashIp('203.0.113.9')
    expect(key).not.toContain('203')
    const t = 1_000_000
    for (let i = 0; i < 5; i++) expect(rateLimited(key, 5, 1000, t + i)).toBe(false)
    expect(rateLimited(key, 5, 1000, t + 10)).toBe(true)
    expect(rateLimited(key, 5, 1000, t + 5000)).toBe(false)
  })
})
