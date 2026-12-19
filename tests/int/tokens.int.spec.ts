import { describe, expect, it } from 'vitest'
import { colors, tokensCss } from '@/lib/tokens'

describe('design tokens', () => {
  it('forces light colour scheme and emits every colour as a custom property', () => {
    const css = tokensCss()
    expect(css).toContain('color-scheme:light')
    expect(css).toContain(`--green:${colors.green}`)
    expect(css).toContain(`--purple-dark:${colors.purpleDark}`)
    expect(css).toContain(`--orange-text:${colors.orangeText}`)
  })
  it('keeps white as the only background', () => {
    expect(colors.bg).toBe('#FFFFFF')
  })
})
