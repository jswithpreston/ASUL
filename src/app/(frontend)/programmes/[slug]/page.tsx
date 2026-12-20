import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Fact } from '@/components/ui/Fact'
import { PageHero } from '@/components/ui/PageHero'
import { JsonLd } from '@/components/ui/JsonLd'
import { Rich } from '@/components/ui/Rich'
import { downloadHref, fileSize } from '@/components/blocks/Blocks'
import { getProgramme, getProgrammeIndex, getSite } from '@/lib/content'
import { LEVELS } from '@/lib/levels'
import { courseLd } from '@/lib/seo'
import { whatsappHref } from '@/lib/site'
import styles from './programme.module.css'

type Props = { params: Promise<{ slug: string }> }

const MODES: Record<string, string> = { day: 'Day', evening: 'Evening', weekend: 'Weekend', distance: 'Distance' }
const ugx = (n: number) => `UGX ${n.toLocaleString('en-UG')}`

export async function generateStaticParams() {
  return (await getProgrammeIndex()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProgramme((await params).slug)
  if (!p) return {}
  const level = LEVELS.find((l) => l.slug === p.level)?.label
  return {
    title: p.name,
    description: `${p.name} (${level}) at All Saints University Lango: duration, entry requirements, fees and how to apply.`,
    alternates: { canonical: `/programmes/${p.slug}` },
  }
}

export default async function ProgrammePage({ params }: Props) {
  const { slug } = await params
  const [p, site, index] = await Promise.all([getProgramme(slug), getSite(), getProgrammeIndex()])
  if (!p) notFound()

  const level = LEVELS.find((l) => l.slug === p.level)?.label ?? p.level
  const applyHref = p.applyUrl || site.applyUrl.value
  const campuses = p.campuses?.map((c) => c.name).join(', ') || 'To be confirmed'
  const modes = p.studyModes?.map((m) => MODES[m] ?? m).join(', ') || 'To be confirmed'
  const feeItems = p.fees?.items ?? []
  const feesVerified = p.fees?.verified?.status === 'verified'
  const related = index.filter((x) => x.faculty === p.faculty.slug && x.slug !== p.slug).slice(0, 3)
  const brochure = p.brochure && typeof p.brochure === 'object' ? p.brochure : null

  return (
    <>
      <JsonLd data={courseLd(site, { name: p.name, slug: p.slug, level, description: `${p.name} (${level}) at ${site.name}, Faculty of ${p.faculty.name}.` })} />
      <PageHero
        crumbs={[{ href: '/programmes', label: 'Programmes' }, { label: p.name }]}
        eyebrow={`Faculty of ${p.faculty.name} · ${level}`}
        title={p.name}
        lead={p.faculty.lead}
        image={p.faculty.image}
        actions={
          <>
            <Link className="btn btn-apply" href={applyHref}>Apply now <span className="arr" aria-hidden="true">→</span></Link>
            {brochure && <a className="btn btn-outline" href={downloadHref(brochure)} download>Brochure ({fileSize(brochure.filesize)})</a>}
          </>
        }
      >
        <dl className={styles.facts}>
          <div><dt>Level</dt><dd>{level}</dd></div>
          <div><dt>Duration</dt><dd><Fact fact={p.duration} /></dd></div>
          <div><dt>Study mode</dt><dd>{modes}</dd></div>
          <div><dt>Campus</dt><dd>{campuses}</dd></div>
          <div><dt>Intake</dt><dd><Fact fact={p.intakes} /></dd></div>
          <div>
            <dt>Tuition</dt>
            <dd>{feeItems.length ? (feesVerified ? 'See fees below' : <span className="unverified" title="Not yet confirmed by ASUL">See fees below</span>) : <span className="unverified">To be confirmed</span>}</dd>
          </div>
        </dl>
      </PageHero>

      <div className={`w sec ${styles.two}`}>
        <article className="stack" style={{ gap: 40 }}>
          {p.overview && (
            <section>
              <h2>About this programme</h2>
              <Rich data={p.overview} />
            </section>
          )}
          {!!p.outcomes?.length && (
            <section>
              <h2>What you will learn</h2>
              <ul className={styles.outcomes}>
                {p.outcomes.map((o) => <li key={o.id}>{o.text}</li>)}
              </ul>
            </section>
          )}
          <section>
            <h2>Entry requirements</h2>
            {p.entryRequirements?.value ? (
              <div className={p.entryRequirements.verified?.status === 'verified' ? undefined : 'unverified'}>
                <Rich data={p.entryRequirements.value} />
              </div>
            ) : (
              <p className="muted">Entry requirements will be published once confirmed by the university.</p>
            )}
          </section>
          <section>
            <h2>Fees</h2>
            {feeItems.length ? (
              <table className={styles.table}>
                <thead><tr><th scope="col">Item</th><th scope="col">Amount</th><th scope="col">Per</th></tr></thead>
                <tbody>
                  {feeItems.map((f) => (
                    <tr key={f.id}><td>{f.label}</td><td className={feesVerified ? undefined : 'unverified'}>{ugx(f.amount)}</td><td>{f.period ?? ''}</td></tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="muted">Fees will be published once confirmed by the university. Ask admissions for the current fee schedule.</p>
            )}
          </section>
        </article>

        <aside className={styles.aside}>
          <div className="card" style={{ padding: 22 }}>
            <h3>Ready to apply?</h3>
            <p className="muted">Applications are made through the university’s official form.</p>
            <Link className="btn btn-apply" href={applyHref}>Apply now <span className="arr" aria-hidden="true">→</span></Link>
            <a className="btn btn-outline" href={whatsappHref(site)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
          </div>
          {!!related.length && (
            <div className="stack" style={{ gap: 10 }}>
              <h3>More in this faculty</h3>
              {related.map((r) => (
                <Link key={r.slug} href={`/programmes/${r.slug}`} className="card lift" style={{ padding: '14px 16px' }}>
                  <b>{r.name}</b>
                  <br />
                  <span className="muted">{LEVELS.find((l) => l.slug === r.level)?.label} · {r.duration}</span>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>
    </>
  )
}
