# SEO IDKA Solutions

Domain utama dalam konfigurasi: https://idka-solutions.web.id.
Hosting produksi: Vercel.
Target utama: jasa pembuatan website untuk UMKM; layanan pendukung meliputi
landing page, company profile, toko online, dan aplikasi mobile.

## Build dan publikasi

1. Jalankan `npm run build` dan `npm run check:seo`.
2. Di Vercel, gunakan framework preset Vite, Build Command `npm run build`,
   dan Output Directory `dist`. Jika terhubung ke GitHub, commit dan push
   perubahan ke production branch yang dikonfigurasi di Vercel.
   Tunggu deployment Production berhasil; redeploy commit lama tidak
   menyertakan perubahan yang masih hanya ada di komputer lokal.
   HTML enam halaman utama sudah berisi konten yang sama dengan UI React.
   Build juga menghasilkan `404.html`; URL yang tidak ada harus mendapat status 404.
3. Cek beranda, `/layanan`, `/sitemap.xml`, `/robots.txt`, dan URL yang tidak ada
   di domain produksi setelah deploy. Jangan hanya memeriksa server dev Vite.
4. Jika berpindah domain, ubah URL di `index.html`, `vite.config.ts`,
   `src/hooks/usePageTitle.ts`, `public/robots.txt`, `public/sitemap.xml`, dan
   `scripts/check-seo.mjs`. Jika domain lama masih dikelola dan melayani situs
   yang sama, atur redirect permanen dari domain lama ke domain baru.

## Setelah situs dipublikasikan

- Buka https://search.google.com/search-console dan tambahkan properti
  Domain `idka-solutions.web.id` (tanpa `https://` atau path). Salin TXT
  verifikasi Google ke penyedia yang mengelola DNS domain, lalu verifikasi.
  Hosting Vercel tidak otomatis berarti DNS domain dikelola Vercel.
  Alternatifnya, gunakan properti URL-prefix `https://idka-solutions.web.id/`
  dan metode verifikasi file HTML atau tag HTML. Token verifikasi harus
  berasal dari akun pemilik situs.
- Kirim `https://idka-solutions.web.id/sitemap.xml` pada menu Sitemaps.
- Inspeksi URL beranda dan layanan, cek hasil pengujian URL aktif,
  lalu minta pengindeksan jika tersedia. Periksa canonical yang dideklarasikan
  dan yang dipilih Google; keduanya diharapkan menunjuk domain baru.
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
