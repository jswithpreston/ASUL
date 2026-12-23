import { revalidatePath, revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/** Safe outside Next (seed script, tests): revalidation is skipped instead of throwing. */
function bust(tags: string[]) {
  try {
    for (const t of tags) revalidateTag(t, 'max')
    revalidatePath('/', 'layout')
  } catch {
    /* not inside a Next request/server context */
  }
}

export const revalidateCollection =
  (...tags: string[]): CollectionAfterChangeHook =>
  ({ doc, context }) => {
    // Download counters change on every download; they must not flush the page cache.
    if (!context?.skipRevalidate) bust(tags)
    return doc
  }

export const revalidateAfterDelete =
  (...tags: string[]): CollectionAfterDeleteHook =>
  ({ doc }) => {
    bust(tags)
    return doc
  }

export const revalidateGlobal =
  (...tags: string[]): GlobalAfterChangeHook =>
  ({ doc }) => {
    bust(tags)
    return doc
  }
