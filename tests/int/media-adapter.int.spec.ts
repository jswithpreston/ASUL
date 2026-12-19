/**
 * Integration test: image-engine's Payload adapter against a LIVE Payload + Postgres.
 * (The adapter shipped untested against real Payload; this is the test the brief asks for first.)
 * Uses its own database (asul_test) and temp folders, never the dev data.
 */
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import pg from 'pg'
import sharp from 'sharp'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const base = process.env.DATABASE_URL ?? 'postgres://asul:asul@localhost:5432/asul'
const testDb = 'asul_test'
const tmp = mkdtempSync(path.join(tmpdir(), 'asul-adapter-'))
process.env.MEDIA_DIR = path.join(tmp, 'media')
process.env.ORIGINALS_DIR = path.join(tmp, 'originals')
process.env.PAYLOAD_SECRET = 'test-secret'

let payload: Awaited<ReturnType<typeof import('payload').getPayload>>

async function until<T>(fn: () => Promise<T | undefined | false>, ms = 90_000): Promise<T> {
  const end = Date.now() + ms
  for (;;) {
    const v = await fn()
    if (v) return v
    if (Date.now() > end) {
      const { readdirSync } = await import('node:fs')
      const ls = (d?: string) => { try { return readdirSync(d!) } catch (e) { return String(e) } }
      throw new Error(`timed out waiting for image-engine. originals=${JSON.stringify(ls(process.env.ORIGINALS_DIR))} media=${JSON.stringify(ls(process.env.MEDIA_DIR))}`)
    }
    await new Promise((r) => setTimeout(r, 500))
  }
}

beforeAll(async () => {
  const admin = new pg.Client({ connectionString: base.replace(/\/[^/]+$/, '/postgres') })
  await admin.connect()
  const has = await admin.query('select 1 from pg_database where datname = $1', [testDb])
  if (!has.rowCount) await admin.query(`create database ${testDb}`)
  await admin.end()
  process.env.DATABASE_URL = base.replace(/\/[^/]+$/, `/${testDb}`)

  const { getPayload } = await import('payload')
  const config = (await import('@payload-config')).default
  payload = await getPayload({ config })
  await payload.db.migrate()
}, 120_000)

afterAll(async () => {
  rmSync(tmp, { recursive: true, force: true })
  await payload?.db?.destroy?.()
})

describe('image-engine Payload adapter', () => {
  it('processes an upload in the background, syncs alt edits and cleans up on delete', async () => {
    const data = await sharp({ create: { width: 1600, height: 1000, channels: 3, background: { r: 35, g: 107, b: 69 } } })
      .composite([{ input: Buffer.from('<svg width="400" height="300"><rect width="400" height="300" fill="#F28C28"/></svg>'), left: 600, top: 300 }])
      .jpeg()
      .toBuffer()

    const doc = await payload.create({
      collection: 'media',
      data: { alt: 'A test photo' },
      file: { data, mimetype: 'image/jpeg', name: 'test-photo.jpg', size: data.length },
    })
    // The save returns immediately; processing is queued.
    expect(doc.id).toBeTruthy()

    const done = await until(async () => {
            const d = await payload.findByID({ collection: 'media', id: doc.id })
      return (d as any).engine?.hash ? d : undefined
    })
    const entry = (done as any).engine
    expect(entry.alt).toBe('A test photo')
    expect(entry.width).toBe(1600)
    expect(entry.variants.length).toBeGreaterThan(5)
    expect(Math.max(...entry.variants.map((v: any) => v.width))).toBeLessThanOrEqual(1920)
    expect(new Set(entry.variants.map((v: any) => v.format))).toEqual(new Set(['avif', 'webp', 'jpeg']))
    for (const v of entry.variants) expect(existsSync(path.join(process.env.MEDIA_DIR!, v.key))).toBe(true)
    // Not approved for publication until ASUL says so, whatever the adapter's own status says.
    expect((done as any).publicationApproved).toBe(false)

    // Editorial edit: alt text syncs to the manifest entry without re-encoding.
    await payload.update({ collection: 'media', id: doc.id, data: { alt: 'Edited alt text' } })
    const synced = await until(async () => {
      const d: any = await payload.findByID({ collection: 'media', id: doc.id })
      return d.engine?.alt === 'Edited alt text' ? d : undefined
    })
    expect(synced.engine.hash).toBe(entry.hash)

    // Delete removes the generated files.
    const keys = entry.variants.map((v: any) => v.key)
    await payload.delete({ collection: 'media', id: doc.id })
    await until(async () => keys.every((k: string) => !existsSync(path.join(process.env.MEDIA_DIR!, k))) || undefined)
  }, 240_000)
})
