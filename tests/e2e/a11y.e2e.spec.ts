import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// One URL per template. Needs the seeded sample content (pnpm seed).
const pages = [
  '/',
  '/programmes',
  '/programmes?level=degree',
  '/programmes/master-of-education',
  '/faculties',
  '/faculties/education',
  '/admissions',
  '/fees',
  '/downloads',
  '/gallery',
  '/contact',
  '/privacy',
  '/this-page-does-not-exist',
]

for (const path of pages) {
  test(`axe WCAG 2.2 AA: ${path}`, async ({ page }) => {
    await page.goto(path)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([])
  })
}

test('main menu opens with the keyboard and Escape closes it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const trigger = page.getByRole('button', { name: /programmes/i }).first()
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await expect(trigger).toBeFocused()
})

test('contact form is labelled and works without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('/contact')
  await page.getByLabel('Your name').fill('E2E Tester')
  await page.getByLabel('Email').fill('e2e@example.com')
  await page.getByLabel('Subject').fill('E2E check')
  await page.getByLabel('Message').fill('This enquiry comes from the automated test.')
  await page.getByRole('button', { name: /send enquiry/i }).click()
  await expect(page).toHaveURL(/\/contact\/thanks$/)
  await ctx.close()
})
