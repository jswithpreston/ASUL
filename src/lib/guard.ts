/**
 * Pure scanning logic for the production guard and the content report.
 * A LIVE build (ASUL_ENV=production) fails if live content has unverified facts,
 * placeholder images or sample data.
 */
export type IssueKind = 'unverified' | 'placeholder-image' | 'sample' | 'unknown-image'

export type Issue = { kind: IssueKind; collection: string; doc: string; path: string; detail: string }

type Manifest = { assets: Record<string, { status?: string }> }

const IMAGE_KEYS = new Set(['image', 'heroImage', 'photo'])
const IGNORED = new Set(['id', 'currency', 'blockType', 'blockName', 'verified'])

const hasValue = (v: unknown): boolean => {
  if (v === null || v === undefined || v === '' || v === false) return false
  if (Array.isArray(v)) return v.some(hasValue)
  if (typeof v === 'object') return Object.entries(v as Record<string, unknown>).some(([k, x]) => !IGNORED.has(k) && hasValue(x))
  return true
}

/** Collect every image-engine asset id a document points at. */
export function imageRefs(doc: unknown): string[] {
  const out: string[] = []
  const walk = (node: unknown, key?: string) => {
    if (Array.isArray(node)) return node.forEach((n) => walk(n))
    if (node && typeof node === 'object') return Object.entries(node).forEach(([k, v]) => walk(v, k))
    if (typeof node === 'string' && key && IMAGE_KEYS.has(key) && node) out.push(node)
  }
  walk(doc)
  return out
}

export function scanDoc(collection: string, doc: Record<string, unknown>, manifest: Manifest): Issue[] {
  const label = String(doc.title ?? doc.name ?? doc.slug ?? doc.id ?? collection)
  const issues: Issue[] = []
  const add = (kind: IssueKind, path: string, detail: string) => issues.push({ kind, collection, doc: label, path, detail })

  if (doc.isSample === true) add('sample', 'isSample', 'Sample content is marked live')

  const walk = (node: unknown, path: string, key?: string) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`))
    if (node && typeof node === 'object') {
      const obj = node as Record<string, unknown>
      const v = obj.verified as { status?: string } | undefined
      if (v && typeof v === 'object' && v.status !== 'verified' && hasValue(obj)) {
        add('unverified', path, 'Value is not verified by ASUL')
      }
      for (const [k, x] of Object.entries(obj)) walk(x, path ? `${path}.${k}` : k, k)
      return
    }
    if (typeof node === 'string' && key && IMAGE_KEYS.has(key) && node) {
      const asset = manifest.assets[node]
      if (!asset) add('unknown-image', path, `Image "${node}" is not in the manifest`)
      else if (asset.status !== 'approved') add('placeholder-image', path, `Image "${node}" is ${asset.status ?? 'unset'} (not approved for publication)`)
    }
  }
  walk(doc, '')
  return issues
}

/** Compact markdown for the content approver. */
export function renderReport(issues: Issue[], stats: Record<string, number>, when = new Date()): string {
  const group = <T,>(arr: T[], f: (x: T) => string) => arr.reduce<Record<string, T[]>>((m, x) => ((m[f(x)] ??= []).push(x), m), {})
  const lines = [`# ASUL content report`, ``, `Generated ${when.toISOString()}`, ``, `## Counts`, ...Object.entries(stats).map(([k, v]) => `- ${k}: ${v}`), ``]
  for (const [kind, title] of [
    ['unverified', 'Unverified facts (need ASUL confirmation)'],
    ['placeholder-image', 'Placeholder images (need publication approval)'],
    ['sample', 'Sample content (must be replaced)'],
    ['unknown-image', 'Broken image references'],
  ] as const) {
    const list = issues.filter((i) => i.kind === kind)
    lines.push(`## ${title}: ${list.length}`, '')
    for (const [coll, items] of Object.entries(group(list, (i) => i.collection))) {
      lines.push(`### ${coll}`)
      for (const i of items) lines.push(`- ${i.doc}: \`${i.path}\` ${i.detail}`)
      lines.push('')
    }
  }
  return lines.join('\n')
}
