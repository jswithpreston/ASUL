/**
 * Single source of truth for the ASUL design tokens.
 * These are PROPOSED values until ASUL sends official brand codes:
 * change a colour here and the whole site follows (see tokensCss()).
 */
export const colors = {
  bg: '#FFFFFF',
  green: '#236B45',
  greenDeep: '#174B32',
  purple: '#45236A',
  purpleDark: '#2F174A',
  orange: '#F28C28',
  orangeDark: '#E0701A',
  orangeText: '#9A4A0B',
  orangeLight: '#FFC48A',
  ink: '#24212A',
  muted: '#68636F',
  line: '#E6E1E9',
  // Tints: tags and hover only, never section fills
  tintGreenHover: '#F3FAF5',
  tintOrangeTag: '#FFEBD8',
  tintPurpleTag: '#EEE6F6',
  tintGreenTag: '#DDEFE3',
} as const

export const layout = {
  maxWidth: '1240px',
  gutter: '20px',
  headerHeight: '76px',
  mobileBreakpoint: '1020px',
} as const

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

/** CSS custom properties for :root, generated from the tokens above. */
export function tokensCss(): string {
  const vars = Object.entries(colors)
    .map(([k, v]) => `--${kebab(k)}:${v}`)
    .join(';')
  const lay = Object.entries(layout)
    .map(([k, v]) => `--${kebab(k)}:${v}`)
    .join(';')
  return `:root{color-scheme:light;${vars};${lay}}`
}
