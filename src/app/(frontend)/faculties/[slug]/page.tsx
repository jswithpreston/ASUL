import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fact } from '@/components/ui/Fact'
import { PageHero } from '@/components/ui/PageHero'
import { getFaculties, getFacultyPage } from '@/lib/content'
import { LEVELS } from '@/lib/levels'
import { describe } from '@/lib/seo'
import styles from '../faculties.module.css'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getFaculties()).map((f) => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getFacultyPage((await params).slug)
  if (!data) return {}
  return { title: `Faculty of ${data.faculty.name}`, description: describe(data.faculty.summary, 'Programmes, entry requirements and how to apply at All Saints University Lango.'), alternates: { canonical: `/faculties/${data.faculty.slug}` } }
}

export default async function FacultyPage({ params }: Props) {
  const data = await getFacultyPage((await params).slug)
  if (!data) notFound()
  const { faculty, departments, programmes } = data
  return (
    <>
      <PageHero
        crumbs={[{ href: '/faculties', label: 'Faculties' }, { label: faculty.name }]}
        eyebrow="Faculty"
        title={`Faculty of ${faculty.name}`}
        lead={faculty.lead}
        image={faculty.image}
        actions={<Link className="btn btn-primary" href={`/programmes?faculty=${faculty.slug}`}>All {faculty.name} programmes <span className="arr" aria-hidden="true">→</span></Link>}
      />
      <div className={`w sec ${styles.two}`}>
        <div className="stack" style={{ gap: 40 }}>
          <section className="stack">
            <h2>Departments</h2>
            {departments.length ? (
              <ul className={styles.depts}>
                {departments.map((d) => <li key={d.id} className="card"><h3 style={{ fontSize: 19 }}>{d.name}</h3></li>)}
              </ul>
            ) : <p className="muted">Departments will be listed once confirmed by the faculty.</p>}
          </section>
          <section className="stack">
            <h2>Programmes</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
              {programmes.map((p) => (
                <li key={p.slug}>
                  <Link href={`/programmes/${p.slug}`} className="card lift" style={{ padding: '16px 20px' }}>
                    <b>{p.name}</b>
                    <br />
                    <span className="muted">{LEVELS.find((l) => l.slug === p.level)?.label} · {p.duration}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside className="card" style={{ padding: 22, display: 'grid', gap: 8 }}>
          <h3>Dean</h3>
          <p><Fact fact={faculty.dean} fallback="To be confirmed" /></p>
        </aside>
      </div>
    </>
  )
}
