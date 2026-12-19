import Link from 'next/link'
import { Picture } from 'image-engine/react'
import type { ReactNode } from 'react'
import { media } from '@/lib/media'
import styles from './PageHero.module.css'

type Props = {
  title: string
  eyebrow?: string
  lead?: string | null
  crumbs?: Array<{ href?: string; label: string }>
  image?: string | null
  actions?: ReactNode
  children?: ReactNode
}

/** Inner-page hero: white, orange rule underneath, optional real photo. */
export function PageHero({ title, eyebrow, lead, crumbs, image, actions, children }: Props) {
  const hasImage = Boolean(image && media.assets[image])
  return (
    <section className={styles.hero}>
      <div className={`w ${hasImage ? styles.grid : ''}`}>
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
          {lead && <p className={`${styles.lead} muted`}>{lead}</p>}
          {actions && <div className="row">{actions}</div>}
          {children}
        </div>
        {hasImage && (
          <div className={styles.img}>
            <Picture manifest={media} image={image!} slot="split" priority />
          </div>
        )}
      </div>
    </section>
  )
}
