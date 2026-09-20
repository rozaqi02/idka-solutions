import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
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
  email: string
  whatsapp: string
  bisnis: string
  jenis_usaha: string
  jenis_proyek: string
  tujuan_website: string
  jenis_website: string
  halaman: string
  fitur: string
  punya_domain: string
  deadline: string
  budget: string
  pesan: string
}

const initialForm: FormData = {
  nama: '',
  email: '',
  whatsapp: '',
  bisnis: '',
  jenis_usaha: '',
  jenis_proyek: '',
  tujuan_website: '',
  jenis_website: '',
  halaman: '',
  fitur: '',
  punya_domain: '',
  deadline: '',
  budget: '',
  pesan: '',
}

type KontakProps = {
  addToast?: (message: string, type?: ToastType) => void
}

const FORM_STEPS = [
  { id: 1, label: 'Data diri' },
  { id: 2, label: 'Detail proyek' },
  { id: 3, label: 'Timeline' },
] as const

function getFormProgress(form: FormData) {
  const step1Done = Boolean(form.nama.trim() && form.bisnis.trim())
  const step2Done = Boolean(form.tujuan_website.trim() || form.jenis_proyek)
  const step3Done = Boolean(
    form.budget || form.deadline.trim() || form.pesan.trim() || form.punya_domain,
  )
  const doneCount = [step1Done, step2Done, step3Done].filter(Boolean).length
  const current = !step1Done ? 1 : !step2Done ? 2 : 3
  return { step1Done, step2Done, step3Done, doneCount, current }
}

export default function Kontak({ addToast }: KontakProps) {
  const [form, setForm] = useState<FormData>(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [waFallbackUrl, setWaFallbackUrl] = useState<string | null>(null)
  const [briefStored, setBriefStored] = useState(false)
  const [estimatorBadge, setEstimatorBadge] = useState<string | null>(null)
  const { lang } = useLanguage()
  const t = getT(lang)

  // Auto-fill from PriceEstimator summary if present in localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('idka_estimator_summary')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed.type) {
          const typeStr = parsed.type
          const pagesStr = parsed.pages || '1 Halaman'
          const featureList = Array.isArray(parsed.features) && parsed.features.length > 0 ? parsed.features.join(', ') : 'Standar'
          const priceStr = parsed.priceRange || ''

          setEstimatorBadge(`${typeStr} (${pagesStr}) — ${priceStr}`)

          setForm((prev) => ({
            ...prev,
            tujuan_website: prev.tujuan_website || `${typeStr} (${pagesStr})`,
            pesan: prev.pesan || `[Hasil Estimator Website]\nLayanan: ${typeStr}\nSkala: ${pagesStr}\nFitur: ${featureList}\nTarget: ${parsed.deadline || 'Standar'}\nPerkiraan Biaya: ${priceStr}`,
            budget: prev.budget || priceStr,
          }))
        }
      }
    } catch {
      // ignore
    }
  }, [])

  useScrollReveal()
  useHeroEnter()
  usePageTitle({
    title: lang === 'en' ? 'Contact' : 'Kontak',
    description: lang === 'en'
      ? 'Free consultation with IDKA Solutions. Share your website or mobile app needs — we respond within 1–3 business hours.'
      : 'Konsultasi gratis dengan IDKA Solutions. Sampaikan kebutuhan website atau aplikasi mobile bisnis Anda — kami balas dalam 1–3 jam kerja.',
    path: '/kontak',
  })

  const progress = getFormProgress(form)
  const waSkipUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
    t.wa.kontakDirect,
  )}`

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Hapus error saat user mulai mengisi
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const validate = (): Partial<Record<keyof FormData, string>> => {
    const newErrors: Partial<Record<keyof FormData, string>> = {}
    if (!form.nama.trim()) newErrors.nama = 'Nama wajib diisi'
    if (!form.bisnis.trim()) newErrors.bisnis = 'Nama bisnis wajib diisi'
    if (!form.tujuan_website.trim()) newErrors.tujuan_website = lang === 'en' ? 'Project goal is required' : 'Tujuan proyek wajib diisi'
    if (!form.email.trim() && !form.whatsapp.trim()) {
      newErrors.email = 'Isi email atau nomor WhatsApp agar kami dapat menghubungi Anda'
      newErrors.whatsapp = 'Isi email atau nomor WhatsApp agar kami dapat menghubungi Anda'
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Format email tidak valid'
    }
    setErrors(newErrors)
    return newErrors
  }

  const scrollToFirstError = (errs: Partial<Record<keyof FormData, string>>) => {
    const order: (keyof FormData)[] = ['nama', 'bisnis', 'email', 'tujuan_website']
    const first = order.find((key) => errs[key])
    if (!first) return
    window.requestAnimationFrame(() => {
      const el = document.getElementById(first)
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      el?.focus({ preventScroll: true })
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      addToast?.('Lengkapi field wajib terlebih dahulu.', 'error')
      scrollToFirstError(errs)
      return
    }

    setLoading(true)

    // Submit ke Netlify Forms via fetch (background, no redirect)
    const formEl = e.target as HTMLFormElement
    let stored = false
    try {
      const formData = new FormData(formEl)
      const params = new URLSearchParams()
      params.set('form-name', 'brief-klien')
      formData.forEach((value, key) => {
        if (typeof value === 'string') params.append(key, value)
      })

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      })
      if (response.ok) {
        stored = true
      } else {
        console.warn('[Kontak] Netlify Forms response:', response.status)
      }
    } catch (err) {
      console.warn('[Kontak] Netlify Forms submit gagal, lanjut via WhatsApp', err)
    }

    // Build WhatsApp message (primary conversion path)
    const msg = [
      `Halo IDKA Solutions, saya ingin konsultasi website / aplikasi mobile.`,
      ``,
      `*Data Brief:*`,
      `Nama: ${form.nama}`,
      form.email ? `Email: ${form.email}` : '',
      form.whatsapp ? `WhatsApp: ${form.whatsapp}` : '',
      `Bisnis: ${form.bisnis}`,
      `Jenis Usaha: ${form.jenis_usaha}`,
      `Jenis Proyek: ${form.jenis_proyek}`,
      `Tujuan Proyek: ${form.tujuan_website}`,
      `Kategori: ${form.jenis_website}`,
      `Skala Proyek: ${form.halaman}`,
      `Fitur Dibutuhkan: ${form.fitur}`,
      `Domain / Hosting / Store: ${form.punya_domain}`,
      `Deadline: ${form.deadline}`,
      `Estimasi Budget: ${form.budget}`,
      form.pesan ? `\nPesan Tambahan: ${form.pesan}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const waUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(msg)}`
    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer')

    setLoading(false)
    setBriefStored(stored)
    setSubmitted(true)

    if (popup) {
      setWaFallbackUrl(null)
      addToast?.('Brief siap. WhatsApp telah dibuka.', 'success')
    } else {
      // Popup blocked — keep user on page with a direct WA link
      setWaFallbackUrl(waUrl)
      addToast?.('Popup diblokir. Gunakan tombol WhatsApp di bawah untuk melanjutkan.', 'info')
    }
  }

  return (
    <div className="layanan-page kontak-page">
      {/*  Apple Business Page Header */}
      <section className="apple-hero page-header section artistic-hero" aria-labelledby="kontak-heading" data-hero-enter="kontak">
        <div className="container">
          <div className="apple-hero__inner">
            <div className="apple-hero__eyebrow hero-in__item hero-in__item--tag doodle-tag">
              <span>{t.kontak.heroEyebrow}</span>
            </div>
            <h1 id="kontak-heading" className="apple-hero__title hero-in__item hero-in__item--title artistic-title">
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

      {/* Contact Section */}
      <section className="section section--tint layanan-artistic-section kontak-section">
        <div className="container">
          <div className="kontak-grid">
            {/* Form */}
            <div className="kontak-form-wrap reveal reveal--left">
              {submitted ? (
                <div className="kontak-success" role="status" aria-live="polite">
                  <div className="kontak-success__icon-wrap" aria-hidden="true">
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>

                  <h2 className="kontak-success__title artistic-title">
                    {lang === 'en' ? 'Brief Ready to Send' : 'Brief Siap Dikirim'}
                    <ScribbleUnderline variant="wavy" />
                  </h2>

                  <p className="kontak-success__desc">
                    {waFallbackUrl
                      ? (lang === 'en'
                        ? 'Popup blocked by browser. Click the button below to open WhatsApp with your brief details.'
                        : 'Popup diblokir browser. Klik tombol di bawah untuk membuka WhatsApp dengan detail brief Anda.')
                      : (lang === 'en'
                        ? 'WhatsApp has opened with your brief details. We will reply during working hours.'
                        : 'WhatsApp telah dibuka dengan detail brief Anda. Kami akan membalas pada jam kerja.')}
                  </p>
                  
                  <div className="kontak-success__tag-wrap">
                    <span className="art-card__tag-doodle">
                      <span className="art-card__tag-bullet">•</span>{' '}
                      {briefStored
                        ? (lang === 'en' ? 'A copy of your brief was also saved for the IDKA team.' : 'Salinan brief juga berhasil tersimpan untuk tim IDKA.')
                        : (lang === 'en' ? 'Brief backup pending. Please ensure WhatsApp message is sent.' : 'Brief belum tersimpan sebagai cadangan. Pastikan pesan WhatsApp terkirim.')}
                    </span>
                  </div>

                  <div className="kontak-success__actions">
                    {waFallbackUrl && (
                      <a
                        href={waFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="art-card__btn-doodle"
                        style={{ width: '100%', justifyContent: 'center' }}
                      >
                        <span>{lang === 'en' ? 'Open WhatsApp' : 'Buka WhatsApp'}</span>
                        <svg className="art-card__btn-arrow" width="22" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M 2 7 Q 10 3, 18 7 M 15 2 L 21 7 L 15 12" />
                        </svg>
                      </a>
                    )}
                    <button
                      type="button"
                      className="art-card__btn-doodle"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => {
                        setForm(initialForm)
                        setSubmitted(false)
                        setWaFallbackUrl(null)
                      }}
                    >
                      <span>{lang === 'en' ? 'Submit Another Brief' : 'Kirim Brief Lain'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="kontak-form"
                  onSubmit={handleSubmit}
                  aria-label={lang === 'en' ? 'Project brief form' : 'Form brief proyek'}
                  name="brief-klien"
                  method="POST"
                  data-netlify="true"
                  noValidate
                >
                  <input type="hidden" name="form-name" value="brief-klien" />
                  {/* Honeypot — must stay empty; bots that fill it are ignored by Netlify */}
                  <p className="sr-only" aria-hidden="true">
                    <label>
                      Jangan isi field ini
                      <input name="bot-field" tabIndex={-1} autoComplete="off" />
                    </label>
                  </p>
                  {estimatorBadge && (
                    <div className="kontak-estimator-banner">
                      <span className="kontak-estimator-banner__text">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                        <span>
                          {lang === 'en' ? 'Loaded from Price Estimator:' : 'Dimuat dari Estimator Harga:'}{' '}
                          <strong>{estimatorBadge}</strong>
                        </span>
                      </span>
                    </div>
                  )}
                  <div className="kontak-form__head">
                    <div>
                      <h2 className="kontak-form__title">{lang === 'en' ? 'Project Details' : 'Detail Kebutuhan Proyek'}</h2>
                      <p className="kontak-form__subtitle">
                        {lang === 'en'
                          ? 'The more details you provide, the more accurate our estimate and recommendations will be.'
                          : 'Semakin lengkap informasinya, semakin akurat estimasi dan rekomendasi kami.'}
                      </p>
                    </div>
                    <a
                      href={waSkipUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kontak-form__skip"
                    >
                      {t.kontak.skipWa}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </div>

                  {/* Progress 1 / 3 */}
                  <div
                    className="kontak-progress"
                    role="group"
                    aria-label={`Progres form: langkah ${progress.current} dari 3`}
                  >
                    <div className="kontak-progress__bar" aria-hidden="true">
                      <span
                        className="kontak-progress__fill"
                        style={{ width: `${(progress.doneCount / 3) * 100}%` }}
                      />
                    </div>
                    <ol className="kontak-progress__steps">
                      {FORM_STEPS.map((step) => {
                        const done =
                          step.id === 1
                            ? progress.step1Done
                            : step.id === 2
                              ? progress.step2Done
                              : progress.step3Done
                        const active = progress.current === step.id
                        return (
                          <li
                            key={step.id}
                            className={`kontak-progress__step${done ? ' kontak-progress__step--done' : ''}${
                              active ? ' kontak-progress__step--active' : ''
                            }`}
                          >
                            <span className="kontak-progress__num" aria-hidden="true">
                              {done ? '✓' : step.id}
                            </span>
                            <span className="kontak-progress__label">
                              {step.id === 1 ? t.kontak.step1Label : step.id === 2 ? t.kontak.step2Label : t.kontak.step3Label}
                            </span>
                          </li>
                        )
                      })}
                    </ol>
                    <p className="kontak-progress__hint">
                      {lang === 'en' ? `Step ${progress.current} of 3` : `Langkah ${progress.current} dari 3`}
                      {progress.doneCount > 0 ? ` · ${progress.doneCount} ${lang === 'en' ? 'completed' : 'selesai'}` : ''}
                    </p>
                  </div>

                  <div className="form-section">
                    <div className="form-section__title">{t.kontak.section1Title}</div>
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
                      {errors.nama && <span id="nama-error" className="form-error" role="alert">{errors.nama}</span>}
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
                       aria-required="true"
                        aria-invalid={Boolean(errors.bisnis)}
                        aria-describedby={errors.bisnis ? 'bisnis-error' : undefined}
                      />
                      {errors.bisnis && <span id="bisnis-error" className="form-error" role="alert">{errors.bisnis}</span>}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        {t.kontak.fieldEmail}
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={`form-input${errors.email ? ' form-input--error' : ''}`}
                        placeholder={t.kontak.fieldEmailPlaceholder}
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                        inputMode="email"
                        enterKeyHint="next"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && <span id="email-error" className="form-error" role="alert">{errors.email}</span>}
                    </div>

                    {/* WhatsApp */}
                    <div className="form-group">
                      <label htmlFor="whatsapp" className="form-label">
                        {t.kontak.fieldWhatsapp}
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
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined}
                      />
                      {errors.whatsapp && <span id="whatsapp-error" className="form-error" role="alert">{errors.whatsapp}</span>}
                    </div>

                    {/* Jenis Usaha */}
                    <div className="form-group form-group--full">
                      <label htmlFor="jenis_usaha" className="form-label">
                        {t.kontak.fieldJenisUsaha}
                      </label>
                      <input
                        id="jenis_usaha"
                        name="jenis_usaha"
                        type="text"
                        className="form-input"
                        placeholder={t.kontak.fieldJenisUsahaPlaceholder}
                        value={form.jenis_usaha}
                        onChange={handleChange}
                      />
                    </div>

                  </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section__title">{t.kontak.section2Title}</div>
                  <div className="form-grid">
                    {/* Jenis Proyek */}
                    <div className="form-group form-group--full">
                      <label htmlFor="jenis_proyek" className="form-label">
                        {t.kontak.fieldJenisProyek}
                      </label>
                      <select
                        id="jenis_proyek"
                        name="jenis_proyek"
                        className="form-select"
                        value={form.jenis_proyek}
                        onChange={handleChange}
                      >
                        <option value="">{t.kontak.fieldJenisProyekPlaceholder}</option>
                        {t.kontak.projectTypes.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>

                    {/* Tujuan Proyek */}
                    <div className="form-group form-group--full">
                      <label htmlFor="tujuan_website" className="form-label">
                        {t.kontak.fieldTujuanWebsite} <span className="form-required" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="tujuan_website"
                        name="tujuan_website"
                        type="text"
                        className={`form-input${errors.tujuan_website ? ' form-input--error' : ''}`}
                        placeholder={t.kontak.fieldTujuanWebsitePlaceholder}
                        value={form.tujuan_website}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={Boolean(errors.tujuan_website)}
                        aria-describedby={errors.tujuan_website ? 'tujuan-error' : undefined}
                      />
                      {errors.tujuan_website && <span id="tujuan-error" className="form-error" role="alert">{errors.tujuan_website}</span>}
                    </div>

                    {/* Kategori */}
                    <div className="form-group">
                      <label htmlFor="jenis_website" className="form-label">{t.kontak.fieldJenisWebsite}</label>
                      <select
                        id="jenis_website"
                        name="jenis_website"
                        className="form-select"
                        value={form.jenis_website}
                        onChange={handleChange}
                      >
                        <option value="">{t.kontak.fieldJenisWebsitePlaceholder}</option>
                        {t.kontak.websiteTypes.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>

                    {/* Skala */}
                    <div className="form-group">
                      <label htmlFor="halaman" className="form-label">{t.kontak.fieldHalaman}</label>
                      <input
                        id="halaman"
                        name="halaman"
                        type="text"
                        className="form-input"
                        placeholder={t.kontak.fieldHalamanPlaceholder}
                        value={form.halaman}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Fitur */}
                    <div className="form-group form-group--full">
                      <label htmlFor="fitur" className="form-label">{t.kontak.fieldFitur}</label>
                      <input
                        id="fitur"
                        name="fitur"
                        type="text"
                        className="form-input"
                        placeholder={t.kontak.fieldFiturPlaceholder}
                        value={form.fitur}
                        onChange={handleChange}
                      />
                    </div>

                  </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section__title">{t.kontak.section3Title}</div>
                  <div className="form-grid">
                    {/* Domain Hosting / Store */}
                    <div className="form-group">
                      <label htmlFor="punya_domain" className="form-label">{t.kontak.fieldDomain}</label>
                      <select
                        id="punya_domain"
                        name="punya_domain"
                        className="form-select"
                        value={form.punya_domain}
                        onChange={handleChange}
                      >
                        <option value="">{lang === 'en' ? 'Select...' : 'Pilih...'}</option>
                        <option value={t.kontak.domainYes}>{t.kontak.domainYes}</option>
                        <option value={t.kontak.domainHosting}>{t.kontak.domainHosting}</option>
                        <option value={t.kontak.domainStore}>{t.kontak.domainStore}</option>
                        <option value={t.kontak.domainNo}>{t.kontak.domainNo}</option>
                        <option value={t.kontak.domainUnknown}>{t.kontak.domainUnknown}</option>
                      </select>
                    </div>

                    {/* Deadline */}
                    <div className="form-group">
                      <label htmlFor="deadline" className="form-label">{t.kontak.fieldDeadline}</label>
                      <input
                        id="deadline"
                        name="deadline"
                        type="text"
                        className="form-input"
                        placeholder={t.kontak.fieldDeadlinePlaceholder}
                        value={form.deadline}
                        onChange={handleChange}
                      />
                    </div>

                    {/* Budget */}
                    <div className="form-group form-group--full">
                      <label htmlFor="budget" className="form-label">{t.kontak.fieldBudget}</label>
                      <select
                        id="budget"
                        name="budget"
                        className="form-select"
                        value={form.budget}
                        onChange={handleChange}
                      >
                        <option value="">{t.kontak.fieldBudgetPlaceholder}</option>
                        {t.kontak.budgets.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>

                    {/* Pesan Tambahan */}
                    <div className="form-group form-group--full">
                      <label htmlFor="pesan" className="form-label">{t.kontak.fieldPesan}</label>
                      <textarea
                        id="pesan"
                        name="pesan"
                        className="form-textarea"
                        placeholder={t.kontak.fieldPesanPlaceholder}
                        rows={4}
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
                      disabled={loading}
                      aria-busy={loading}
                    >
                      {loading ? (
                        <>
                          <span className="kontak-form__spinner" aria-hidden="true" />
                          {lang === 'en' ? 'Preparing WhatsApp...' : 'Menyiapkan WhatsApp...'}
                        </>
                      ) : (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.557 4.116 1.529 5.843L.057 23.143a.75.75 0 00.917.916l5.356-1.461A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.91 0-3.694-.523-5.22-1.432l-.374-.222-3.88 1.058 1.087-3.797-.243-.387A9.714 9.714 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                          </svg>
                          {lang === 'en' ? 'Send via WhatsApp' : 'Kirim via WhatsApp'}
                        </>
                      )}
                    </button>
                    <p className="kontak-form__footnote">
                      {lang === 'en'
                        ? 'WhatsApp is our primary communication channel. Please provide your email or phone so we can reach back.'
                        : 'WhatsApp adalah jalur utama pengiriman brief. Isi email atau nomor WhatsApp agar kami dapat menghubungi Anda.'}
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <aside className="kontak-info" aria-label={lang === 'en' ? 'Contact Information' : 'Informasi kontak'}>
              <div className="kontak-info__card">
                <h2 className="kontak-info__title">{lang === 'en' ? 'Direct Contact' : 'Hubungi Langsung'}</h2>
                <p className="kontak-info__desc">{lang === 'en' ? 'Choose your preferred communication channel.' : 'Pilih saluran komunikasi yang paling sesuai.'}</p>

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
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.557 4.116 1.529 5.843L.057 23.143a.75.75 0 00.917.916l5.356-1.461A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75c-1.91 0-3.694-.523-5.22-1.432l-.374-.222-3.88 1.058 1.087-3.797-.243-.387A9.714 9.714 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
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
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <circle cx="12" cy="12" r="4"/>
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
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
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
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
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <div className="kontak-response__title">{lang === 'en' ? 'Response Time' : 'Waktu Respons'}</div>
                  <div className="kontak-response__desc">{lang === 'en' ? '1–3 hours on working days (Mon–Sat, 08.00–20.00 WIB)' : '1-3 jam pada jam kerja (Senin-Sabtu, 08.00-20.00 WIB)'}</div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="kontak-payment">
                <h3 className="kontak-payment__title">{lang === 'en' ? 'Payment System' : 'Sistem Pembayaran'}</h3>
                <div className="kontak-payment__items">
                  <div className="kontak-payment__item">
                    <span className="kontak-payment__bullet" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    <span>{lang === 'en' ? '50% deposit before work starts' : 'DP 50% sebelum pengerjaan dimulai'}</span>
                  </div>
                  <div className="kontak-payment__item">
                    <span className="kontak-payment__bullet" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    <span>{lang === 'en' ? '50% balance before launch / go-live' : 'Pelunasan 50% sebelum rilis / go-live'}</span>
                  </div>
                  <div className="kontak-payment__item">
                    <span className="kontak-payment__bullet" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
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
