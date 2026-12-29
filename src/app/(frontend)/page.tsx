import type { Metadata } from 'next'
import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { CampusTeaser } from '@/components/campus/CampusTeaser'
import { CountUp } from '@/components/ui/CountUp'
import { JsonLd } from '@/components/ui/JsonLd'
import { getCampuses, getFaculties, getProgrammeIndex, getSite } from '@/lib/content'
import { IS_LIVE } from '@/lib/features'
import { LEVELS, type LevelSlug } from '@/lib/levels'
import { media } from '@/lib/media'
import { universityLd } from '@/lib/seo'
import { whatsappHref } from '@/lib/site'
import styles from './home.module.css'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const HERO_SLIDES = [
  'graduation-graduates-under-tents-6913',
  'graduation-cultural-dancers-6872',
  'campus-pathway-gardens-6925',
  'graduation-celebration-red-carpet-6885b',
]
const WELCOME_A = 'events-classroom-session-8760'
const WELCOME_B = 'events-classroom-presentation-8762'
const CAMPUS_PHOTOS = ['campus-building-entrance-6927', 'campus-pathway-gardens-6925', 'campus-pathway-6924']

const QUICK = [
  { href: '/programmes', title: 'Programmes', text: 'Every course by level and faculty' },
  { href: '/admissions', title: 'Entry requirements', text: 'What you need before you apply' },
  { href: '/fees', title: 'Fees and intakes', text: 'Fees, dates and how to pay' },
]

const STEPS = [
  { title: 'Choose a programme', text: 'Browse by faculty and level, or use the finder.' },
  { title: 'Check requirements', text: 'Confirm the entry requirements for your programme.' },
  { title: 'Prepare documents', text: 'Gather certificates, results and identification.' },
  { title: 'Apply', text: 'Submit the university’s official application link.' },
]

/** DUMMY figures for presentation only (preview builds): replace with verified numbers before launch. */
const STATS = [
  { value: 48, suffix: '+', label: 'Academic programmes' },
  { value: 4, suffix: '', label: 'Faculties and schools' },
  { value: 3200, suffix: '+', label: 'Students enrolled' },
  { value: 15, suffix: '', label: 'Years of service' },
]

const TAG: Record<LevelSlug, string> = {
  masters: 'tagPurple',
  postgraduate: 'tagPurple',
  degree: 'tagGreen',
  diploma: 'tagOrange',
  certificate: 'tagOrange',
}

export default async function HomePage() {
  const [site, faculties, campuses, index] = await Promise.all([getSite(), getFaculties(), getCampuses(), getProgrammeIndex()])
  const facName = new Map(faculties.map((f) => [f.slug, f.name]))
  // One programme per level in the official order first, then fill up to six.
  const firsts = LEVELS.map((l) => index.find((p) => p.level === l.slug)).filter((p): p is NonNullable<typeof p> => Boolean(p))
  const shown = [...firsts, ...index.filter((p) => !firsts.includes(p))].slice(0, 6)
  const levelLabel = (s: LevelSlug) => LEVELS.find((l) => l.slug === s)?.label ?? s
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`

  return (
    <>
      <JsonLd data={universityLd(site, '/brand/crest.webp')} />

      {/* Hero + finder */}
      <section className={styles.hero}>
        <div className={`w ${styles.heroGrid}`}>
          <div className="stack" style={{ gap: 22 }}>
            <div className="eyebrow">{site.name} · Lira</div>
            <h1 className={styles.title}>
              Rooted in Lango.
              <br />
              Ready for the world.
            </h1>
            <p className={`${styles.lead} muted`}>
              A faith-founded university where you grow in knowledge, character and service. Find your programme and apply in a few minutes.
            </p>
            {/* Plain GET form: works without JavaScript and adds none to the page. */}
            <form action="/programmes" method="get" role="search" className={styles.finder}>
              <fieldset className={styles.pills}>
                <legend className="sr-only">Level</legend>
                <label>
                  <input type="radio" name="level" value="" defaultChecked />
                  <span>All levels</span>
                </label>
                {LEVELS.map((l) => (
                  <label key={l.slug}>
                    <input type="radio" name="level" value={l.slug} />
                    <span>{l.label}</span>
                  </label>
                ))}
              </fieldset>
              <div className={styles.searchRow}>
                <input name="q" type="search" aria-label="Search programmes" placeholder="Try “education”, “business”, “theology”" />
                <button className="btn btn-primary" type="submit">
                  Search <span className="arr" aria-hidden="true">→</span>
                </button>
              </div>
              <p className={styles.showing}>
                Showing {index.length} {IS_LIVE ? '' : 'sample '}programmes · <Link href="/programmes">Browse all programmes</Link>
              </p>
            </form>
          </div>
          <div className={styles.art}>
            <div className={styles.artGreen} aria-hidden="true" />
            <div className={styles.artPhoto}>
              {/* CSS-only crossfade: no JS. Only the first slide is eager (LCP); the rest lazy-load. */}
              <div className={styles.slides}>
                {HERO_SLIDES.map((id, i) => (
                  <div key={id} className={styles.slide} aria-hidden={i === 0 ? undefined : true}>
                    <Picture manifest={media} image={id} slot="hero" priority={i === 0} />
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.badge}>
              <b>Admissions open</b>
              <span>Next intake: date to be confirmed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className={styles.quickWrap} aria-label="Quick links">
        <div className="w">
        <ul className={styles.quick}>
          {QUICK.map((q) => (
            <li key={q.href}>
              <Link href={q.href}>
                <b>{q.title}</b>
                <span className="muted">{q.text}</span>
                <span className={`arr ${styles.arrow}`} aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
          <li>
            <a href={whatsappHref(site)} target="_blank" rel="noopener noreferrer">
              <b>Chat on WhatsApp</b>
              <span className="muted">Ask admissions a question now</span>
              <span className={`arr ${styles.arrow}`} aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
        </div>
      </section>

      {/* Welcome */}
      <section className="w sec">
        <div className={styles.welcome}>
          <div className={styles.photos}>
            <div className={styles.photoBig}>
              <Picture manifest={media} image={WELCOME_A} slot="split" />
            </div>
            <div className={styles.photoSmall}>
              <Picture manifest={media} image={WELCOME_B} slot="card" />
            </div>
          </div>
          <div className="stack" style={{ gap: 18 }}>
            <div className="eyebrow">Welcome to ASUL</div>
            <h2>A university rooted in faith and committed to knowledge.</h2>
            <p className="muted">
              {site.name} brings together students, lecturers and the wider community in the pursuit of learning that serves people and honours God.
              {IS_LIVE ? '' : ' [Approved welcome text to be supplied.]'}
            </p>
            <div className="row">
              <Link className="btn btn-purple" href="/about">Our story <span className="arr" aria-hidden="true">→</span></Link>
              <Link className="btn btn-outline" href="/about">Mission, vision and values</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats: placeholders, preview only */}
      {!IS_LIVE && (
        <section className={styles.stats}>
          <div className="w">
            <h2>Learning that reaches the community.</h2>
            <ul className={styles.statGrid}>
              {STATS.map((s) => (
                <li key={s.label}>
                  <b><CountUp value={s.value} suffix={s.suffix} /></b>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
            <p className={styles.note}>Sample figures for presentation only. They are replaced with verified numbers before launch.</p>
          </div>
        </section>
      )}

      {/* Programmes by level */}
      <section className="w sec">
        <div className={styles.head}>
          <div className="stack" style={{ gap: 10 }}>
            <div className="eyebrow">Programmes</div>
            <h2>Study at every level.</h2>
          </div>
          <Link className="btn btn-outline" href="/programmes">All programmes <span className="arr" aria-hidden="true">→</span></Link>
        </div>
        <ul className={styles.progs}>
          {shown.map((p) => (
            <li key={p.slug}>
              <Link href={`/programmes/${p.slug}`} className="lift">
                <span className={styles.progText}>
                  <b>{p.name}</b>
                  <span className="muted">Faculty of {facName.get(p.faculty) ?? p.faculty} · {p.duration}</span>
                </span>
                <span className={`${styles.tag} ${styles[TAG[p.level]]}`}>{levelLabel(p.level)}</span>
                <span className={`arr ${styles.arrow}`} aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Campuses */}
      <section className="w sec" style={{ paddingTop: 0 }}>
        <div className={styles.head}>
          <div className="stack" style={{ gap: 10 }}>
            <div className="eyebrow">Our campuses</div>
            <h2>Three campuses, one university.</h2>
          </div>
          <p className={`${styles.headNote} muted`}>Study close to home. Every campus follows the same ASUL standards, and you can filter programmes by campus.</p>
        </div>
        <ul className={styles.campuses}>
          {campuses.map((c, i) => {
            const count = index.filter((p) => p.campuses.includes(c.slug)).length
            const photo = CAMPUS_PHOTOS[i % CAMPUS_PHOTOS.length]
            return (
              <li key={c.slug} className="card">
                <Picture manifest={media} image={photo} slot="card" />
                <div className={styles.cardBody}>
                  {c.isMain && <span className={styles.mainTag}>Main campus</span>}
                  <h3>{c.name}</h3>
                  <p className={c.confirmed ? 'muted' : 'muted unverified'}>
                    {c.place || 'Name and town to be confirmed by ASUL'}
                  </p>
                  <p className="muted">
                    {count > 0 ? `${count} ${IS_LIVE ? '' : 'sample '}programmes offered` : 'Programmes to be confirmed'}
                  </p>
                  <div className={styles.links}>
                    <Link href={`/programmes?campus=${c.slug}`}>Programmes here <span className="arr" aria-hidden="true">→</span></Link>
                    {c.isMain && <a href={maps} target="_blank" rel="noopener noreferrer">Directions <span className="arr" aria-hidden="true">→</span></a>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <CampusTeaser />

      {/* Faculties */}
      <section className="w sec" style={{ paddingTop: 0 }}>
        <div className={styles.head}>
          <div className="stack" style={{ gap: 10 }}>
            <div className="eyebrow">Faculties</div>
            <h2>Find your faculty, find your future.</h2>
          </div>
        </div>
        <ul className={styles.faculties}>
          {faculties.map((f) => (
            <li key={f.slug}>
              <Link href={`/faculties/${f.slug}`} className="card lift">
                {f.image && media.assets[f.image] && <Picture manifest={media} image={f.image} slot="card" />}
                <div className={styles.cardBody}>
                  <h3>{f.name}</h3>
                  <p className="muted">{f.summary}</p>
                  <b className={styles.more}>View faculty <span className="arr" aria-hidden="true">→</span></b>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {!IS_LIVE && <p className={styles.note2}>Faculty names are samples until ASUL confirms its structure.</p>}
      </section>

      {/* Admissions band */}
      <section className={styles.admissions}>
        <div className="w">
          <div className={styles.head}>
            <div className="stack" style={{ gap: 10 }}>
              <div className={`${styles.eyebrowDark}`}>Admissions</div>
              <h2>Your path to ASUL in four steps.</h2>
            </div>
            <Link className="btn btn-purple" href={site.applyUrl.value}>Start your application <span className="arr" aria-hidden="true">→</span></Link>
          </div>
          <ol className={styles.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <span className={styles.stepNum}>{i + 1}</span>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vice Chancellor: placeholder, preview only */}
      {!IS_LIVE && (
        <section className="w sec">
          <figure className={styles.quote}>
            <div className="eyebrow">From the Vice Chancellor</div>
            <blockquote>“[Welcome message to prospective students: approved text to be supplied by the Vice Chancellor’s office.]”</blockquote>
            <figcaption className="muted">[Name], Vice Chancellor</figcaption>
          </figure>
        </section>
      )}

      {/* Final CTA */}
      <section className="w sec" style={{ textAlign: 'center' }}>
        <div className={styles.final}>
          <span className={styles.rule} aria-hidden="true" />
          <h2>Your future starts in Lira.</h2>
          <p className="muted">Talk to admissions today, or start your application online.</p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <Link className="btn btn-purple" href={site.applyUrl.value}>Apply now <span className="arr" aria-hidden="true">→</span></Link>
            <a className="btn btn-primary" href={whatsappHref(site)} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  )
}
