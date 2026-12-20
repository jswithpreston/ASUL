import type { Metadata } from 'next'
import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { PageHero } from '@/components/ui/PageHero'
import { getFaculties } from '@/lib/content'
import { media } from '@/lib/media'
import styles from './faculties.module.css'

export const metadata: Metadata = {
  title: 'Faculties',
  description: 'The faculties of All Saints University Lango: Education, Business and Management, Science and Technology, Theology and Humanities.',
  alternates: { canonical: '/faculties' },
}

export default async function FacultiesPage() {
  const faculties = await getFaculties()
  return (
    <>
      <PageHero crumbs={[{ href: '/', label: 'Home' }, { label: 'Faculties' }]} eyebrow="Study at ASUL" title="Faculties" lead="Four faculties, each with its own departments, programmes and dean." />
      <div className="w sec">
        <ul className={styles.grid}>
          {faculties.map((f) => (
            <li key={f.slug}>
              <Link href={`/faculties/${f.slug}`} className="card lift">
                {f.image && media.assets[f.image] && <Picture manifest={media} image={f.image} slot="card" />}
                <div className={styles.body}>
                  <h2>{f.name}</h2>
                  <p className="muted">{f.summary}</p>
                  <b className={styles.more}>View faculty <span className="arr" aria-hidden="true">→</span></b>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
