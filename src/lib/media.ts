import type { Manifest } from 'image-engine'
import raw from '@/media.json'

/** Manifest produced by `image-engine build`. */
export const media = raw as unknown as Manifest

/** Largest JPEG variant up to `maxWidth` px, as a plain URL (gallery full view, Open Graph images). */
export function fullImageUrl(id: string, maxWidth = 1440): string | undefined {
  const jpegs = media.assets[id]?.variants.filter((v) => v.format === 'jpeg' && v.width <= maxWidth) ?? []
  return [...jpegs].sort((a, b) => b.width - a.width)[0]?.url
}
