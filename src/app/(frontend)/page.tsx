import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { JsonLd } from '@/components/ui/JsonLd'
import { getCampuses, getFaculties, getSite } from '@/lib/content'
import { LEVELS } from '@/lib/levels'
import { media } from '@/lib/media'
import { universityLd } from '@/lib/seo'
import styles from './home.module.css'

const QUICK = [
  { href: '/programmes', title: 'Programmes', text: 'Find the right course' },
  { href: '/admissions', title: 'Admissions', text: 'How to apply' },
  { href: '/fees', title: 'Fees', text: 'Costs and payment' },
  { href: '/student-services', title: 'Student services', text: 'Support on campus' },
  { href: '/contact', title: 'Contact', text: 'Talk to admissions' },
]

const WHY = [
  { title: 'Faith-founded', text: 'Study in a community that values character and service.' },
  { title: 'Rooted in Lango', text: 'A campus in Lira City, close to home and to opportunity.' },
  { title: 'Practical programmes', text: 'From certificates to masters, built around real careers.' },
]

export default async function HomePage() {
  const [site, faculties, campuses] = await Promise.all([getSite(), getFaculties(), getCampuses()])
  return (
    <>
      <JsonLd data={universityLd(site, '/brand/crest.webp')} />
      <section className={styles.hero}>
        <div className={`w ${styles.grid}`}>
          <div className="stack" style={{ gap: 22 }}>
            <div className="eyebrow">{site.name} · Lira</div>
            <h1>
              Rooted in Lango.
              <br />
              Ready for the world.
            </h1>
            <p className={`${styles.lead} muted`}>
              A faith-founded university where you grow in knowledge, character and service. Find your programme and apply in a few minutes.
            </p>
            {/* Plain GET form: works without JavaScript and adds none to the page. */}
            <form action="/programmes" method="get" className={styles.finder}>
              <div>
                <label htmlFor="h-level">Level</label>
                <select id="h-level" name="level" defaultValue="">
                  <option value="">Any level</option>
                  {LEVELS.map((l) => <option key={l.slug} value={l.slug}>{l.label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="h-faculty">Faculty</label>
                <select id="h-faculty" name="faculty" defaultValue="">
                  <option value="">Any faculty</option>
                  {faculties.map((f) => <option key={f.slug} value={f.slug}>{f.name}</option>)}
                </select>
              </div>
              <button className="btn btn-primary" type="submit">Find programmes <span aria-hidden="true">→</span></button>
            </form>
            <p><Link href="/admissions">How to apply →</Link></p>
          </div>
          <div className={styles.art}>
            <Picture manifest={media} image="graduation-graduates-under-tents-6913" slot="hero" priority />
          </div>
        </div>
      </section>

      <section className="w" aria-label="Quick links">
        <ul className={styles.quick}>
          {QUICK.map((q) => (
            <li key={q.href}>
              <Link href={q.href} className="card lift">
                <b>{q.title}</b>
                <span className="muted">{q.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="w sec">
        <h2 className={styles.h}>Why ASUL</h2>
        <ul className={styles.why}>
          {WHY.map((w) => (
            <li key={w.title}>
              <h3>{w.title}</h3>
              <p className="muted">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="w sec" style={{ paddingTop: 0 }}>
        <h2 className={styles.h}>Study at your level</h2>
        <ul className={styles.levels}>
          {LEVELS.map((l) => (
            <li key={l.slug}>
              <Link href={`/programmes?level=${l.slug}`} className="card lift">
                <b>{l.label}</b>
                <span className="muted">{l.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.band}>
        <div className="w">
          <h2 className={styles.h}>Our faculties</h2>
          <ul className={styles.faculties}>
            {faculties.map((f) => (
              <li key={f.slug}>
                <Link href={`/faculties/${f.slug}`} className="card lift">
                  {f.image && media.assets[f.image] && <Picture manifest={media} image={f.image} slot="card" />}
                  <div className={styles.cardBody}>
                    <h3>{f.name}</h3>
                    <p className="muted">{f.summary}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="w sec">
        <h2 className={styles.h}>Campuses</h2>
        <ul className={styles.levels}>
          {campuses.map((c) => (
            <li key={c.slug} className="card" style={{ padding: 20 }}>
              <b>{c.name}</b>
              <br />
              <span className="muted">{c.place}{c.isMain ? ' · Main campus' : ''}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="w sec" style={{ paddingTop: 0 }}>
        <div className={styles.cta}>
          <div className="stack" style={{ gap: 6 }}>
            <h2>Ready to apply?</h2>
            <p className="muted">Choose a programme, then apply online. Admissions is on WhatsApp if you need help.</p>
          </div>
          <Link className="btn btn-apply" href={site.applyUrl.value}>Apply now <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  )
}
