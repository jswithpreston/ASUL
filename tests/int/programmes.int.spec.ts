import { describe, expect, it } from 'vitest'
import { sampleProgrammes } from '@/data/sample-programmes'
import { filterProgrammes } from '@/lib/programmes'

describe('filterProgrammes', () => {
  it('returns everything in official level order with no filters', () => {
    const r = filterProgrammes(sampleProgrammes, {})
    expect(r).toHaveLength(sampleProgrammes.length)
    expect(r[0].level).toBe('masters')
    expect(r.at(-1)!.level).toBe('certificate')
  })
  it('filters by level, faculty and keyword together', () => {
    const r = filterProgrammes(sampleProgrammes, { level: 'diploma', faculty: 'education' })
    expect(r.map((p) => p.name)).toEqual(['Diploma in Primary Education'])
    expect(filterProgrammes(sampleProgrammes, { q: 'ministry' })).toHaveLength(1)
  })
  it('ignores unknown level values', () => {
    expect(filterProgrammes(sampleProgrammes, { level: 'nonsense' })).toHaveLength(sampleProgrammes.length)
  })
  it('keeps the index small (< 10 KB)', () => {
    expect(JSON.stringify(sampleProgrammes).length).toBeLessThan(10_000)
  })
})
