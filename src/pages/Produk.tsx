import { NavLink } from 'react-router-dom'
import { company } from '../data/content'
import { useLanguage } from '../context/languageContextState'
import { getT } from '../data/translations'
import { getLocalizedProducts } from '../data/getLocalizedData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useHeroEnter } from '../hooks/useHeroEnter'
import { usePageTitle } from '../hooks/usePageTitle'
import WordReveal from '../components/WordReveal'
import ScribbleUnderline from '../components/ScribbleUnderline'
import ContinuousLineArt from '../components/ContinuousLineArt'
import HandDrawnBadge from '../components/HandDrawnBadge'
import NgelamarSpotlight from '../components/NgelamarSpotlight'
import './Produk.css'

type NgelamarSpec = { label: string; value: string }
type NgelamarDetail = {
  featuresTitle: string
  features: string[]
  specsTitle: string
  specs: NgelamarSpec[]
}

const NGELAMAR_DETAIL: Record<'id' | 'en', NgelamarDetail> = {
  id: {
    featuresTitle: 'Yang ada di aplikasinya',
    features: [
      'Catat lamaran cepat atau lengkap, dengan status dari tersimpan, draft, dikirim, tes, interview, offering, sampai diterima atau ditolak. Riwayat tahapan tidak menimpa catatan lama.',
      'Tempel tautan atau teks lowongan dari LinkedIn, Jobstreet, Glints, Indeed, atau Kalibrr, atau impor Excel/CSV. Foto poster dan logo perusahaan bisa dari kamera atau galeri.',
      'Penilai gaji membandingkan tawaran dengan UMR kota, plus estimasi take-home, PPh 21, dan BPJS.',
      'Kalender rekrutmen untuk lamaran, seleksi, tindak lanjut, dan tenggat. Bisa disinkronkan ke kalender HP, plus pengingat di ponsel.',
      'Widget layar utama dalam 4 ukuran, termasuk widget kalender agenda seleksi.',
      'Ruang karier: pintasan portal loker, checklist berkas, latihan interview, dan template pesan HR.',
      'Data tersimpan terenkripsi di perangkat dan tetap bisa dibuka tanpa sinyal. Cadangan ke akun Google bersifat opsional.',
    ],
    specsTitle: 'Spesifikasi',
    specs: [
      { label: 'Sistem operasi', value: 'Android 7.0 atau lebih baru, ponsel 64-bit' },
      { label: 'Ukuran unduhan', value: '23.5 MB (APK arm64)' },
      { label: 'Koneksi internet', value: 'Tidak wajib. Perlu hanya untuk cadangan, portal, dan notifikasi' },
      { label: 'Izin utama', value: 'Notifikasi, kamera, foto/berkas, dan kalender HP' },
      { label: 'Harga', value: 'Gratis, tanpa iklan' },
      { label: 'Versi rilis', value: 'v2.32.0 (Build 250)' },
    ],
  },
  en: {
    featuresTitle: 'What is inside the app',
    features: [
      'Log applications quickly or in full, with statuses from saved, draft, sent, tests, interviews, and offering through to accepted or rejected. Stage history is kept instead of overwritten.',
      'Paste a job link or posting text from LinkedIn, Jobstreet, Glints, Indeed, or Kalibrr, or import Excel/CSV. Poster photos and company logos can come from the camera or gallery.',
      'A salary checker compares an offer with city minimum wages, plus estimated take-home, income tax, and social-security deductions.',
      'A recruitment calendar for applications, selection, follow-up, and deadlines. It can sync to the phone calendar, with reminders on the device.',
      'Home-screen widgets in 4 sizes, including a selection-agenda calendar widget.',
      'Career hub: job-portal shortcuts, document checklists, interview practice, and HR message templates.',
      'Data is stored encrypted on the device and stays readable without a signal. Google account backup is optional.',
    ],
    specsTitle: 'Specifications',
    specs: [
      { label: 'Operating system', value: 'Android 7.0 or newer, 64-bit phones' },
      { label: 'Download size', value: '23.5 MB (arm64 APK)' },
      { label: 'Internet connection', value: 'Optional. Needed only for backup, portals, and notifications' },
      { label: 'Main permissions', value: 'Notifications, camera, photos/files, and the phone calendar' },
      { label: 'Price', value: 'Free, no ads' },
      { label: 'Release version', value: 'v2.32.0 (Build 250)' },
    ],
  },
}

export default function Produk() {
  useScrollReveal()
  useHeroEnter()
  const { lang } = useLanguage()
  const t = getT(lang)
  const products = getLocalizedProducts(lang)
  const detail = lang === 'en' ? NGELAMAR_DETAIL.en : NGELAMAR_DETAIL.id

  usePageTitle({
    title: lang === 'en' ? 'Products' : 'Produk',
    description: lang === 'en'
      ? 'IDKA Solutions digital products: SME Dashboard and Ngelamar, a personal job application companion.'
      : 'Produk digital IDKA Solutions: Dashboard UMKM dan Ngelamar, teman pribadi untuk melacak lamaran kerja.',
    path: '/produk',
  })

  const scrollToProduct = (id: string) => {
    const el = document.getElementById(`produk-${id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const others = products.filter((p) => p.id !== 'ngelamar')

  return (
    <div className="layanan-page produk-page">
      <section className="apple-hero section artistic-hero" aria-labelledby="produk-heading" data-hero-enter="produk">
        <div className="container">
          <div className="apple-hero__inner">
            <div className="apple-hero__eyebrow hero-in__item hero-in__item--tag doodle-tag">
              <span>{t.produk.heroEyebrow}</span>
            </div>
            <h1 id="produk-heading" className="apple-hero__title hero-in__item hero-in__item--title artistic-title">
              <WordReveal>{t.produk.heroTitle}</WordReveal>{' '}
              <WordReveal className="apple-hero__title-accent">{t.produk.heroTitleAccent}</WordReveal>
              <ScribbleUnderline variant="zigzag" />
            </h1>
            <p className="apple-hero__subtitle hero-in__item hero-in__item--sub">
              {t.produk.heroSubtitle}
            </p>

            <div className="produk-jump hero-in__item hero-in__item--sub">
              {products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="produk-jump__chip"
                  onClick={() => scrollToProduct(p.id)}
                >
                  <span className={`produk-jump__dot produk-jump__dot--${p.accent}`} aria-hidden="true" />
                  <span className="produk-jump__label">{p.title}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NgelamarSpotlight cta="download" id="produk-ngelamar" />

      <section className="section produk-ngelamar-detail" aria-labelledby="produk-ngelamar-detail-heading">
        <div className="container">
          <div className="produk-ngelamar-detail__grid">
            <div className="produk-ngelamar-detail__panel reveal">
              <h3 id="produk-ngelamar-detail-heading" className="produk-ngelamar-detail__title">
                {detail.featuresTitle}
              </h3>
              <ul className="produk-ngelamar-detail__features">
                {detail.features.map((feature) => (
                  <li key={feature}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="produk-ngelamar-detail__panel reveal reveal--delay-1">
              <h3 className="produk-ngelamar-detail__title">{detail.specsTitle}</h3>
              <dl className="produk-ngelamar-detail__specs">
                {detail.specs.map((spec) => (
                  <div key={spec.label} className="produk-ngelamar-detail__spec-row">
                    <dt>{spec.label}</dt>
                    <dd>{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section layanan-artistic-section produk-showcase" aria-labelledby="produk-list-heading">
        <div className="container">
          <div className="section-header reveal artistic-header">
            <div className="section-tag doodle-tag">
              <span>{t.produk.showcaseSectionTag}</span>
            </div>
            <h2 id="produk-list-heading" className="section-title artistic-title">
              {t.produk.showcaseSectionTitle}
              <ScribbleUnderline variant="wavy" />
            </h2>
            <p className="section-subtitle artistic-subtitle">
              {t.produk.showcaseSectionSubtitle}
            </p>
          </div>

          <div className="produk-bento">
            {others.map((p, i) => (
              <article
                key={p.id}
                id={`produk-${p.id}`}
                className={`produk-anchor produk-card art-card art-card--v${(i % 4) + 1} produk-card--${p.accent} reveal reveal--delay-${i + 1}`}
              >
                <div className="doodle-tape" style={{ top: -10, left: 24 }} aria-hidden="true" />

                <div className="produk-card__badge-wrapper">
                  <HandDrawnBadge shape="tape">
                    <span>{p.status}</span>
                  </HandDrawnBadge>
                </div>

                <div className="produk-card__visual" aria-hidden="true">
                  <div className="produk-card__line-art-bg">
                    <ContinuousLineArt type={p.id === 'dashboard-umkm' ? 'cpu' : 'smartphone'} />
                  </div>

                  {p.id === 'dashboard-umkm' ? (
                    <div className="produk-mock produk-mock--dashboard">
                      <div className="produk-mock__chrome">
                        <span /><span /><span />
                      </div>
                      <div className="produk-mock__body">
                        <div className="produk-mock__sidebar" />
                        <div className="produk-mock__main">
                          <div className="produk-mock__stat" />
                          <div className="produk-mock__stat" />
                          <div className="produk-mock__chart" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="produk-image-wrapper">
                      <img
                        src="/ngelamar/ngelamar-promo-1.png?v=white"
                        alt="Tampilan Aplikasi"
                        className="produk-image-direct"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                <div className="produk-card__content">
                  <h3 className="produk-card__title art-card__title">
                    {p.title}
                    <ScribbleUnderline variant="arc" />
                  </h3>
                  <p className="produk-card__tagline art-card__desc">{p.tagline}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="produk-cta art-card art-card--v1 art-card--featured reveal">
            <div className="doodle-tape" style={{ top: -12, right: 36 }} aria-hidden="true" />
            <p className="produk-cta__text">
              {lang === 'en'
                ? 'Interested in becoming an early user or need a similar system for your business?'
                : 'Tertarik menjadi early user atau membutuhkan sistem serupa untuk bisnis Anda?'}
            </p>
            <div className="produk-cta__actions">
              <NavLink to="/kontak" className="art-card__btn-doodle">
                <span>{lang === 'en' ? 'Contact Us' : 'Hubungi Kami'}</span>
                <svg className="art-card__btn-arrow" width="22" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M 2 7 Q 10 3, 18 7 M 15 2 L 21 7 L 15 12" />
                </svg>
              </NavLink>
              <a
                href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(t.wa.ctaConsult)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="art-card__btn-doodle"
              >
                <span>{lang === 'en' ? 'WhatsApp Chat' : 'Chat WhatsApp'}</span>
                <svg className="art-card__btn-arrow" width="22" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M 2 7 Q 10 3, 18 7 M 15 2 L 21 7 L 15 12" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
