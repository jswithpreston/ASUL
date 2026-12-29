import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { media } from '@/lib/media'
import { BOROBORO, boroboroSlot } from './photos'
import styles from './Campus.module.css'

/** Home: "Life at Boroboro". Says what the campus feels like; the campus cards above say where it is. */
export function CampusTeaser() {
  return (
    <section className="w sec" style={{ paddingTop: 0 }} aria-labelledby="life-at-boroboro">
      <div className={`${styles.home} reveal`}>
        <figure className={styles.photo}>
          <Picture manifest={media} image={BOROBORO.blocks} slot={boroboroSlot(BOROBORO.blocks, '(min-width: 1024px) 560px, 100vw')} />
        </figure>
        <div className={styles.homeText}>
          <div className="eyebrow">Life at Boroboro</div>
          <h2 id="life-at-boroboro">A campus you’ll remember.</h2>
          <p className="muted">
            Climb the hill from Adekokwok and the campus opens up before you: fresh greenery, pink and purple classroom blocks, tall trees and wide playfields.
          </p>
          <figure className={styles.quote}>
            <blockquote>“This has to be one of the wonders of the world.”</blockquote>
            <figcaption>
              John Otim, <cite>The Dream Campus of Boroboro</cite>
            </figcaption>
          </figure>
          <div className="row">
            <Link className="btn btn-purple" href="/about#campus">
              Discover our campus <span className="arr" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
