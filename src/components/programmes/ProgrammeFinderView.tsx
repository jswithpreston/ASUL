import Link from 'next/link'
import { LEVELS } from '@/lib/levels'
import type { ProgrammeFilters, ProgrammeIndexEntry } from '@/lib/programmes'
import styles from './ProgrammeFinder.module.css'

type Option = { slug: string; name: string }
export type ViewProps = {
  filters: Required<ProgrammeFilters>
  results: ProgrammeIndexEntry[]
  faculties: Option[]
  campuses: Option[]
  /** Present only in the interactive (client) render; the server fallback renders without it. */
  onChange?: (key: string, value: string) => void
  onClear?: () => void
}

/**
 * Presentational view shared by the client island and the server-rendered Suspense fallback,
 * so the static HTML and the hydrated page have identical layout (no layout shift, works without JS).
 */
export function ProgrammeFinderView({ filters, results, faculties, campuses, onChange, onClear }: ViewProps) {
  const facName = new Map(faculties.map((f) => [f.slug, f.name]))
  const campName = new Map(campuses.map((c) => [c.slug, c.name]))
  const levelLabel = (slug: string) => LEVELS.find((l) => l.slug === slug)?.label ?? slug
  const active = Boolean(filters.level || filters.faculty || filters.campus || filters.q)
  const ctl = (key: keyof ViewProps['filters']) =>
    onChange
      ? { value: filters[key], onChange: (e: { target: { value: string } }) => onChange(key, e.target.value) }
      : { defaultValue: filters[key] }

  return (
    <div className="stack" style={{ gap: 24 }}>
      <form className={styles.form} role="search" action="/programmes" >
        <div>
          <label htmlFor="f-level">Level</label>
          <select id="f-level" name="level" {...ctl('level')}>
            <option value="">Any level</option>
            {LEVELS.map((l) => (
              <option key={l.slug} value={l.slug}>{l.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-faculty">Faculty</label>
          <select id="f-faculty" name="faculty" {...ctl('faculty')}>
            <option value="">Any faculty</option>
            {faculties.map((f) => (
              <option key={f.slug} value={f.slug}>{f.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-campus">Campus</label>
          <select id="f-campus" name="campus" {...ctl('campus')}>
            <option value="">Any campus</option>
            {campuses.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-q">Keyword</label>
          <input id="f-q" name="q" type="search" {...ctl('q')} placeholder="e.g. teaching, accounting" />
        </div>
        <button type="button" className="btn btn-outline" disabled={!active || !onClear} onClick={onClear}>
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
                <span aria-hidden="true" className={`arr ${styles.arrow}`}>→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
