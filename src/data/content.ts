// IDKA Solutions - Content Data

export const company = {
  name: 'IDKA Solutions',
  tagline: 'Solusi Ide Kamu',
  description: 'Kami membantu UMKM, profesional, dan startup membangun website modern & aplikasi mobile (Android/iOS) yang fungsional dan siap mendukung pertumbuhan bisnis.',
  whatsapp: '6283136049987',
  email: 'idkasolutions@gmail.com',
  instagram: '@idkasolutions',
  position: 'Mitra digital terpercaya untuk kebutuhan website & aplikasi mobile bisnis Anda.',
};

export const stats = [
  { num: '7+', label: 'Proyek', labelAlt: 'Website & App Selesai' },
  { num: '4.9/5', label: 'Rating Klien', labelAlt: 'Rating Klien' },
  { num: '5', label: 'Anggota Tim', labelAlt: 'Anggota Tim' },
];

export const services = [
  {
    id: 'website-profil',
    icon: 'building',
    badge: 'Cocok untuk UMKM & Personal',
    title: 'Website Profil & Branding',
    description: 'Company profile, portofolio interaktif, personal brand, atau landing page profesional berkonversi tinggi.',
    tags: ['Landing Page', 'Company Profile', 'Portofolio', 'SEO Ready'],
    accent: 'purple',
  },
  {
    id: 'aplikasi-mobile',
    icon: 'smartphone',
    badge: 'Android & iOS',
    popular: true,
    title: 'Pengembangan Aplikasi Mobile',
    description: 'Aplikasi Android & iOS kustom (Flutter / React Native) untuk operasional bisnis, CRM, kasir/POS, katalog digital, atau MVP startup.',
    tags: ['Flutter / React Native', 'Android & iOS', 'Cross-Platform', 'API & Database', 'UI/UX Mobile'],
    accent: 'indigo',
  },
  {
    id: 'website-katalog',
    icon: 'shopping-bag',
    badge: 'Best Seller',
    popular: false,
    title: 'Website Katalog & Toko',
    description: 'Toko online modern dengan sistem katalog produk rapi, checkout via WhatsApp, dan integrasi Payment Link.',
    tags: ['Katalog Produk', 'Order via WhatsApp', 'Payment Link', 'Fast Load'],
    accent: 'purple',
  },
  {
    id: 'website-kustom',
    icon: 'cpu',
    badge: 'Skalabilitas Tinggi',
    title: 'Website & Sistem Kustom',
    description: 'Aplikasi web enterprise, portal klien, sistem informasi manajemen, atau fitur kompleks sesuai spesifikasi bisnis.',
    tags: ['Laravel / PHP', 'Dashboard Web', 'Custom API', 'Database'],
    accent: 'amber',
  },
  {
    id: 'maintenance',
    icon: 'shield-check',
    badge: 'Keamanan & Speed',
    title: 'Maintenance & Optimasi',
    description: 'Layanan pemeliharaan rutin, monitoring performa Google PageSpeed 90+, backup berkala, dan pembaruan sistem.',
    tags: ['PageSpeed 90+', 'Backup Berkala', 'Keamanan SSL', 'Update Konten'],
    accent: 'emerald',
  },
];

export const packages = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Untuk memulai kehadiran online',
    price: 'Mulai Rp 489.000',
    highlighted: false,
    features: [
      'Pengerjaan Cepat 3-5 Hari Kerja',
      '1 Halaman Landing Page',
      'Tombol WhatsApp Instant',
      'Profil Singkat & Katalog Produk',
      'Kontak & Google Maps Location',
      'Responsive / Mobile-Friendly',
      'SSL Keamanan Gratis (HTTPS)',
      'Garansi Bebas Bug 30 Hari',
      '3-5x Revisi Desain',
    ],
    cta: 'Pilih Starter',
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Untuk tampilan bisnis yang lebih lengkap',
    price: 'Mulai Rp 900.000',
    highlighted: true,
    features: [
      'Pengerjaan 7-10 Hari Kerja',
      '3-5 Halaman Lengkap (Beranda, Layanan, Portofolio)',
      'Galeri Karya / Produk',
      'Form Kontak Interaktif',
      'Optimasi SEO Dasar Google',
      'Responsive / Mobile-Friendly',
      'SSL Keamanan Gratis (HTTPS)',
      'Garansi Bebas Bug 30 Hari',
      '6-9x Revisi (Garansi Puas)',
    ],
    cta: 'Pilih Business',
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Untuk kebutuhan kustom dan pengembangan lanjutan',
    price: 'Mulai Rp 1.700.000',
    highlighted: false,
    features: [
      'Pengerjaan 14-21 Hari Kerja',
      '5-8 Halaman Kustom & Unik',
      'Desain Eksklusif Sesuai Brand',
      'CMS (Kelola Konten & Produk Mandiri)',
      'Katalog Produk & Analytics',
      'Optimasi Performa Speed 90+',
      'SSL Keamanan Gratis (HTTPS)',
      'Garansi Bebas Bug 30 Hari',
      'Revisi Desain Sampai Disetujui dalam Scope yang Disepakati',
      'Dukungan Peluncuran & Panduan',
    ],
    cta: 'Pilih Premium',
  },
];

export const mobileAppPackage = {
  id: 'mobile_app',
  name: 'Pengembangan Aplikasi Android',
  tagline: 'Solusi aplikasi Android kustom dengan Flutter & React Native untuk operasional bisnis, CRM, kasir/POS, katalog digital, hingga MVP startup.',
  price: 'Mulai Rp 1.189.000',
  badge: 'Android',
  features: [
    'Pengerjaan 2-4 Minggu',
    'Aplikasi Android (Flutter / React Native)',
    'Integrasi Database & API Backend',
    'Desain UI/UX Mobile Modern & Responsive',
    'Push Notification & Form/Katalog',
    'Bantuan Build APK & Publikasi Google Play',
    'SSL & Keamanan Database',
    'Garansi Bebas Bug 30 Hari',
    'Gratis 3-5x Revisi Desain & Fitur',
    'Dukungan & Pelatihan Penggunaan',
  ],
  cta: 'Konsultasi Mobile App',
};

export const maintenancePackages = [
  {
    name: 'Maintenance',
    price: 'Rp 150.000/bln',
    features: [
      'Update konten & produk',
      'Backup rutin & keamanan',
      'Pemantauan performa',
      'Perbaikan error ringan',
      'Laporan bulanan',
      'Konsultasi ringan',
    ],
  },
];

export const portfolio = [
  {
    id: 1,
    title: 'Pentagon Kontraktor',
    category: 'Company Profile',
    period: 'Feb - Mar 2026',
    screenshot: '/portfolio/pentagon-kontraktor.webp',
    url: 'https://pentagonkontraktor.netlify.app',
    description: 'Company profile untuk CV. Pentagon Konstruksindo, perusahaan konstruksi dan arsitektur.',
    longDescription: 'Website menampilkan layanan, portofolio, legalitas, dan halaman konsultasi. Dibangun dengan React JS, cepat dan responsif.',
    tech: ['React JS', 'Netlify'],
    tags: ['Company Profile', 'Konstruksi', 'Arsitektur'],
    color: '#f59e0b',
    icon: 'building',
  },
  {
    id: 2,
    title: 'Cidika Travel',
    category: 'Company Profile',
    period: 'Sep - Nov 2025',
    screenshot: '/portfolio/cidika-travel.webp',
    url: 'https://cidikatravel.com',
    description: 'Website agen travel CIDIKA untuk destinasi Banyuwangi dan Nusa Penida.',
    longDescription: 'Menampilkan destinasi, paket wisata, FAQ, dan kontak WhatsApp. Antarmuka bilingual. Dibangun dengan React JS dan Supabase.',
    tech: ['React JS', 'Supabase', 'PostgreSQL', 'Bilingual'],
    tags: ['Travel', 'Company Profile', 'Full Stack'],
    color: '#06b6d4',
    icon: 'building',
  },
  {
    id: 3,
    title: 'Nutri Bunga',
    category: 'Landing Page',
    period: 'Okt - Nov 2025',
    screenshot: '/portfolio/nutri-bunga.webp',
    url: 'https://nutribunga.netlify.app',
    description: 'Landing page untuk Nutri Bunga, brand madu premium bersertifikat BPOM dan Halal.',
    longDescription: 'Menampilkan produk unggulan, informasi brand, FAQ, dan pemesanan via WhatsApp. Selesai dalam 2 minggu.',
    tech: ['React JS', 'Netlify'],
    tags: ['Landing Page', 'UMKM', 'Produk Lokal'],
    color: '#f59e0b',
    icon: 'shopping-bag',
  },
  {
    id: 4,
    title: 'Imzaqi Store',
    category: 'Aplikasi E-Commerce',
    period: 'Jan - Feb 2026',
    screenshot: '/portfolio/imzaqi-store.webp?v=9',
    url: 'https://imzaqi.store',
    description: 'Platform e-commerce akun digital untuk pelajar Indonesia dengan pembayaran QRIS.',
    longDescription: 'Katalog 20+ produk, pencarian, dan alur pembelian singkat. Dilengkapi panel admin dan dukungan PWA.',
    tech: ['React 19', 'Supabase', 'Framer Motion', 'Gemini API', 'QRIS', 'PWA'],
    tags: ['E-Commerce', 'Full Stack', 'Pelajar'],
    color: '#5e17eb',
    icon: 'shopping-bag',
  },
  {
    id: 5,
    title: 'Jamu Sugih Waras',
    category: 'Full Stack Web App',
    period: 'Jul - Sep 2025',
    screenshot: '/portfolio/jamu-sugih-waras.webp',
    url: 'https://jamu-sugih-waras.netlify.app',
    description: 'Website untuk Rumah Rempah Sugih Waras, UMKM jamu tradisional dari Malang.',
    longDescription: 'Menampilkan katalog produk, testimoni, FAQ, pemesanan WhatsApp, dan panel admin.',
    tech: ['React JS', 'Supabase', 'PostgreSQL'],
    tags: ['Full Stack', 'UMKM', 'Herbal'],
    color: '#84cc16',
    icon: 'cpu',
  },
  {
    id: 6,
    title: 'Jakora',
    category: 'Landing Page',
    period: '2026',
    screenshot: '/portfolio/jakora.webp?v=5',
    url: 'https://jakora.netlify.app',
    description: 'Landing page untuk Jakora, brand pangan inovatif dari Padang.',
    longDescription: 'Menampilkan produk, testimoni, donasi, FAQ, dan live chat WhatsApp.',
    tech: ['React JS', 'Netlify'],
    tags: ['Landing Page', 'UMKM', 'Pangan'],
    color: '#22c55e',
    icon: 'shopping-bag',
  },
  {
    id: 7,
    title: 'Ngelamar App (v2.32.0)',
    category: 'Mobile App',
    period: 'Sep 2026',
    screenshot: '/ngelamar/ngelamar-promo-1.png?v=white',
    url: '/Ngelamar.apk',
    description: 'Tracker lamaran kerja pribadi: catat status, kalender seleksi, widget layar utama, dan data terenkripsi di HP. APK 23.5 MB untuk Android 64-bit.',
    longDescription: 'Catat cepat atau lengkap, impor tautan atau Excel, nilai tawaran gaji vs UMR, kalender rekrutmen yang bisa disinkron ke kalender HP, plus widget 4 ukuran. Data tetap di perangkat, cadangan Google opsional. Gratis, tanpa iklan. v2.32.0.',
    tech: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'Supabase', 'Firebase'],
    tags: ['Mobile App', 'Android', 'Career CRM', 'Offline First'],
    color: '#5e17eb',
    icon: 'smartphone',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Pak Dedi',
    role: 'Owner, CIDIKA Travel',
    business: 'cidikatravel.com',
    avatar: 'D',
    content: 'Website kami kini tampil lebih profesional. Banyak wisatawan langsung menghubungi. Tim IDKA responsif dan hasilnya sesuai kebutuhan.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Pak Rizal',
    role: 'Direktur, CV. Pentagon Konstruksindo',
    business: 'pentagonkontraktor.netlify.app',
    avatar: 'R',
    content: 'Company profile kami jauh lebih kredibel. Calon klien datang dengan kesan yang lebih baik. IDKA memahami kebutuhan kami.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Ibu Sari',
    role: 'Pemilik, Nutri Bunga',
    business: 'nutribunga.netlify.app',
    avatar: 'S',
    content: 'Selesai dalam dua minggu dan langsung bisa dipakai promosi. Tampilan bersih, cepat, dan memudahkan pelanggan menemukan produk kami.',
    rating: 5,
  },
];

export const teamMembers = [
  {
    id: 1,
    name: 'Ahmad Abror Rozaqi Fatoni',
    role: 'QA & Backup Full Stack Developer',
    description:
      'Menjaga kualitas produk, pengujian sistem end-to-end, serta mem-backup pengembangan fitur full stack.',
    photo: '/team/ahmad-abror-rozaqi-fatoni.webp?v=6',
  },
  {
    id: 2,
    name: "Fa'iz Abiyu Atha Fawas",
    role: 'Full Stack Laravel Developer',
    description:
      'Membangun web app & backend Laravel, integrasi database, API/form/CMS, hingga sistem siap production.',
    photo: '/team/faiz-abiyu-atha-fawas.webp?v=6',
  },
  {
    id: 3,
    name: 'Hana Sugianto',
    role: 'Full Stack Laravel / PHP Developer',
    description:
      'Mengembangkan arsitektur backend Laravel/PHP, manajemen database, dan integrasi API untuk solusi bisnis.',
    photo: '/team/hana-sugianto.webp?v=10',
  },
  {
    id: 4,
    name: 'Ervan Dwi Ardian',
    role: 'UI/UX Designer',
    description:
      'Merancang wireframe, antarmuka, dan pengalaman pengguna yang rapi serta mudah digunakan.',
    photo: '/team/ervan-dwi-ardian.webp?v=6',
  },
  {
    id: 5,
    name: 'Agta Fadjrin Aminullah',
    role: 'System Analyst',
    description:
      'Menganalisis kebutuhan sistem, merancang alur solusi, dan menyelaraskan brief klien dengan implementasi teknis.',
    photo: '/team/agta-fadjrin-aminullah.webp?v=6',
  },
];

/** Produk digital internal: coming soon */
export const products = [
  {
    id: 'dashboard-umkm',
    title: 'Dashboard UMKM',
    tagline: 'Pantau penjualan, stok, dan performa bisnis dalam satu layar.',
    status: 'Coming Soon',
    icon: 'cpu',
    accent: 'blue',
  },
  {
    id: 'ngelamar',
    title: 'Ngelamar App',
    tagline: 'Catat dan pantau lamaran kerja di HP: status lengkap, kalender seleksi, widget layar utama, penilai gaji UMR, dan data terenkripsi yang tetap bisa dibuka tanpa internet.',
    status: 'Rilis v2.32.0 (Siap Diunduh)',
    icon: 'smartphone',
    accent: 'emerald',
    downloadUrl: '/Ngelamar.apk',
    version: 'v2.32.0',
    fileSize: '23.5 MB',
    downloadName: 'Ngelamar.apk',
  },
];

export const techStack = [
  { name: 'React', category: 'frontend', icon: 'code' },
  { name: 'Laravel', category: 'backend', icon: 'cpu' },
  { name: 'Flutter', category: 'mobile', icon: 'smartphone' },
  { name: 'React Native', category: 'mobile', icon: 'smartphone' },
  { name: 'TypeScript', category: 'frontend', icon: 'code' },
  { name: 'Supabase', category: 'backend', icon: 'cpu' },
  { name: 'Firebase', category: 'backend', icon: 'cpu' },
  { name: 'Figma', category: 'design', icon: 'building' },
  { name: 'Netlify', category: 'deploy', icon: 'shield-check' },
];

export const workValues = [
  {
    icon: 'check',
    title: 'Proses Sederhana',
    description: 'Alur kerja jelas. Anda siapkan materi, kami tangani pengerjaan.',
  },
  {
    icon: 'handshake',
    title: 'Transparan',
    description: 'Harga, revisi, dan tahapan kerja disampaikan di awal.',
  },
  {
    icon: 'zap',
    title: 'Respons Cepat',
    description: 'Komunikasi dibalas pada jam kerja agar progress tetap jalan.',
  },
  {
    icon: 'target',
    title: 'Berorientasi Hasil',
    description: 'Website & aplikasi mobile dirancang untuk mendukung kredibilitas dan konversi bisnis.',
  },
];

export const businessFlow = [
  { step: 1, label: 'Ceritakan Kebutuhan', icon: 'chat', description: 'Hubungi kami via WhatsApp, form, atau Instagram. Konsultasi pertama gratis.' },
  { step: 2, label: 'Kami Kerjakan', icon: 'code', description: 'Kami desain, bangun, dan revisi website atau aplikasi mobile sesuai kebutuhan bisnis kamu.' },
  { step: 3, label: 'Website & App Live', icon: 'rocket', description: 'Domain & aplikasi aktif, bisnis siap tampil profesional dan berkembang.' },
];

export const faq = [
  {
    question: 'Apakah IDKA Solutions melayani pembuatan Aplikasi Mobile?',
    answer: 'Ya! Fokus utama kami adalah aplikasi Android kustom (Flutter / React Native) untuk operasional bisnis, CRM, kasir/POS, katalog digital, hingga MVP startup, dengan opsi versi iOS sesuai kebutuhan proyek.',
  },
  {
    question: 'Berapa lama pengerjaan website & aplikasi mobile?',
    answer: 'Website Starter 3-5 hari kerja, Business 7-10 hari kerja, Premium 14-21 hari kerja. Untuk Aplikasi Android berkisar 2-4 minggu tergantung kompleksitas fitur.',
  },
  {
    question: 'Berapa kali revisi?',
    answer: 'Starter 3-5x revisi desain, Business 6-9x revisi, Aplikasi Android 3-5x revisi desain & fitur, dan Premium sampai disetujui dalam scope yang disepakati. Revisi di luar scope disepakati terpisah.',
  },
  {
    question: 'Apakah konten harus disiapkan sendiri?',
    answer: 'Sebaiknya ya. Kami bisa bantu copywriting dasar dan pemilihan visual jika diperlukan.',
  },
  {
    question: 'Bagaimana sistem pembayarannya?',
    answer: 'DP 50% sebelum pengerjaan, pelunasan 50% sebelum go-live / rilis. Via transfer bank, QRIS, atau e-wallet.',
  },
  {
    question: 'Bagaimana dengan domain, hosting, dan akun Play Store / App Store?',
    answer: 'Kami bantu proses penyiapan dan publikasi APK / Play Store. Biaya server, domain, dan lisensi developer terpisah.',
  },
  {
    question: 'Apakah ada dukungan setelah live / rilis?',
    answer: 'Ya. Tersedia paket maintenance bulanan untuk pemeliharaan rutin, perbaikan bug, dan update performa.',
  },
];
