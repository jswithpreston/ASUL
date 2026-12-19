import Link from 'next/link'
import { getSite } from '@/lib/content'
import { telHref } from '@/lib/site'
import styles from './TopBar.module.css'

const PhoneIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
)
const PinIcon = () => (
  <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export async function TopBar() {
  const site = await getSite()
  return (
    <div className={styles.bar}>
      <div className={`w ${styles.inner}`}>
        <span className={`${styles.motto} ${styles.desktop}`}>{site.motto}</span>
        <span className={styles.links}>
          <a href={telHref(site.phoneMain.value)}>
            <PhoneIcon />
            <span className={site.phoneMain.verified ? undefined : 'unverified'}>{site.phoneMain.value}</span>
          </a>
          <span className={styles.desktop} aria-hidden="true">·</span>
          <a className={styles.desktop} href={telHref(site.phoneAdmissions.value)}>
            Admissions <span className={site.phoneAdmissions.verified ? undefined : 'unverified'}>{site.phoneAdmissions.value}</span>
          </a>
          <span aria-hidden="true">·</span>
          <span>
            <PinIcon />
            {site.address}
          </span>
          <span className={styles.desktop} aria-hidden="true">·</span>
          <Link className={styles.desktop} href="/contact">Contact us</Link>
        </span>
      </div>
    </div>
  )
}
