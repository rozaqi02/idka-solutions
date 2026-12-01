import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company } from '../data/content'
import { useLanguage } from '../context/languageContextState'
import { getT } from '../data/translations'
import type { ToastType } from '../hooks/useToast'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useHeroEnter } from '../hooks/useHeroEnter'
import { usePageTitle } from '../hooks/usePageTitle'
import WordReveal from '../components/WordReveal'
import ScribbleUnderline from '../components/ScribbleUnderline'
import './Kontak.css'

type FormData = {
  nama: string
  bisnis: string
  whatsapp: string
  layanan: string
  pesan: string
}

const initialForm: FormData = {
  nama: '',
  bisnis: '',
  whatsapp: '',
  layanan: '',
  pesan: '',
}

type KontakProps = {
  addToast?: (message: string, type?: ToastType) => void
}

const SERVICE_OPTIONS_ID = [
  'Website Company Profile / Bisnis',
  'Landing Page Promosi',
  'Website Katalog / Toko Online',
  'Sistem Web Kustom (Laravel)',
  'Aplikasi Mobile Android',
  'Maintenance & Optimasi Website',
  'Belum yakin — ingin konsultasi dulu',
]

const SERVICE_OPTIONS_EN = [
  'Business / Company Profile Website',
  'Promotional Landing Page',
  'Product Catalog / Online Store',
  'Custom Web System (Laravel)',
  'Android Mobile App',
  'Website Maintenance & Optimization',
  'Not sure yet — need consultation',
]

const PAKET_LABELS: Record<string, string> = {
  starter: 'Paket Website Starter (Mulai Rp 489.000)',
  business: 'Paket Website Business (Mulai Rp 900.000)',
  premium: 'Paket Website Premium (Mulai Rp 1.700.000)',
  mobile_app: 'Paket Aplikasi Android (Mulai Rp 1.189.000)',
  maintenance: 'Paket Maintenance (Rp 150.000/bln)',
}

export default function Kontak({ addToast }: KontakProps) {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [waUrlResult, setWaUrlResult] = useState<string>('')
  const [popupBlocked, setPopupBlocked] = useState(false)
  const [contextBadge, setContextBadge] = useState<string | null>(null)
  const { lang } = useLanguage()
  const t = getT(lang)

  const serviceOptions = lang === 'en' ? SERVICE_OPTIONS_EN : SERVICE_OPTIONS_ID

  // Auto-fill from ?paket=... query param or PriceEstimator localStorage summary
  useEffect(() => {
    const paketParam = searchParams.get('paket')
    if (paketParam && PAKET_LABELS[paketParam]) {
      const label = PAKET_LABELS[paketParam]
      setContextBadge(label)
      setForm((prev) => ({
        ...prev,
        layanan:
          prev.layanan ||
          (paketParam === 'mobile_app'
            ? serviceOptions[4]
            : paketParam === 'maintenance'
              ? serviceOptions[5]
              : serviceOptions[0]),
        pesan: prev.pesan || `Tertarik dengan ${label}.`,
      }))
      return
    }

    try {
      const saved = localStorage.getItem('idka_estimator_summary')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed.type) {
          const typeStr = parsed.type
          const pagesStr = parsed.pages || parsed.deadline || 'Standar'
          const featureList =
            Array.isArray(parsed.features) && parsed.features.length > 0
              ? parsed.features.join(', ')
              : 'Standar'
          const priceStr = parsed.priceRange || ''

          setContextBadge(`${typeStr} (${pagesStr}) — ${priceStr}`)
          setForm((prev) => ({
            ...prev,
            layanan:
              prev.layanan ||
              (parsed.mode === 'mobile' ? serviceOptions[4] : serviceOptions[0]),
            pesan:
              prev.pesan ||
              `[Hasil Estimator]\nLayanan: ${typeStr}\nSkala: ${pagesStr}\nFitur: ${featureList}\nEstimasi: ${priceStr}`,
          }))
        }
      }
    } catch {
      // ignore storage errors
    }
  }, [searchParams, lang])

  useScrollReveal()
  useHeroEnter()
  usePageTitle({
    title: lang === 'en' ? 'Contact' : 'Kontak',
    description:
      lang === 'en'
        ? 'Free consultation with IDKA Solutions. Share your website or mobile app needs — we respond within 1–3 business hours.'
        : 'Konsultasi gratis dengan IDKA Solutions. Sampaikan kebutuhan website atau aplikasi mobile bisnis Anda — kami balas dalam 1–3 jam kerja.',
    path: '/kontak',
  })

  const waSkipUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    t.wa.kontakDirect,
  )}`

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const validate = (): Partial<Record<keyof FormData, string>> => {
    const newErrors: Partial<Record<keyof FormData, string>> = {}
    if (!form.nama.trim()) {
      newErrors.nama = lang === 'en' ? 'Name is required' : 'Nama wajib diisi'
    }
    if (!form.bisnis.trim()) {
      newErrors.bisnis = lang === 'en' ? 'Business name is required' : 'Nama bisnis wajib diisi'
    }
    if (!form.whatsapp.trim()) {
      newErrors.whatsapp =
        lang === 'en' ? 'WhatsApp number is required' : 'Nomor WhatsApp wajib diisi'
    }
    setErrors(newErrors)
    return newErrors
  }

  const scrollToFirstError = (errs: Partial<Record<keyof FormData, string>>) => {
    const order: (keyof FormData)[] = ['nama', 'bisnis', 'whatsapp']
    const first = order.find((key) => errs[key])
    if (!first) return
    window.requestAnimationFrame(() => {
      const el = document.getElementById(first)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.focus({ preventScroll: true })
    })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      addToast?.(
        lang === 'en'
          ? 'Please complete the required fields.'
          : 'Lengkapi field wajib terlebih dahulu.',
        'error',
      )
      scrollToFirstError(errs)
      return
    }

    // Build WhatsApp message synchronously so mobile browsers do not block window.open
    const msg = [
      `Halo IDKA Solutions, saya ingin konsultasi proyek digital.`,
      ``,
      `Nama: ${form.nama.trim()}`,
      `Bisnis: ${form.bisnis.trim()}`,
      `WhatsApp: ${form.whatsapp.trim()}`,
      form.layanan ? `Kebutuhan: ${form.layanan}` : '',
      form.pesan.trim() ? `\nCatatan:\n${form.pesan.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const waUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`
    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer')

    setWaUrlResult(waUrl)
    setPopupBlocked(!popup)
    setSubmitted(true)

    if (popup) {
      addToast?.(
        lang === 'en'
          ? 'WhatsApp opened with your brief.'
          : 'WhatsApp telah dibuka dengan detail singkat Anda.',
        'success',
      )
    } else {
      addToast?.(
        lang === 'en'
          ? 'Click the WhatsApp button below to send your brief.'
          : 'Klik tombol WhatsApp di bawah untuk mengirim pesan Anda.',
        'info',
      )
    }
  }

  return (
    <div className="layanan-page kontak-page">
      <section
        className="apple-hero page-header section artistic-hero"
        aria-labelledby="kontak-heading"
        data-hero-enter="kontak"
      >
        <div className="container">
          <div className="apple-hero__inner">
            <div className="apple-hero__eyebrow hero-in__item hero-in__item--tag doodle-tag">
              <span>{t.kontak.heroEyebrow}</span>
            </div>
            <h1
              id="kontak-heading"
              className="apple-hero__title hero-in__item hero-in__item--title artistic-title"
            >
              <WordReveal>{t.kontak.heroTitle}</WordReveal>{' '}
              <WordReveal className="apple-hero__title-accent">{t.kontak.heroTitleAccent}</WordReveal>
              <ScribbleUnderline variant="zigzag" />
            </h1>
            <p className="apple-hero__subtitle hero-in__item hero-in__item--sub">
              {t.kontak.heroSubtitle}{' '}
              <strong className="apple-text-bold">{t.home.heroSubtitleBold}</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tint layanan-artistic-section kontak-section">
        <div className="container">
          <div className="kontak-grid">
            {/* Quick Brief Form */}
            <div className="kontak-form-wrap reveal reveal--left">
              {submitted ? (
                <div className="kontak-success" role="status" aria-live="polite">
                  <div className="kontak-success__icon-wrap" aria-hidden="true">
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>

                  <h2 className="kontak-success__title artistic-title">
                    {lang === 'en' ? 'Ready to Chat on WhatsApp' : 'Siap Lanjut di WhatsApp'}
                    <ScribbleUnderline variant="wavy" />
                  </h2>

                  <p className="kontak-success__desc">
                    {popupBlocked
                      ? lang === 'en'
                        ? 'Your browser blocked the new tab. Click the button below to open WhatsApp with your message pre-filled.'
                        : 'Browser memblokir tab baru. Klik tombol di bawah untuk membuka WhatsApp dengan pesan yang sudah terisi.'
                      : lang === 'en'
                        ? 'WhatsApp has opened with your brief. Send the message and we will reply within 1–3 working hours.'
                        : 'WhatsApp telah dibuka dengan pesan Anda. Tinggal klik kirim, dan kami akan membalas dalam 1–3 jam kerja.'}
                  </p>

                  <div className="kontak-success__actions">
                    <a
                      href={waUrlResult}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="art-card__btn-doodle"
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <span>{lang === 'en' ? 'Open WhatsApp Now' : 'Buka WhatsApp Sekarang'}</span>
                      <svg
                        className="art-card__btn-arrow"
                        width="22"
                        height="14"
                        viewBox="0 0 24 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M 2 7 Q 10 3, 18 7 M 15 2 L 21 7 L 15 12" />
                      </svg>
                    </a>
                    <button
                      type="button"
                      className="art-card__btn-doodle"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => {
                        setForm(initialForm)
                        setSubmitted(false)
                        setPopupBlocked(false)
                      }}
                    >
                      <span>{lang === 'en' ? 'Send Another Brief' : 'Isi Ulang Form'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="kontak-form"
                  onSubmit={handleSubmit}
                  aria-label={lang === 'en' ? 'Quick project consultation form' : 'Form konsultasi cepat'}
                  noValidate
                >
                  {contextBadge && (
                    <div className="kontak-estimator-banner">
                      <span className="kontak-estimator-banner__text">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        <span>
                          {lang === 'en' ? 'Selected:' : 'Pilihan Anda:'}{' '}
                          <strong>{contextBadge}</strong>
                        </span>
                      </span>
                    </div>
                  )}

                  <div className="kontak-form__head">
                    <div>
                      <h2 className="kontak-form__title">
                        {lang === 'en' ? 'Quick Consultation (1 Minute)' : 'Konsultasi Cepat (1 Menit)'}
                      </h2>
                      <p className="kontak-form__subtitle">
                        {lang === 'en'
                          ? 'Fill in 3 quick details and continue directly on WhatsApp — no long forms.'
                          : 'Isi 3 data singkat saja, lalu langsung terhubung ke WhatsApp tim kami tanpa ribet.'}
                      </p>
                    </div>
                    <a
                      href={waSkipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kontak-form__skip"
                    >
                      {t.kontak.skipWa}
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </div>

                  <div className="form-section">
                    <div className="form-grid">
                      {/* Nama */}
                      <div className="form-group">
                        <label htmlFor="nama" className="form-label">
                          {t.kontak.fieldNama} <span className="form-required" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="nama"
                          name="nama"
                          type="text"
                          className={`form-input${errors.nama ? ' form-input--error' : ''}`}
                          placeholder={t.kontak.fieldNamaPlaceholder}
                          value={form.nama}
                          onChange={handleChange}
                          autoComplete="name"
                          enterKeyHint="next"
                          aria-required="true"
                          aria-invalid={Boolean(errors.nama)}
                          aria-describedby={errors.nama ? 'nama-error' : undefined}
                        />
                        {errors.nama && (
                          <span id="nama-error" className="form-error" role="alert">
                            {errors.nama}
                          </span>
                        )}
                      </div>

                      {/* Nama Bisnis */}
                      <div className="form-group">
                        <label htmlFor="bisnis" className="form-label">
                          {t.kontak.fieldBisnis} <span className="form-required" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="bisnis"
                          name="bisnis"
                          type="text"
                          className={`form-input${errors.bisnis ? ' form-input--error' : ''}`}
                          placeholder={t.kontak.fieldBisnisPlaceholder}
                          value={form.bisnis}
                          onChange={handleChange}
                          enterKeyHint="next"
                          aria-required="true"
                          aria-invalid={Boolean(errors.bisnis)}
                          aria-describedby={errors.bisnis ? 'bisnis-error' : undefined}
                        />
                        {errors.bisnis && (
                          <span id="bisnis-error" className="form-error" role="alert">
                            {errors.bisnis}
                          </span>
                        )}
                      </div>

                      {/* WhatsApp */}
                      <div className="form-group">
                        <label htmlFor="whatsapp" className="form-label">
                          {t.kontak.fieldWhatsapp} <span className="form-required" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="whatsapp"
                          name="whatsapp"
                          type="tel"
                          className={`form-input${errors.whatsapp ? ' form-input--error' : ''}`}
                          placeholder={t.kontak.fieldWhatsappPlaceholder}
                          value={form.whatsapp}
                          onChange={handleChange}
                          autoComplete="tel"
                          inputMode="tel"
                          enterKeyHint="next"
                          aria-required="true"
                          aria-invalid={Boolean(errors.whatsapp)}
                          aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
                        />
                        {errors.whatsapp && (
                          <span id="whatsapp-error" className="form-error" role="alert">
                            {errors.whatsapp}
                          </span>
                        )}
                      </div>

                      {/* Layanan */}
                      <div className="form-group">
                        <label htmlFor="layanan" className="form-label">
                          {lang === 'en' ? 'What do you need?' : 'Layanan yang Dibutuhkan'}
                        </label>
                        <select
                          id="layanan"
                          name="layanan"
                          className="form-select"
                          value={form.layanan}
                          onChange={handleChange}
                        >
                          <option value="">
                            {lang === 'en' ? 'Select service (optional)' : 'Pilih layanan (opsional)'}
                          </option>
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Cerita Singkat */}
                      <div className="form-group form-group--full">
                        <label htmlFor="pesan" className="form-label">
                          {lang === 'en'
                            ? 'Short Note / Target (Optional)'
                            : 'Cerita Singkat / Target Proyek (Opsional)'}
                        </label>
                        <textarea
                          id="pesan"
                          name="pesan"
                          className="form-textarea"
                          placeholder={
                            lang === 'en'
                              ? 'e.g. Need a company profile website for our construction business, target launch this month.'
                              : 'mis. Mau bikin website company profile usaha kontraktor / katalog produk, target tayang bulan ini.'
                          }
                          rows={3}
                          value={form.pesan}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="kontak-form__footer">
                    <button
                      type="submit"
                      className="art-card__btn-doodle kontak-form__submit"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.557 4.116 1.529 5.843L.057 23.143a.75.75 0 00.917.916l5.356-1.461A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.91 0-3.694-.523-5.22-1.432l-.374-.222-3.88 1.058 1.087-3.797-.243-.387A9.714 9.714 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                      </svg>
                      {lang === 'en' ? 'Continue to WhatsApp' : 'Lanjut ke WhatsApp'}
                    </button>
                    <p className="kontak-form__footnote">
                      {lang === 'en'
                        ? 'Free first consultation. We reply within 1–3 business hours (Mon–Sat, 08.00–20.00 WIB).'
                        : 'Konsultasi awal gratis tanpa komitmen. Kami balas dalam 1–3 jam kerja (Senin–Sabtu, 08.00–20.00 WIB).'}
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <aside className="kontak-info" aria-label={lang === 'en' ? 'Contact Information' : 'Informasi kontak'}>
              <div className="kontak-info__card">
                <h2 className="kontak-info__title">{lang === 'en' ? 'Direct Contact' : 'Hubungi Langsung'}</h2>
                <p className="kontak-info__desc">
                  {lang === 'en'
                    ? 'Choose your preferred communication channel.'
                    : 'Pilih saluran komunikasi yang paling sesuai.'}
                </p>

                <div className="kontak-channels">
                  <a
                    href={
                      'https://wa.me/' +
                      company.whatsapp +
                      '?text=' +
                      encodeURIComponent(
                        lang === 'en'
                          ? 'Hello IDKA Solutions, I would like to consult about a website or mobile app.'
                          : 'Halo IDKA Solutions, saya ingin konsultasi website atau aplikasi mobile.',
                      )
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kontak-channel kontak-channel--wa"
                    aria-label="Chat via WhatsApp"
                  >
                    <div className="kontak-channel__icon" style={{ background: '#25d366', color: 'white' }} aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.557 4.116 1.529 5.843L.057 23.143a.75.75 0 00.917.916l5.356-1.461A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.91 0-3.694-.523-5.22-1.432l-.374-.222-3.88 1.058 1.087-3.797-.243-.387A9.714 9.714 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
                      </svg>
                    </div>
                    <div className="kontak-channel__body">
                      <div className="kontak-channel__label">WhatsApp</div>
                      <div className="kontak-channel__value">{lang === 'en' ? 'Direct consultation' : 'Konsultasi langsung'}</div>
                    </div>
                    <svg className="kontak-channel__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </a>

                  <a
                    href="https://instagram.com/idkasolutions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kontak-channel"
                    aria-label="Instagram IDKA Solutions"
                  >
                    <div className="kontak-channel__icon" style={{ background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', color: 'white' }} aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                      </svg>
                    </div>
                    <div className="kontak-channel__body">
                      <div className="kontak-channel__label">Instagram</div>
                      <div className="kontak-channel__value">{company.instagram}</div>
                    </div>
                    <svg className="kontak-channel__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </a>

                  <a
                    href={`mailto:${company.email}`}
                    className="kontak-channel"
                    aria-label={`Email ${company.email}`}
                  >
                    <div className="kontak-channel__icon" style={{ background: 'var(--primary)', color: 'white' }} aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <div className="kontak-channel__body">
                      <div className="kontak-channel__label">Email</div>
                      <div className="kontak-channel__value">{company.email}</div>
                    </div>
                    <svg className="kontak-channel__arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Response Time */}
              <div className="kontak-response">
                <div className="kontak-response__icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="kontak-response__title">{lang === 'en' ? 'Response Time' : 'Waktu Respons'}</div>
                  <div className="kontak-response__desc">
                    {lang === 'en'
                      ? '1–3 hours on working days (Mon–Sat, 08.00–20.00 WIB)'
                      : '1-3 jam pada jam kerja (Senin-Sabtu, 08.00-20.00 WIB)'}
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="kontak-payment">
                <h3 className="kontak-payment__title">{lang === 'en' ? 'Payment System' : 'Sistem Pembayaran'}</h3>
                <div className="kontak-payment__items">
                  <div className="kontak-payment__item">
                    <span className="kontak-payment__bullet" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{lang === 'en' ? '50% deposit before work starts' : 'DP 50% sebelum pengerjaan dimulai'}</span>
                  </div>
                  <div className="kontak-payment__item">
                    <span className="kontak-payment__bullet" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{lang === 'en' ? '50% balance before launch / go-live' : 'Pelunasan 50% sebelum rilis / go-live'}</span>
                  </div>
                  <div className="kontak-payment__item">
                    <span className="kontak-payment__bullet" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{lang === 'en' ? 'Bank transfer / QRIS / e-wallet' : 'Transfer bank / QRIS / e-wallet'}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
