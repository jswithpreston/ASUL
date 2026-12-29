import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { LEVELS, levelRank } from '@/lib/levels'
import { media } from '@/lib/media'
import { getCampuses, getFaculties, getProgrammeIndex, getSite } from '@/lib/content'
import { Logo } from './Logo'
import { NavMenu } from './NavMenu'
import styles from './Header.module.css'

/** Placeholder leaders for presentation: photo/name pairings are NOT verified. Replace from the CMS when ASUL supplies them. */
const LEADERS = [
  { role: 'Vice Chancellor', image: 'leadership-chancellor-6264' },
  { role: 'Deputy Vice Chancellor', image: 'leadership-bishop-alfred-olwa-6243' },
  { role: 'University Secretary', image: 'leadership-chairman-governing-council-6267' },
  { role: 'Chair of Council', image: 'leadership-chancellor-swearing-in-6237' },
]

const q = (key: string, value: string) => `/programmes?${key}=${encodeURIComponent(value)}`

export async function Header() {
  const [site, faculties, campuses, index] = await Promise.all([getSite(), getFaculties(), getCampuses(), getProgrammeIndex()])
  const count = (slug: string) => index.filter((p) => p.faculty === slug).length
  const popular = [...index].sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.name.localeCompare(b.name)).slice(0, 6)
  const levelName = (s: string) => LEVELS.find((l) => l.slug === s)?.label ?? s
  const aboutPanel = (
    <>
      <div className={styles.col}>
        <h4>The university</h4>
        <Link href="/about">About ASUL <small>Our story</small></Link>
        <Link href="/about">Mission and values <small>Why we exist</small></Link>
        <Link href="/governance">Leadership <small>Governance</small></Link>
      </div>
      <div className={styles.col}>
        <h4>Life at ASUL</h4>
        <Link href="/about#campus">Our campus <small>Life at Boroboro</small></Link>
        <Link href="/student-services">Student services <small>Support</small></Link>
        <Link href="/gallery">Gallery <small>Photos</small></Link>
        <Link href="/downloads">Downloads <small>Forms and guides</small></Link>
      </div>
      <div className={styles.cta} style={{ gridColumn: 3, gridRow: 1 }}>
        <b>Rooted in Lango. Ready for the world.</b>
        <p>A faith-founded university in Lira. Come and see it for yourself.</p>
        <Link className="btn btn-apply" href="/contact">
          Plan a visit <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className={styles.leaders}>
        <h4>Our leaders</h4>
        <ul>
          {LEADERS.map((l) => (
            <li key={l.role}>
              <Link href="/governance">
                <span className={styles.avatar}>
                  <Picture manifest={media} image={l.image} slot="galleryThumb" alt="" />
                </span>
                <span>
                  <b>{l.role}</b>
                  <small>Name to be confirmed</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.all}>
        <Link href="/governance">Meet the leadership <span className="arr" aria-hidden="true">→</span></Link>
        <Link href="/about">More about ASUL <span className="arr" aria-hidden="true">→</span></Link>
      </div>
    </>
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
          Apply now <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className={styles.all}>
        <Link href="/programmes">View all programmes <span className="arr" aria-hidden="true">→</span></Link>
      </div>
    </>
  )

  const facultiesPanel = (
    <>
      <div className={styles.fcGrid}>
        <h4>Our faculties</h4>
        {faculties.map((f) => (
          <Link key={f.slug} href={`/faculties/${f.slug}`} className={styles.fc}>
            <span className={styles.fcImg}>
              <Picture manifest={media} image={f.image} slot="galleryThumb" alt="" />
            </span>
            <span>
              <b>Faculty of {f.name}</b>
              <span>{f.summary}</span>
              <em>{count(f.slug)} programmes</em>
            </span>
          </Link>
        ))}
      </div>
      <div className={`${styles.col} ${styles.popular}`}>
        <h4>Popular programmes</h4>
        {popular.map((p) => (
          <Link key={p.slug} href={`/programmes/${p.slug}`}>
            {p.name} <small>{levelName(p.level)}</small>
          </Link>
        ))}
      </div>
      <div className={styles.cta}>
        <b>Four faculties, three campuses</b>
        <p>Every faculty lists its departments, programmes and dean.</p>
        <Link className="btn btn-apply" href="/faculties">
          Explore faculties <span className="arr" aria-hidden="true">→</span>
        </Link>
      </div>
      <div className={styles.all}>
        <Link href="/faculties">View all faculties <span className="arr" aria-hidden="true">→</span></Link>
        <Link href="/programmes">View all programmes <span className="arr" aria-hidden="true">→</span></Link>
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
