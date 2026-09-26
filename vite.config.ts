import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SITE_URL = 'https://idkasolutions.netlify.app'

const routeMetadata = [
  {
    path: '404',
    title: 'Halaman Tidak Ditemukan | IDKA Solutions',
    description: 'Halaman tidak ditemukan. Jelajahi layanan dan portofolio IDKA Solutions.',
    robots: 'noindex, follow',
  },
  {
    path: 'layanan',
    title: 'Jasa Pembuatan Website & Aplikasi Mobile | IDKA Solutions',
    description: 'Pilih layanan website bisnis, landing page, toko online, sistem kustom, aplikasi mobile, dan maintenance dari IDKA Solutions.',
  },
  {
    path: 'produk',
    title: 'Produk Digital IDKA Solutions',
    description: 'Temukan produk digital buatan IDKA Solutions untuk membantu produktivitas dan operasional pengguna Indonesia.',
  },
  {
    path: 'portofolio',
    title: 'Portofolio Website & Aplikasi | IDKA Solutions',
    description: 'Lihat website, landing page, toko online, sistem, dan aplikasi mobile yang telah dikerjakan IDKA Solutions.',
  },
  {
    path: 'tentang',
    title: 'Tentang Tim IDKA Solutions',
    description: 'Kenali tim, cara kerja, dan nilai IDKA Solutions dalam membangun website serta aplikasi mobile untuk bisnis.',
  },
  {
    path: 'kontak',
    title: 'Konsultasi Proyek | IDKA Solutions',
    description: 'Ceritakan kebutuhan website atau aplikasi mobile Anda melalui brief proyek IDKA Solutions.',
  },
  {
    path: 'ig-posts',
    title: 'Preview Konten Instagram | IDKA Solutions',
    description: 'Halaman preview internal materi Instagram IDKA Solutions.',
    robots: 'noindex, nofollow',
  },
]

function escapeAttribute(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function writeRouteMetadataShells(outputDir: string) {
  const template = readFileSync(resolve(outputDir, 'index.html'), 'utf8')

  for (const route of routeMetadata) {
    const url = `${SITE_URL}/${route.path}`
    const title = escapeAttribute(route.title)
    const description = escapeAttribute(route.description)
    const robots = route.robots ?? 'index, follow'
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />`)
      .replace(/<meta name="robots" content="[^"]*" \/>/, `<meta name="robots" content="${robots}" />`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${description}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${description}" />`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)

    const routeDir = resolve(outputDir, route.path)
    mkdirSync(routeDir, { recursive: true })
    writeFileSync(resolve(routeDir, 'index.html'), html)
  }
}

function trimDeploymentAssets() {
  return {
    name: 'trim-deployment-assets',
    apply: 'build' as const,
    closeBundle() {
      const outputDir = resolve(process.cwd(), 'dist')
      writeRouteMetadataShells(outputDir)

      // These are authoring files or duplicate downloads. Keep their source files
      // in public/, but do not ship them in the production website artifact.
      for (const relativePath of ['marketing', 'downloads']) {
        const target = resolve(outputDir, relativePath)
        if (existsSync(target)) rmSync(target, { recursive: true, force: true })
      }

      // The site references WebP versions. Remove only PNG files that have an
      // exact WebP sibling, preserving unique screenshots and fallback assets.
      for (const relativeDir of ['team', 'portfolio']) {
        const targetDir = resolve(outputDir, relativeDir)
        if (!existsSync(targetDir)) continue
        const names = new Set(readdirSync(targetDir))
        for (const name of names) {
          if (!name.toLowerCase().endsWith('.png')) continue
          const webpName = name.replace(/\.png$/i, '.webp')
          if (names.has(webpName)) rmSync(resolve(targetDir, name), { force: true })
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  build: { manifest: true },
  plugins: [react(), trimDeploymentAssets()],
})
