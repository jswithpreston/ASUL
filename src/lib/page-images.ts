/**
 * Photos for inner-page headers when a page has none of its own. Only photos in the committed
 * preview pack, so they also show on the Vercel preview. Swap for approved photos later.
 */
const BY_TITLE: Record<string, string> = {
  about: 'campus-building-entrance-6927',
  admissions: 'events-classroom-session-8760',
  contact: 'campus-pathway-gardens-6925',
  faculties: 'campus-pathway-6924',
  gallery: 'graduation-cultural-dancers-6872',
  programmes: 'events-classroom-presentation-8762',
  fees: 'events-boardroom-meeting-6051',
}

const POOL = [
  'campus-building-entrance-6927',
  'events-classroom-session-8760',
  'graduation-graduates-under-tents-6913',
  'campus-pathway-gardens-6925',
  'events-classroom-presentation-8762',
  'graduation-celebration-red-carpet-6885b',
]

export function pageImageFor(title: string): string {
  const key = title.trim().toLowerCase()
  const hit = Object.entries(BY_TITLE).find(([k]) => key === k || key.startsWith(`${k} `))
  if (hit) return hit[1]
  let h = 0
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return POOL[h % POOL.length]!
}
