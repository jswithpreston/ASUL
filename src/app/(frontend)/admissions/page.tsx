import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Blocks, downloadHref, fileSize } from '@/components/blocks/Blocks'
import { PageHero } from '@/components/ui/PageHero'
import { getDownloads, getPage, getSite } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Admissions',
  description: 'How to apply to All Saints University Lango: four steps, entry routes, documents, dates and fees.',
  alternates: { canonical: '/admissions' },
}

export default async function AdmissionsPage() {
  const [page, site, downloads] = await Promise.all([getPage('admissions'), getSite(), getDownloads()])
  if (!page) notFound()
  // The application form is whichever Admissions/Forms download comes first (ASUL uploads it in the CMS).
  const form = downloads.find((d) => d.filename && (d.category === 'Admissions' || d.category === 'Forms'))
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
            {form && (
              <a className="btn btn-outline" href={downloadHref(form)} download>
                Download application form <span className="muted">({(form.mimeType ?? '').split('/').pop()?.toUpperCase()}{form.filesize ? `, ${fileSize(form.filesize)}` : ''})</span>
              </a>
            )}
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
