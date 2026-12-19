import type { Manifest } from 'image-engine'
import raw from '@/media.json'

/** Manifest produced by `image-engine build`. */
export const media = raw as unknown as Manifest
