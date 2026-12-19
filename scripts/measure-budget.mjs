// Measures what visitors download, the way Cloudflare serves it (brotli).
// Reads the prerendered HTML from `next build`, collects the scripts a modern browser runs
// (skips `nomodule` polyfills), CSS and fonts, and fails if a budget is exceeded.
import { readFileSync, existsSync } from 'node:fs'
import { brotliCompressSync, gzipSync } from 'node:zlib'

const BUDGET = { js: 130_000, font: 70_000, page: 500_000, home: 700_000 }
const pages = { '/': '.next/server/app/index.html', '/programmes': '.next/server/app/programmes.html' }
const kb = (n) => `${(n / 1000).toFixed(1)} KB`
let failed = false

for (const [route, file] of Object.entries(pages)) {
  if (!existsSync(file)) { console.log(`${route}: ${file} missing (page is not static)`); failed = true; continue }
  const html = readFileSync(file, 'utf8')
  const tags = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"[^>]*>/g)].filter((m) => !/noModule/i.test(m[0]))
  const css = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1])
  const fonts = [...html.matchAll(/<link[^>]*>/g)]
    .filter((m) => /as="font"/.test(m[0]))
    .map((m) => /href="([^"]+)"/.exec(m[0])?.[1])
    .filter(Boolean)
  const read = (u) => readFileSync('.next' + u.replace(/^\/_next/, '').split('?')[0])
  const size = (urls, fn) => [...new Set(urls)].reduce((a, u) => a + fn(read(u)), 0)
  const jsUrls = tags.map((m) => m[1])
  const js = size(jsUrls, (b) => brotliCompressSync(b).length)
  const jsGz = size(jsUrls, (b) => gzipSync(b, { level: 9 }).length)
  const cssB = size(css, (b) => brotliCompressSync(b).length)
  const font = size(fonts, (b) => b.length)
  const limit = route === '/' ? BUDGET.home : BUDGET.page
  const ok = js <= BUDGET.js && font <= BUDGET.font
  if (!ok) failed = true
  console.log(`${route}  JS ${kb(js)} brotli (${kb(jsGz)} gzip, budget ${kb(BUDGET.js)})  CSS ${kb(cssB)}  fonts ${kb(font)}  HTML ${kb(brotliCompressSync(Buffer.from(html)).length)}  ${ok ? 'OK' : 'OVER BUDGET'}  (page limit ${kb(limit)} incl. images)`)
}
process.exit(failed ? 1 : 0)
