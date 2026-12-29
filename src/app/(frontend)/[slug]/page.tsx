import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Blocks, downloadHref, fileSize } from '@/components/blocks/Blocks'
import { CampusStory } from '@/components/campus/CampusStory'
import { PageHero } from '@/components/ui/PageHero'
import { getDownloads, getPage, getPageSlugs } from '@/lib/content'
import { describe } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

/** Pages with their own route (they add forms or custom sections). */
const DEDICATED = new Set(['admissions', 'contact', 'gallery'])

export async function generateStaticParams() {
  return (await getPageSlugs()).filter((s) => !DEDICATED.has(s)).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug)
  if (!page) return {}
  return { title: page.title, description: describe(page.metaDescription ?? page.intro, 'All Saints University Lango, Lira, Uganda.'), alternates: { canonical: `/${page.slug}` } }
}

export default async function FlexiblePage({ params }: Props) {
  const { slug } = await params
  if (DEDICATED.has(slug)) notFound()
  const page = await getPage(slug)
  if (!page) notFound()
  const downloads = page.template === 'downloads' ? await getDownloads() : []
  return (
    <>
      <PageHero crumbs={[{ href: '/', label: 'Home' }, { label: page.title }]} title={page.title} lead={page.intro} image={page.heroImage} />
      {slug === 'about' && <CampusStory />}
      <div className="w sec">
        <Blocks blocks={page.layout} />
        {page.template === 'downloads' && (
          <section style={{ marginTop: 40 }}>
            <h2 style={{ marginBottom: 18 }}>Forms and documents</h2>
            {downloads.length ? (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
                {downloads.map((d) => (
                  <li key={d.id} className="card">
                    <a href={downloadHref(d)} download style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', padding: '16px 20px', color: 'inherit', textDecoration: 'none' }}>
                      <span><b>{d.title}</b> <span className="muted">{d.category}</span></span>
                      <span className="muted">{(d.mimeType ?? '').split('/').pop()?.toUpperCase()} · {fileSize(d.filesize)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : <p className="muted">Documents will be added here once ASUL supplies them.</p>}
          </section>
        )}
      </div>
    </>
  )
}
