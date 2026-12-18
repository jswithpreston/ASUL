'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { LEVELS } from '@/lib/levels'
import { filterProgrammes, type ProgrammeIndexEntry } from '@/lib/programmes'
import styles from './ProgrammeFinder.module.css'

type Option = { slug: string; name: string }
type Props = { index: ProgrammeIndexEntry[]; faculties: Option[]; campuses: Option[] }

/** Client island: reads filters from the URL, filters the prebuilt index, never touches the server. */
export function ProgrammeFinder({ index, faculties, campuses }: Props) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const get = (k: string) => params.get(k) ?? ''
  const filters = { level: get('level'), faculty: get('faculty'), campus: get('campus'), q: get('q') }

  const facName = useMemo(() => new Map(faculties.map((f) => [f.slug, f.name])), [faculties])
  const campName = useMemo(() => new Map(campuses.map((c) => [c.slug, c.name])), [campuses])
  const results = useMemo(
    () => filterProgrammes(index, filters, (s) => facName.get(s) ?? s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, filters.level, filters.faculty, filters.campus, filters.q, facName],
  )

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const qs = next.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }
  const levelLabel = (slug: string) => LEVELS.find((l) => l.slug === slug)?.label ?? slug
  const active = Boolean(filters.level || filters.faculty || filters.campus || filters.q)

  return (
    <div className="stack" style={{ gap: 24 }}>
      <form className={styles.form} role="search" action="/programmes" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="f-level">Level</label>
          <select id="f-level" name="level" value={filters.level} onChange={(e) => set('level', e.target.value)}>
            <option value="">Any level</option>
            {LEVELS.map((l) => (
              <option key={l.slug} value={l.slug}>{l.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-faculty">Faculty</label>
          <select id="f-faculty" name="faculty" value={filters.faculty} onChange={(e) => set('faculty', e.target.value)}>
            <option value="">Any faculty</option>
            {faculties.map((f) => (
              <option key={f.slug} value={f.slug}>{f.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-campus">Campus</label>
          <select id="f-campus" name="campus" value={filters.campus} onChange={(e) => set('campus', e.target.value)}>
            <option value="">Any campus</option>
            {campuses.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-q">Keyword</label>
          <input id="f-q" name="q" type="search" value={filters.q} placeholder="e.g. teaching, accounting" onChange={(e) => set('q', e.target.value)} />
        </div>
        <button type="button" className="btn btn-outline" disabled={!active} onClick={() => router.replace(pathname, { scroll: false })}>
          Clear
        </button>
      </form>

      <p role="status" aria-live="polite" className="muted">
        {results.length} programme{results.length === 1 ? '' : 's'}
      </p>

      {results.length === 0 ? (
        <div className="card" style={{ padding: 22 }}>
          <h3>No programmes match</h3>
          <p className="muted">Try another level or clear your filters.</p>
        </div>
      ) : (
        <ul className={styles.list}>
          {results.map((p) => (
            <li key={p.slug}>
              <Link className={`card lift ${styles.row}`} href={`/programmes/${p.slug}`}>
                <span className="stack" style={{ gap: 4 }}>
                  <span className={styles.meta}>
                    <span className={`tag ${styles[p.level]}`}>{levelLabel(p.level)}</span>
                    <span className="muted">Faculty of {facName.get(p.faculty) ?? p.faculty}</span>
                  </span>
                  <b className={styles.name}>{p.name}</b>
                  <span className="muted">
                    {p.duration} · {p.campuses.map((c) => campName.get(c) ?? c).join(', ')}
                  </span>
                </span>
                <span aria-hidden="true" className={styles.arrow}>→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
