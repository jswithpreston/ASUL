import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { media } from '@/lib/media'
import { getSite } from '@/lib/content'
import styles from './home.module.css'

/** Milestone 1 shell: real hero photo and copy. The finder and sections arrive in milestone 3. */
export default async function HomePage() {
  const site = await getSite()
  return (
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
            A faith-founded university where you grow in knowledge, character and service. Find
            your programme and apply in a few minutes.
          </p>
          <div className="row">
            <Link className="btn btn-primary" href="/programmes">
              Find your programme <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn-outline" href="/admissions">
              How to apply
            </Link>
          </div>
        </div>
        <div className={styles.art}>
          <Picture
            manifest={media}
            image="graduation-graduates-under-tents-6913"
            slot="hero"
            priority
          />
        </div>
      </div>
    </section>
  )
}
