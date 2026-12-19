import type { Metadata } from 'next'
import { Picture } from 'image-engine/react'
import { PageHero } from '@/components/ui/PageHero'
import { getGallery, getPage } from '@/lib/content'
import { fullImageUrl as fullUrl, media } from '@/lib/media'
import styles from './gallery.module.css'

export const metadata: Metadata = { title: 'Gallery', description: 'Photos from All Saints University Lango: campus, graduation and events.', alternates: { canonical: '/gallery' } }

export default async function GalleryPage() {
  const [items, page] = await Promise.all([getGallery(), getPage('gallery')])
  return (
    <>
      <PageHero crumbs={[{ href: '/', label: 'Home' }, { label: 'Gallery' }]} title="Gallery" lead={page?.intro ?? 'Photos from campus and ceremonies.'} />
      <div className="w sec">
        <ul className={styles.grid}>
          {items.filter((g) => media.assets[g.image]).map((g, i) => (
            <li key={g.id}>
              <a href={fullUrl(g.image)} target="_blank" rel="noopener noreferrer" aria-label={`${g.caption} (opens the full photo)`}>
                <Picture manifest={media} image={g.image} slot="galleryThumb" priority={i === 0} alt={g.alt || undefined} />
                <span className={styles.cap}>{g.caption}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
