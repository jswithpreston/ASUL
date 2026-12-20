import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { LEVELS } from '@/lib/levels'
import { media } from '@/lib/media'
import { getCampuses, getFaculties, getSite } from '@/lib/content'
import { Logo } from './Logo'
import { NavMenu } from './NavMenu'
import styles from './Header.module.css'

const q = (key: string, value: string) => `/programmes?${key}=${encodeURIComponent(value)}`

export async function Header() {
  const [site, faculties, campuses] = await Promise.all([getSite(), getFaculties(), getCampuses()])
  const aboutPanel = (
    <div className={styles.col}>
      <Link href="/about">About ASUL</Link>
      <Link href="/about">Mission, vision and values</Link>
      <Link href="/governance">Leadership and governance</Link>
      <Link href="/student-services">Student services</Link>
      <Link href="/gallery">Gallery</Link>
      <Link href="/downloads">Downloads</Link>
    </div>
  )

  const programmesPanel = (
    <>
      <div className={styles.col}>
        <h4>By level</h4>
        {LEVELS.map((l) => (
          <Link key={l.slug} href={q('level', l.slug)}>
            {l.label}
          </Link>
        ))}
      </div>
      <div className={styles.col}>
        <h4>By faculty</h4>
        {faculties.map((f) => (
          <Link key={f.slug} href={q('faculty', f.slug)}>
            {f.name}
          </Link>
        ))}
      </div>
      <div className={styles.col}>
        <h4>By campus</h4>
        {campuses.map((c) => (
          <Link key={c.slug} href={q('campus', c.slug)}>
            {c.name} {c.place && <small>{c.place}</small>}
          </Link>
        ))}
      </div>
      <div className={styles.cta}>
        <b>Not sure what to study?</b>
        <p>Chat to admissions on WhatsApp and we will help you choose.</p>
        <Link className="btn btn-apply" href={site.applyUrl.value}>
          Apply now <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className={styles.all}>
        <Link href="/programmes">View all programmes →</Link>
      </div>
    </>
  )

  const facultiesPanel = (
    <>
      {faculties.map((f) => (
        <Link key={f.slug} href={`/faculties/${f.slug}`} className={styles.fc}>
          <span className={styles.fcImg}>
            <Picture manifest={media} image={f.image} slot="galleryThumb" alt="" />
          </span>
          <span>
            <b>Faculty of {f.name}</b>
            <span>{f.summary}</span>
          </span>
        </Link>
      ))}
      <div className={styles.cta} style={{ gridColumn: 3, gridRow: '1 / 3' }}>
        <b>Four faculties, three campuses</b>
        <p>Every faculty lists its departments, programmes and dean.</p>
        <Link className="btn btn-apply" href="/faculties">
          Explore faculties <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  )

  return (
    <header className={styles.header}>
      <div className={`w ${styles.inner}`}>
        <Link className={styles.brand} href="/">
          <Logo size={54} />
          <span>
            <span className={styles.brandName}>All Saints University</span>
            <span className={styles.brandSub}>LANGO</span>
            <span className="sr-only"> home</span>
          </span>
        </Link>
        <NavMenu
          aboutPanel={aboutPanel}
          programmesPanel={programmesPanel}
          facultiesPanel={facultiesPanel}
          applyHref={site.applyUrl.value}
        />
      </div>
    </header>
  )
}
