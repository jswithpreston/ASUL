import { media } from '@/lib/media'

/** Boroboro photos from John Otim's essay (permission confirmed by ASUL). Source files are 1024 px wide: never display them wider than ~1024 CSS px. */
export const BOROBORO = {
  blocks: 'boroboro-blocks-before-rain',
  playfield: 'boroboro-playfield-football',
  pupils: 'boroboro-primary-pupils',
} as const

/** The photos are panoramas (about 2.2:1), so the slot keeps each photo's own ratio instead of cropping to a card shape. */
export function boroboroSlot(id: string, sizes: string) {
  const a = media.assets[id]
  return { aspect: a ? a.width / a.height : 2.2, sizes, fit: 'cover' as const }
}
