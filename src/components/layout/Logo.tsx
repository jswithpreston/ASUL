import Image from 'next/image'

/**
 * The ONE place the crest is referenced. ASUL's vector logo (without the
 * orange ring) is still pending: until it arrives this is a temporary crop.
 * To swap: replace public/brand/crest.webp (or point `src` at an SVG).
 */
export const LOGO = { src: '/brand/crest.webp', alt: 'ASUL crest' }

export function Logo({ size = 54 }: { size?: number }) {
  return <Image src={LOGO.src} alt="" width={size} height={size} priority style={{ objectFit: 'contain' }} />
}
