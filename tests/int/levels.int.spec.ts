import { describe, expect, it } from 'vitest'
import { compareProgrammes, LEVEL_ORDER, LEVELS } from '@/lib/levels'

describe('official level order', () => {
  it('is Masters, Postgraduate diploma, Bachelor’s degree, Diploma, Certificate', () => {
    expect(LEVEL_ORDER).toEqual(['masters', 'postgraduate', 'degree', 'diploma', 'certificate'])
    expect(LEVELS.map((l) => l.slug)).toEqual([...LEVEL_ORDER])
  })

  it('sorts by level, then by name', () => {
    const list = [
      { level: 'certificate', name: 'B' },
      { level: 'masters', name: 'Z' },
      { level: 'degree', name: 'B' },
      { level: 'degree', name: 'A' },
    ] as const
    const sorted = [...list].sort(compareProgrammes).map((p) => `${p.level}:${p.name}`)
    expect(sorted).toEqual(['masters:Z', 'degree:A', 'degree:B', 'certificate:B'])
  })
})
