import { describe, expect, it } from 'vitest'
import { imageRefs, scanDoc } from '@/lib/guard'

const manifest = { assets: { ok: { status: 'approved' }, ph: { status: 'placeholder' } } }

describe('production guard scan', () => {
  it('flags unverified facts that have a value, not empty ones', () => {
    const doc = {
      title: 'BBA',
      duration: { value: '3 years', verified: { status: 'unverified' } },
      intakes: { value: '', verified: { status: 'unverified' } },
      fees: { currency: 'UGX', items: [], verified: { status: 'unverified' } },
    }
    const issues = scanDoc('programmes', doc, manifest)
    expect(issues.map((i) => i.path)).toEqual(['duration'])
  })

  it('accepts verified facts', () => {
    const doc = { title: 'x', duration: { value: '3 years', verified: { status: 'verified', by: 'J. Otim', date: '2026-12-01' } } }
    expect(scanDoc('programmes', doc, manifest)).toEqual([])
  })

  it('flags placeholder and unknown images, including inside blocks', () => {
    const doc = { title: 'About', heroImage: 'ph', layout: [{ blockType: 'cards', items: [{ title: 'a', image: 'nope' }, { title: 'b', image: 'ok' }] }] }
    const kinds = scanDoc('pages', doc, manifest).map((i) => i.kind).sort()
    expect(kinds).toEqual(['placeholder-image', 'unknown-image'])
  })

  it('flags sample content', () => {
    expect(scanDoc('faculties', { name: 'Edu', isSample: true }, manifest)[0].kind).toBe('sample')
  })

  it('lists image references', () => {
    expect(imageRefs({ heroImage: 'a', layout: [{ items: [{ image: 'b' }, { photo: 'c' }] }] }).sort()).toEqual(['a', 'b', 'c'])
  })
})
