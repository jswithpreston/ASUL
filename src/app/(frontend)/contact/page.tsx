import type { Metadata } from 'next'
import { Blocks } from '@/components/blocks/Blocks'
import { Fact } from '@/components/ui/Fact'
import { PageHero } from '@/components/ui/PageHero'
import { getCampuses, getPage, getSite } from '@/lib/content'
import { telHref, whatsappHref } from '@/lib/site'
import styles from './contact.module.css'

export const metadata: Metadata = { title: 'Contact', description: 'Contact All Saints University Lango admissions: form, WhatsApp, phone and campus location.', alternates: { canonical: '/contact' } }

export default async function ContactPage() {
  const [page, site, campuses] = await Promise.all([getPage('contact'), getSite(), getCampuses()])
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`
  return (
    <>
      <PageHero crumbs={[{ href: '/', label: 'Home' }, { label: 'Contact' }]} eyebrow="Talk to admissions" title="Contact us" lead={page?.intro} />
      <div className={`w sec ${styles.two}`}>
        <section aria-labelledby="form-h">
          <h2 id="form-h" style={{ fontSize: 28, marginBottom: 18 }}>Send an enquiry</h2>
          <form method="post" action="/contact/enquiry" className={styles.form}>
            <div><label htmlFor="c-name">Your name</label><input id="c-name" name="name" required minLength={2} maxLength={120} autoComplete="name" /></div>
            <div><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" /></div>
            <div><label htmlFor="c-phone">Phone (optional)</label><input id="c-phone" name="phone" type="tel" maxLength={40} autoComplete="tel" /></div>
            <div><label htmlFor="c-subject">Subject</label><input id="c-subject" name="subject" required minLength={3} maxLength={160} /></div>
            <div className={styles.wide}><label htmlFor="c-message">Message</label><textarea id="c-message" name="message" required minLength={10} maxLength={4000} rows={6} /></div>
            <div className={styles.trap} aria-hidden="true"><label htmlFor="c-web">Leave this empty</label><input id="c-web" name="website" tabIndex={-1} autoComplete="off" /></div>
            <div className={styles.wide}><button className="btn btn-primary" type="submit">Send enquiry <span className="arr" aria-hidden="true">→</span></button></div>
          </form>
          <div style={{ marginTop: 40 }}><Blocks blocks={page?.layout} /></div>
        </section>

        <aside className="stack" style={{ gap: 20 }}>
          <div className="card" style={{ padding: 22, display: 'grid', gap: 10 }}>
            <h3>Chat on WhatsApp</h3>
            <p className="muted">The quickest way to reach admissions.</p>
            <a className="btn btn-primary" href={whatsappHref(site)} target="_blank" rel="noopener noreferrer">Chat with admissions</a>
          </div>
          <div className="card" style={{ padding: 22, display: 'grid', gap: 6 }}>
            <h3>Phone and address</h3>
            <p><a href={telHref(site.phoneMain.value)}><Fact fact={{ value: site.phoneMain.value, verified: site.phoneMain.verified ? { status: 'verified' } : null }} /></a></p>
            <p>Admissions: <a href={telHref(site.phoneAdmissions.value)}><Fact fact={{ value: site.phoneAdmissions.value, verified: site.phoneAdmissions.verified ? { status: 'verified' } : null }} /></a></p>
            <p className="muted">{site.address}<br />{site.poBox}</p>
            <a href={map} target="_blank" rel="noopener noreferrer">Open in Google Maps <span className="arr" aria-hidden="true">→</span></a>
          </div>
          <div className="card" style={{ padding: 22, display: 'grid', gap: 8 }}>
            <h3>Campuses</h3>
            <ul style={{ margin: 0, paddingLeft: '1.1em' }}>
              {campuses.map((c) => <li key={c.slug}>{c.name}{c.place && <span className="muted"> · {c.place}</span>}</li>)}
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
