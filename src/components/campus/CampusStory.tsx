import { Picture } from 'image-engine/react'
import { media } from '@/lib/media'
import { BOROBORO, boroboroSlot } from './photos'
import styles from './Campus.module.css'

const alt = (id: string) => media.assets[id]?.alt ?? ''

/** About: "Our campus" (#campus). Adapted from John Otim's essay; quotations and the rhyme are verbatim. */
export function CampusStory() {
  return (
    <section id="campus" className={`w sec ${styles.about}`} aria-labelledby="campus-heading">
      <div className="eyebrow">Our campus</div>
      <h2 id="campus-heading" style={{ marginTop: 14 }}>The dream campus of Boroboro</h2>
      <p className={styles.intro}>
        Our main campus stands at Boroboro, on the ground where Canon Lawrence and his students once gathered. After class, the playfields fill with young people, and the evening sun lights up the blocks.
      </p>

      <ul className={`${styles.pair} reveal`}>
        <li>
          <figure className={styles.photo}>
            <Picture manifest={media} image={BOROBORO.blocks} slot={boroboroSlot(BOROBORO.blocks, '(min-width: 1024px) 560px, (min-width: 861px) 45vw, 100vw')} />
            <figcaption>Sunlit blocks before the rain, Boroboro</figcaption>
          </figure>
        </li>
        <li>
          <figure className={styles.photo}>
            <Picture manifest={media} image={BOROBORO.playfield} slot={boroboroSlot(BOROBORO.playfield, '(min-width: 1024px) 560px, (min-width: 861px) 45vw, 100vw')} />
            <figcaption>After class on the playfields</figcaption>
          </figure>
        </li>
      </ul>

      <div className={`${styles.feature} reveal`}>
        <figure className={styles.photo}>
          <Picture manifest={media} image={BOROBORO.pupils} slot={boroboroSlot(BOROBORO.pupils, '(min-width: 1024px) 520px, 100vw')} />
          <figcaption>Pupils at the primary school across the road</figcaption>
        </figure>
        <div className={styles.featureText}>
          <h3>The sunshower rhyme</h3>
          <p>When rain falls while the sun is shining, children at the primary school across the road sing an old Lango rhyme:</p>
          <figure className={styles.rhyme}>
            <blockquote style={{ margin: 0 }}>
              <p lang="laj">
                <span>Kot acwe</span>
                <span>Ceng aryeny</span>
                <span>Odyek anywal</span>
              </p>
            </blockquote>
            <figcaption>Rain is falling, the sun is shining, and Odyek is born.</figcaption>
          </figure>
        </div>
      </div>

      <p className={styles.credit}>
        Adapted from <cite>The Dream Campus of Boroboro</cite> by John Otim.
      </p>
    </section>
  )
}
