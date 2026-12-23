import Link from 'next/link'
import { Picture } from 'image-engine/react'
import { Fact } from '@/components/ui/Fact'
import { Rich } from '@/components/ui/Rich'
import { media } from '@/lib/media'
import type { Download, Page } from '@/payload-types'
import styles from './Blocks.module.css'

type Block = NonNullable<Page['layout']>[number]

export const fileSize = (bytes?: number | null) => {
  if (!bytes) return ''
  return bytes > 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`
}
/** Every download link goes through /files/<name>, which counts the download and then serves the file. */
export const downloadHref = (d: Pick<Download, 'filename'>) => `/files/${encodeURIComponent(d.filename ?? '')}`

/** Renders the flexible-page blocks. `numbered` turns card groups into numbered steps (Admissions). */
export function Blocks({ blocks, numbered = false }: { blocks?: Block[] | null; numbered?: boolean }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.blockType) {
          case 'richText':
            return (
              <section key={b.id ?? i} className={styles.block}>
                <Rich data={b.content} />
              </section>
            )
          case 'cards':
            return (
              <section key={b.id ?? i} className={styles.block}>
                {b.heading && <h2>{b.heading}</h2>}
                <ul className={`${styles.cards} ${numbered ? styles.steps : ''}`}>
                  {b.items?.map((c, n) => {
                    const inner = (
                      <>
                        {numbered && <span className={styles.num}>{n + 1}</span>}
                        {c.image && media.assets[c.image] && <Picture manifest={media} image={c.image} slot="card" />}
                        <h3>{c.title}</h3>
                        {c.text && <p className="muted">{c.text}</p>}
                      </>
                    )
                    return (
                      <li key={c.id ?? n} className="card">
                        {c.href ? <Link href={c.href} className={`lift ${styles.cardInner}`}>{inner}</Link> : <div className={styles.cardInner}>{inner}</div>}
                      </li>
                    )
                  })}
                </ul>
              </section>
            )
          case 'people':
            return (
              <section key={b.id ?? i} className={styles.block}>
                {b.heading && <h2>{b.heading}</h2>}
                <ul className={styles.cards}>
                  {b.items?.map((p, n) => (
                    <li key={p.id ?? n} className="card">
                      <div className={styles.cardInner}>
                        {p.photo && media.assets[p.photo] && <Picture manifest={media} image={p.photo} slot="portrait" />}
                        <h3>
                          <Fact fact={{ value: p.name, verified: p.verified }} />
                        </h3>
                        <p className="muted">{p.role}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )
          case 'downloadsList':
            return (
              <section key={b.id ?? i} className={styles.block}>
                {b.heading && <h2>{b.heading}</h2>}
                <ul className={styles.files}>
                  {(b.downloads as Download[] | undefined)?.filter((d) => typeof d === 'object').map((d) => (
                    <li key={d.id} className="card">
                      <a href={downloadHref(d)} download>
                        <span><b>{d.title}</b> <span className="muted">{d.category}</span></span>
                        <span className="muted">{(d.mimeType ?? '').split('/').pop()?.toUpperCase()} · {fileSize(d.filesize)}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )
          case 'faq':
            return (
              <section key={b.id ?? i} className={styles.block}>
                {b.heading && <h2>{b.heading}</h2>}
                <div className="stack" style={{ gap: 10 }}>
                  {b.items?.map((q, n) => (
                    <details key={q.id ?? n} className={styles.faq} open={n === 0 ? undefined : undefined}>
                      <summary>{q.question}</summary>
                      <p className="muted">{q.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )
          case 'stats':
            return (
              <section key={b.id ?? i} className={styles.block}>
                <ul className={styles.stats}>
                  {b.items?.map((s, n) => (
                    <li key={s.id ?? n}>
                      <b><Fact fact={{ value: s.value, verified: s.verified }} /></b>
                      <span className="muted">{s.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )
          case 'cta':
            return (
              <section key={b.id ?? i} className={`${styles.block} ${styles.cta}`}>
                <div className="stack" style={{ gap: 8 }}>
                  <h2>{b.heading}</h2>
                  {b.text && <p className="muted">{b.text}</p>}
                </div>
                <Link className="btn btn-apply" href={b.href}>{b.buttonLabel} <span className="arr" aria-hidden="true">→</span></Link>
              </section>
            )
          default:
            return null
        }
      })}
    </>
  )
}
