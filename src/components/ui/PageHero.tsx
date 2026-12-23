import Link from 'next/link'
import { Picture } from 'image-engine/react'
import type { ReactNode } from 'react'
import { JsonLd } from '@/components/ui/JsonLd'
import { media } from '@/lib/media'
import { pageImageFor } from '@/lib/page-images'
import { breadcrumbLd } from '@/lib/seo'
import styles from './PageHero.module.css'

const BANNER = { sizes: '(max-width: 860px) 55vw, 1200px', priority: true, fit: 'cover' } as const

const WORDS = ['learn', 'serve', 'lead', 'belong']

type Props = {
  title: string
  eyebrow?: string
  lead?: string | null
  crumbs?: Array<{ href?: string; label: string }>
  image?: string | null
  /** Status pages (thank-you, error) skip the photo. */
  plain?: boolean
  /** Words that cycle after “A place to …”. First one shows without motion. */
  words?: string[]
  actions?: ReactNode
  children?: ReactNode
}

/**
 * Inner-page hero, classic full-width banner: a photo behind the text under a white wash
 * (never dark, so text keeps its contrast), slow zoom on the photo and a cycling word.
 * All motion is CSS opacity/transform and is off under reduced motion.
 */
export function PageHero({ title, eyebrow, lead, crumbs, image, plain, words = WORDS, actions, children }: Props) {
  const src = plain ? null : image && media.assets[image] ? image : pageImageFor(title)
  const hasImage = Boolean(src && media.assets[src])
  return (
    <section className={`${styles.hero} ${hasImage ? styles.withImage : ''}`}>
      {crumbs && crumbs.length > 1 && <JsonLd data={breadcrumbLd(crumbs)} />}
      {hasImage && (
        <div className={styles.bg} aria-hidden="true">
          <Picture manifest={media} image={src!} slot={BANNER} alt="" priority />
        </div>
      )}
      <div className={`w ${styles.inner}`}>
        <div className="stack" style={{ gap: 14 }}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              {crumbs.map((c, i) => (
                <span key={c.label}>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  {i < crumbs.length - 1 && <span aria-hidden="true"> / </span>}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <div className="eyebrow">{eyebrow}</div>}
          <h1>{title}</h1>
          {hasImage && words.length > 0 && (
            <p className={styles.cycle}>
              A place to{' '}
              <span className={styles.words} style={{ ['--n' as string]: words.length }}>
                {words.map((w, i) => (
                  <span key={w} style={{ ['--i' as string]: i }} aria-hidden={i === 0 ? undefined : true}>
                    {w}
                  </span>
                ))}
              </span>
            </p>
          )}
          {lead && <p className={`${styles.lead} muted`}>{lead}</p>}
          {actions && <div className="row">{actions}</div>}
          {children}
        </div>
      </div>
    </section>
  )
}
