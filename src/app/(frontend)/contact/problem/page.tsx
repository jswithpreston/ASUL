import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = { title: 'Message not sent', robots: { index: false } }

export default function Problem() {
  return (
    <PageHero
      plain
      eyebrow="Message not sent"
      title="Please check your message and try again"
      lead="Every field except phone is required, and the email address must be valid. If you sent several messages in a short time, wait a while or chat with us on WhatsApp."
      actions={<Link className="btn btn-primary" href="/contact">Back to the form</Link>}
    />
  )
}
