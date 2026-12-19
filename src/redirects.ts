/** Permanent redirects for likely old-site URLs and renamed pages. Extend once ASUL supplies the old sitemap. */
export const redirects = [
  { source: '/about-us', destination: '/about' },
  { source: '/about/governance', destination: '/governance' },
  { source: '/apply', destination: '/admissions' },
  { source: '/contact-us', destination: '/contact' },
  { source: '/programs', destination: '/programmes' },
  { source: '/programs/:slug', destination: '/programmes/:slug' },
  { source: '/courses', destination: '/programmes' },
  { source: '/faculty', destination: '/faculties' },
  { source: '/photo-gallery', destination: '/gallery' },
].map((r) => ({ ...r, permanent: true as const }))
