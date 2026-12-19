/**
 * Local copy of image-engine's Payload afterChange adapter with ONE fix.
 *
 * Bug in image-engine 0.1.0 (found by tests/int/media-adapter.int.spec.ts against live Payload):
 * when a processed image's alt text is edited, the adapter awaits `req.payload.update(...)` on the
 * SAME row from inside the hook WITHOUT passing `req`. That opens a second transaction which waits
 * for the row lock held by the outer update, which is waiting for the hook: a deadlock, so the
 * editor's save never returns.
 * Fix: pass `req` so the nested update joins the outer transaction (alt-sync path only; the
 * background re-encode path runs after the outer transaction has committed, so it must NOT use `req`).
 *
 * Upstream patch (image-engine/src/adapters/payload.ts, alt-sync branch):
 *   await req.payload.update({ collection, id: doc.id, data: {...}, context: { [SKIP]: true }, req })
 * Remove this file once the package is fixed and bumped.
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { slugify, type ImageEngine, type JobQueue } from 'image-engine'

const SKIP = 'imageEngineSkip'

type Opts = { engine: ImageEngine; staticDir: string; collection: string; queue: JobQueue; onError?: (err: unknown, docId: unknown) => void }

export function imageEngineAfterChange(opts: Opts) {
  return async ({ doc, previousDoc, req, context }: any) => {
    if (context?.[SKIP] || !doc?.filename) return doc

    if (previousDoc?.filename === doc.filename && doc.engine?.hash) {
      if (doc.engine.alt !== doc.alt) {
        await req.payload.update({
          collection: opts.collection,
          id: doc.id,
          data: { engine: { ...doc.engine, alt: doc.alt } },
          context: { [SKIP]: true },
          req, // <- the fix: join the outer transaction instead of deadlocking on its row lock
        })
      }
      return doc
    }

    // Fire and forget: the editor's save returns immediately; runs after the outer transaction commits.
    void opts.queue
      .run(async () => {
        const data = await readFile(join(opts.staticDir, doc.filename))
        const { entry } = await opts.engine.process(
          { id: `${slugify(doc.filename)}-${doc.id}`.toLowerCase(), name: doc.filename, data, alt: doc.alt, status: 'approved' },
          doc.engine,
        )
        await req.payload.update({ collection: opts.collection, id: doc.id, data: { engine: entry }, context: { [SKIP]: true } })
      })
      .catch((e: unknown) => (opts.onError ?? console.error)(e, doc.id))
    return doc
  }
}
