'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { filterProgrammes, type ProgrammeIndexEntry } from '@/lib/programmes'
import { ProgrammeFinderView } from './ProgrammeFinderView'

type Option = { slug: string; name: string }
type Props = { index: ProgrammeIndexEntry[]; faculties: Option[]; campuses: Option[] }

/** Client island: reads filters from the URL, filters the prebuilt index, never touches the server. */
export function ProgrammeFinder({ index, faculties, campuses }: Props) {
  const params = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const filters = {
    level: params.get('level') ?? '',
    faculty: params.get('faculty') ?? '',
    campus: params.get('campus') ?? '',
    q: params.get('q') ?? '',
  }
  const facName = useMemo(() => new Map(faculties.map((f) => [f.slug, f.name])), [faculties])
  const results = useMemo(
    () => filterProgrammes(index, filters, (s) => facName.get(s) ?? s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [index, filters.level, filters.faculty, filters.campus, filters.q, facName],
  )

  const onChange = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString())
    if (value) next.set(key, value)
    else next.delete(key)
    const qs = next.toString()
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
  }

  return (
    <ProgrammeFinderView
      filters={filters}
      results={results}
      faculties={faculties}
      campuses={campuses}
      onChange={onChange}
      onClear={() => router.replace(pathname, { scroll: false })}
    />
  )
}
