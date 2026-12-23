import type { Site } from '@/lib/site'

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')).replace(/\/$/, '')
/** Only a production deployment may be indexed; staging and previews stay out of search engines. */
export const INDEXABLE = process.env.ASUL_ENV === 'production'

/** Meta descriptions under ~90 characters read poorly in search results; add a short tail so they never ship as a fragment. */
export function describe(text: string | null | undefined, tail: string): string | undefined {
  const t = text?.trim()
  if (!t) return undefined
  if (t.length >= 90) return t
  return `${t.replace(/[.\s]+$/, '')}. ${tail}`
}

/** BreadcrumbList JSON-LD from the visible breadcrumb trail. The current page (no href) is the last item. */
export function breadcrumbLd(crumbs: Array<{ href?: string; label: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href && { item: `${SITE_URL}${c.href === '/' ? '' : c.href}` }),
    })),
  }
}

/** JSON-LD for the university. Unverified facts (phones, email) are left out on purpose. */
export function universityLd(site: Site, logo?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: site.name,
    alternateName: site.shortName,
    url: SITE_URL,
    ...(logo && { logo: `${SITE_URL}${logo}` }),
    slogan: site.motto,
    address: { '@type': 'PostalAddress', streetAddress: site.address, addressLocality: 'Lira', addressCountry: 'UG' },
    ...(site.phoneMain.verified && { telephone: site.phoneMain.value }),
    ...(site.admissionsEmail.verified && site.admissionsEmail.value && { email: site.admissionsEmail.value }),
  }
}

export function courseLd(site: Site, p: { name: string; slug: string; level: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: p.name,
    description: p.description,
    url: `${SITE_URL}/programmes/${p.slug}`,
    educationalLevel: p.level,
    provider: { '@type': 'CollegeOrUniversity', name: site.name, url: SITE_URL },
  }
}
