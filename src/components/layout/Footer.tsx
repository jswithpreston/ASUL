import Link from 'next/link'
import { getCampuses, getSite } from '@/lib/content'
import { telHref } from '@/lib/site'
import { Logo } from './Logo'
import styles from './Footer.module.css'

export async function Footer() {
  const [site, campuses] = await Promise.all([getSite(), getCampuses()])
  return (
    <footer className={styles.footer}>
      <div className="w" style={{ display: 'grid', gap: 32 }}>
        <div className={styles.cols}>
          <div className="stack" style={{ gap: 10 }}>
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <Logo size={56} />
              <b className={styles.name}>{site.name}</b>
            </div>
            <span className={styles.motto}>{site.motto}</span>
            <address className={styles.addr}>
              {site.address}, {site.country}
              <br />
              {site.poBox}
              <br />
              <a href={telHref(site.phoneMain.value)}>{site.phoneMain.value}</a> · Admissions{' '}
              <a href={telHref(site.phoneAdmissions.value)}>{site.phoneAdmissions.value}</a>
            </address>
          </div>
          <div>
            <h4>The university</h4>
            <ul>
              <li><Link href="/about">About ASUL</Link></li>
              <li><Link href="/about/governance">Governance</Link></li>
              <li><Link href="/faculties">Faculties</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
            </ul>
          </div>
          <div>
            <h4>Study and apply</h4>
            <ul>
              <li><Link href="/programmes">Programmes</Link></li>
              <li><Link href="/admissions">Entry requirements</Link></li>
              <li><Link href="/admissions">How to apply</Link></li>
              <li><Link href="/fees">Fees and intakes</Link></li>
            </ul>
          </div>
          <div>
            <h4>Campuses</h4>
            <ul>
              {campuses.map((c) => (
                <li key={c.slug}>
                  <Link href={`/programmes?campus=${c.slug}`}>{c.name}</Link>
                </li>
              ))}
              <li><Link href="/contact">Contact and map</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className={styles.legal}>
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
    </footer>
  )
}
