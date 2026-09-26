# SEO IDKA Solutions

Domain utama dalam konfigurasi: https://idkasolutions.netlify.app.
Target utama: jasa pembuatan website untuk UMKM; layanan pendukung meliputi
landing page, company profile, toko online, dan aplikasi mobile.

## Build dan publikasi

1. Jalankan `npm run build` dan `npm run check:seo`.
2. Publikasikan seluruh folder `dist` melalui konfigurasi hosting proyek.
   HTML enam halaman utama sudah berisi konten yang sama dengan UI React.
   Build juga menghasilkan `404.html`; URL yang tidak ada harus mendapat status 404.
3. Cek beranda, `/layanan`, `/sitemap.xml`, `/robots.txt`, dan URL yang tidak ada
   di domain produksi setelah deploy. Jangan hanya memeriksa server dev Vite.
4. Jika berpindah domain, ubah URL di `index.html`, `vite.config.ts`,
   `src/hooks/usePageTitle.ts`, `public/robots.txt`, `public/sitemap.xml`, dan
   `scripts/check-seo.mjs`. Atur redirect 301 dari domain lama ke domain baru.

## Setelah situs dipublikasikan

- Verifikasi kepemilikan situs di Google Search Console. Gunakan URL-prefix
  untuk subdomain Netlify, lalu pilih metode verifikasi yang bisa dipasang
  pada situs. Token verifikasi harus berasal dari akun pemilik situs.
- Kirim `https://idkasolutions.netlify.app/sitemap.xml` pada menu Sitemaps.
- Inspeksi URL beranda dan layanan, cek hasil pengujian URL aktif,
  lalu minta pengindeksan jika tersedia.
- Pantau laporan pengindeksan dan Performance: kueri, tayangan, klik, dan
  halaman yang menghasilkan pertanyaan calon klien. Jangan menganggap
  pengiriman sitemap menjamin pengindeksan atau peringkat pertama.
- Tambahkan studi kasus berdasarkan proyek nyata: kebutuhan klien,
  fitur yang dibuat, gambar hasil, dan hasil terukur hanya jika ada buktinya.

Referensi resmi:
- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- https://support.google.com/webmasters/answer/9008080
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap

Prerender berjalan saat build menggunakan React di Node, tanpa Chromium atau
layanan prerender eksternal. Browser tetap menjalankan React untuk interaksi
dan preferensi bahasa. HTML awal menggunakan bahasa Indonesia. Halaman
bahasa Inggris belum memiliki URL tersendiri, sehingga tidak dideklarasikan
sebagai halaman alternatif hreflang.
