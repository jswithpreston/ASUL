import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProgrammeFinder } from '@/components/programmes/ProgrammeFinder'
import { ProgrammeFinderView } from '@/components/programmes/ProgrammeFinderView'
import { sampleProgrammes } from '@/data/sample-programmes'
import { filterProgrammes } from '@/lib/programmes'
import { campuses, faculties } from '@/lib/site'

export const metadata: Metadata = { title: 'Programmes' }

/**
 * Static page. Filters live in the URL query and are applied on the client over a small
 * prebuilt index (passed as props), so no visit touches the database.
 */
export default function ProgrammesPage() {
  const facultyOptions = faculties.map((f) => ({ slug: f.slug, name: f.name }))
  const campusOptions = campuses.map((c) => ({ slug: c.slug, name: c.name }))
  return (
    <section className="sec">
      <div className="w stack" style={{ gap: 28 }}>
        <div className="stack" style={{ gap: 10 }}>
          <div className="eyebrow">Study at ASUL</div>
          <h1>Programmes</h1>
          <p className="muted">Sample list for preview. The real programme list arrives from ASUL.</p>
        </div>
        {/* Fallback = the same view, unfiltered and server-rendered: works without JS, no layout shift. */}
        <Suspense
          fallback={
            <ProgrammeFinderView
              filters={{ level: '', faculty: '', campus: '', q: '' }}
              results={filterProgrammes(sampleProgrammes, {})}
              faculties={facultyOptions}
              campuses={campusOptions}
            />
          }
        >
          <ProgrammeFinder index={sampleProgrammes} faculties={facultyOptions} campuses={campusOptions} />
        </Suspense>
      </div>
    </section>
  )
}
