import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Blocks } from '@/components/blocks/Blocks'
import { PageHero } from '@/components/ui/PageHero'
import { getPage, getSite } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Admissions',
  description: 'How to apply to All Saints University Lango: four steps, entry routes, documents, dates and fees.',
  alternates: { canonical: '/admissions' },
}

export default async function AdmissionsPage() {
  const [page, site] = await Promise.all([getPage('admissions'), getSite()])
  if (!page) notFound()
  return (
    <>
      <PageHero
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Admissions' }]}
        eyebrow="Apply to ASUL"
        title={page.title}
        lead={page.intro}
        image={page.heroImage}
        actions={
          <>
            <Link className="btn btn-apply" href={site.applyUrl.value}>Apply now <span className="arr" aria-hidden="true">→</span></Link>
            <Link className="btn btn-outline" href="/programmes">Find your programme</Link>
          </>
        }
      />
      <div className="w sec">
        <Blocks blocks={page.layout} numbered />
      </div>
    </>
  )
}
