import { createServer } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'

const routes = {
  '': 'Home', layanan: 'Layanan', produk: 'Produk', portofolio: 'Portofolio',
  tentang: 'TentangKami', kontak: 'Kontak',
  '404': 'NotFound',
}
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const { render } = await server.ssrLoadModule('/scripts/render.tsx')
  for (const [route, page] of Object.entries(routes)) {
    const path = `dist/${route ? `${route}/` : ''}index.html`
    let html = await readFile(path, 'utf8')
    const markup = await render(`/${route}`)
    if (!markup.includes('<h1') || !markup.includes('main-content')) {
      throw new Error(`Missing rendered content on /${route}`)
    }
    const styles = new Set()
    const seen = new Set()
    function collectStyles(key) {
      if (seen.has(key)) return
      seen.add(key)
      const chunk = manifest[key]
      for (const css of chunk?.css ?? []) styles.add(css)
      for (const dependency of chunk?.imports ?? []) collectStyles(dependency)
    }
    collectStyles(`src/pages/${page}.tsx`)
    const links = [...styles].filter((css) => !html.includes(`/${css}`))
      .map((css) => `<link rel="stylesheet" href="/${css}">`).join('\n')
    html = html.replace('</head>', `${links}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
    await writeFile(path, html)
    if (route === '404') await writeFile('dist/404.html', html)
    console.log(`Prerendered /${route}`)
  }
} finally {
  await server.close()
}
