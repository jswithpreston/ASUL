import type { Metadata } from 'next'
import { LEVELS } from '@/lib/levels'

export const metadata: Metadata = { title: 'Programmes' }

/** Stub: the catalogue and client-side finder are built in milestone 3. Filters live in the URL. */
export default async function ProgrammesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>
}) {
  const { level, faculty, campus } = await searchParams
  const levelLabel = LEVELS.find((l) => l.slug === level)?.label
  return (
    <section className="sec">
      <div className="w stack">
        <h1>Programmes</h1>
        <p className="muted">
          The full catalogue with filters arrives in milestone 3.
          {levelLabel && ` Filter: ${levelLabel}.`}
          {faculty && ` Faculty: ${faculty}.`}
          {campus && ` Campus: ${campus}.`}
        </p>
      </div>
    </section>
  )
}
