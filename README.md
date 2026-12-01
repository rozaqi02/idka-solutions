# IDKA Solutions — Company Website

Website company profile **IDKA Solutions**: jasa pembuatan website profesional untuk UMKM, freelancer, kreator, dan startup di Indonesia.

**Live:** https://idka-solutions.web.id

## Stack

- React 19 + TypeScript
- Vite 8
- React Router 6
- Oxlint
- Deploy: Vercel (HTML prerender + React)

## Scripts

| Command | Deskripsi |
|---------|-----------|
| `npm run dev` | Dev server lokal |
| `npm run build` | Typecheck + production build + prerender HTML per halaman ke `dist/` |
| `npm run preview` | Preview build production |
| `npm run lint` | Jalankan Oxlint |
| `npm run typecheck` | TypeScript project references check |
| `npm run images:screenshot` | Screenshot portofolio (butuh Puppeteer) |
| `npm run images:compress` | Konversi PNG → WebP (`--delete-png` opsional) |

## Struktur

```
src/
  components/   # Navbar, Footer, WA button, form helpers
  data/         # content.ts — copy, paket, portofolio, FAQ
  hooks/        # usePageTitle, useScrollReveal, useToast
  pages/        # Home, Layanan, Portofolio, Tentang, Kontak, 404
  styles/       # variables + global CSS
public/         # logo, robots.txt, sitemap, portfolio images
scripts/        # screenshot & image compress utilities
```

## Edit konten

Semua copywriting, paket harga, portofolio, dan kontak ada di:

```
src/data/content.ts
```

Update nomor WhatsApp, email, Instagram di objek `company`.

## SEO & domain

Canonical, Open Graph, Twitter, `robots.txt`, dan `sitemap.xml` saat ini mengarah ke:

`https://idka-solutions.web.id`

Saat pindah ke domain custom, update:

1. `index.html` (canonical, og:url, og:image, JSON-LD)
2. `src/hooks/usePageTitle.ts` → konstanta `SITE_URL`
3. `vite.config.ts` → konstanta `SITE_URL` untuk HTML setiap halaman
4. `public/robots.txt` dan `public/sitemap.xml`
5. `scripts/check-seo.mjs` dan dokumentasi domain
6. Jika domain lama masih dikelola, atur redirect permanen ke domain baru

Panduan deploy dan Google Search Console: [docs/seo.md](docs/seo.md).

## Netlify Forms

Form brief klien (`name="brief-klien"`) masih memiliki markup registrasi Netlify dari hosting sebelumnya. Submit utama via WhatsApp; Netlify Forms tidak diproses otomatis oleh Vercel.

## Deploy

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Dikonfigurasi di `vercel.json` (`cleanUrls`). Push ke production branch
repository yang terhubung untuk menerbitkan perubahan melalui Vercel.
Konfigurasi `netlify.toml` adalah konfigurasi hosting sebelumnya.
