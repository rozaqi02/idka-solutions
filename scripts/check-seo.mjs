import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'

const titles = new Set()
for (const route of ['', 'layanan', 'produk', 'portofolio', 'tentang', 'kontak']) {
  const html = await readFile(`dist/${route ? `${route}/` : ''}index.html`, 'utf8')
  const title = html.match(/<title>(.*?)<\/title>/)?.[1]
  assert(title && !titles.has(title), `Missing or duplicate title: /${route}`)
  titles.add(title)
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `Expected one rendered H1: /${route}`)
  assert(!html.includes('<div id="root"></div>'), `Empty React shell: /${route}`)
  assert(html.includes(`rel="canonical" href="https://idka-solutions.web.id/${route}"`))
  assert(!html.includes('https://idkasolutions.netlify.app'), `Old domain in SEO HTML: /${route}`)
  assert(html.includes('name="robots" content="index, follow"'))
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(json)
  }
  for (const [, css] of html.matchAll(/href="(\/assets\/[^"\s]+\.css)"/g)) {
    await access(`dist${css}`)
  }
  console.log(`SEO HTML OK: /${route}`)
}
const notFound = await readFile('dist/404.html', 'utf8')
assert(notFound.includes('noindex, follow'))
assert(notFound.includes('Halaman Tidak Ditemukan'))
const internal = await readFile('dist/ig-posts/index.html', 'utf8')
assert(internal.includes('noindex, nofollow'))
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
assert.equal((sitemap.match(/<loc>/g) ?? []).length, 6)
for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  assert.equal(new URL(url).origin, 'https://idka-solutions.web.id', `Wrong sitemap domain: ${url}`)
}
assert(!sitemap.includes('/404') && !sitemap.includes('/ig-posts'))
const robots = await readFile('dist/robots.txt', 'utf8')
assert(robots.includes('Sitemap: https://idka-solutions.web.id/sitemap.xml'))
console.log('404, internal preview, sitemap, and robots.txt OK')
