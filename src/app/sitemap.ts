import type { MetadataRoute } from 'next'
import { getFaculties, getPageSlugs, getProgrammeIndex } from '@/lib/content'
import { SITE_URL } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programmes, faculties, pages] = await Promise.all([getProgrammeIndex(), getFaculties(), getPageSlugs()])
  const fixed = ['', '/programmes', '/faculties', '/admissions', '/contact', '/gallery']
  const urls = [
    ...fixed,
    ...pages.filter((s) => !['admissions', 'contact', 'gallery'].includes(s)).map((s) => `/${s}`),
    ...faculties.map((f) => `/faculties/${f.slug}`),
    ...programmes.map((p) => `/programmes/${p.slug}`),
  ]
  return urls.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: 'monthly', priority: path === '' ? 1 : path.split('/').length > 2 ? 0.6 : 0.8 }))
}
