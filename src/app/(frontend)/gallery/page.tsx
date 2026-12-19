import type { Metadata } from 'next'
import { Picture } from 'image-engine/react'
import { PageHero } from '@/components/ui/PageHero'
import { getGallery, getPage } from '@/lib/content'
import { media } from '@/lib/media'
import styles from './gallery.module.css'

export const metadata: Metadata = { title: 'Gallery', description: 'Photos from All Saints University Lango: campus, graduation and events.', alternates: { canonical: '/gallery' } }

/** Largest variant at or below 1440 px, as a plain JPEG link: tap a thumbnail to see the full image (no lightbox JS). */
function fullUrl(id: string) {
  const entry = media.assets[id]
  const jpegs = entry?.variants.filter((v) => v.format === 'jpeg' && v.width <= 1440) ?? []
  return jpegs.sort((a, b) => b.width - a.width)[0]?.url
}

export default async function GalleryPage() {
  const [items, page] = await Promise.all([getGallery(), getPage('gallery')])
  return (
    <>
      <PageHero crumbs={[{ href: '/', label: 'Home' }, { label: 'Gallery' }]} title="Gallery" lead={page?.intro ?? 'Photos from campus and ceremonies.'} />
      <div className="w sec">
        <ul className={styles.grid}>
          {items.filter((g) => media.assets[g.image]).map((g) => (
            <li key={g.id}>
              <a href={fullUrl(g.image)} target="_blank" rel="noopener noreferrer" aria-label={`${g.caption} (opens the full photo)`}>
                <Picture manifest={media} image={g.image} slot="galleryThumb" alt={g.alt || undefined} />
                <span className={styles.cap}>{g.caption}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
