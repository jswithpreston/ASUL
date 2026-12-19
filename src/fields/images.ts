import type { Field } from 'payload'
import manifest from '@/media.json'

const assets = (manifest as { assets: Record<string, { status?: string }> }).assets

/**
 * Reference to an image by its image-engine asset id (the 82 ASUL photos in media.json).
 * Rendered with <Picture manifest image={id}>. Placeholder status comes from the manifest.
 */
export const assetImageField = (name = 'image', label = 'Image', required = false): Field => ({
  name,
  label,
  type: 'text',
  required,
  admin: { description: 'Image-engine asset id, e.g. graduation-graduates-under-tents-6913' },
  validate: (val: string | null | undefined) => (!val || assets[val] ? true : `Unknown image id "${val}"`),
})
