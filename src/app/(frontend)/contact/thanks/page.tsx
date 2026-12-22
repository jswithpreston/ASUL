import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = { title: 'Thank you', robots: { index: false } }

export default function Thanks() {
  return (
    <PageHero
      plain
      eyebrow="Message sent"
      title="Thank you, we have your enquiry"
      lead="Admissions will reply by email or phone. If it is urgent, chat with us on WhatsApp."
      actions={<Link className="btn btn-primary" href="/programmes">Browse programmes</Link>}
    />
  )
}
