import { NavLink } from 'react-router-dom'
import { useLanguage } from '../context/languageContextState'
import './NgelamarSpotlight.css'

type CtaMode = 'detail' | 'download'

type Copy = {
  eyebrow: string
  title: string
  titleAccent: string
  intro: string
  ctaDetail: string
  ctaDownload: string
  downloadNote: string
  image: { src: string; alt: string }
}

const COPY: Record<'id' | 'en', Copy> = {
  id: {
    eyebrow: 'Rilis Terbaru dari IDKA',
    title: 'Kenalan sama',
    titleAccent: 'Ngelamar',
    intro:
      'Capek ngelamar kerja tapi riwayatnya berantakan? Ngelamar bantu kamu catat status, jadwal seleksi, dan tindak lanjut di satu tempat. Ada widget layar utama dan sinkron ke kalender HP. Gratis, tanpa iklan, data tetap milik kamu.',
    ctaDetail: 'Lihat Detail',
    ctaDownload: 'Unduh Ngelamar Gratis',
    downloadNote: 'Gratis. Tanpa iklan. Data kamu tetap milik kamu.',
    image: {
      src: '/ngelamar/ngelamar-promo-1.png?v=white',
      alt: 'Tampilan aplikasi Ngelamar di ponsel',
    },
  },
  en: {
    eyebrow: 'Latest Release from IDKA',
    title: 'Say hello to',
    titleAccent: 'Ngelamar',
    intro:
      'Tired of job hunting while your application history is a mess? Ngelamar helps you log statuses, selection dates, and follow-ups in one place. It includes home-screen widgets and phone-calendar sync. Free, no ads, and your data stays yours.',
    ctaDetail: 'See Details',
    ctaDownload: 'Download Ngelamar Free',
    downloadNote: 'Free. No ads. Your data stays yours.',
    image: {
      src: '/ngelamar/ngelamar-promo-1.png?v=white',
      alt: 'Ngelamar app running on a phone',
    },
  },
}

type Props = {
  cta?: CtaMode
  id?: string
}

export default function NgelamarSpotlight({ cta = 'detail', id }: Props) {
  const { lang } = useLanguage()
  const copy = lang === 'en' ? COPY.en : COPY.id

  return (
    <section
      id={id}
      className="section ngelamar-spotlight"
      aria-labelledby="ngelamar-spotlight-heading"
    >
      <div className="container">
        <div className="ngelamar-hero reveal">
          <figure className="ngelamar-hero__media">
            <img src={copy.image.src} alt={copy.image.alt} />
          </figure>
          <div className="ngelamar-hero__overlay">
            <div className="ngelamar-hero__copy">
              <div className="ngelamar-hero__tag doodle-tag">
                <span>{copy.eyebrow}</span>
              </div>
              <h2 id="ngelamar-spotlight-heading" className="ngelamar-hero__title">
                {copy.title} <span className="ngelamar-hero__accent">{copy.titleAccent}</span>
              </h2>
              <p className="ngelamar-hero__intro">{copy.intro}</p>
              <div className="ngelamar-hero__actions">
                {cta === 'download' ? (
                  <a
                    href="/Ngelamar.apk"
                    download="Ngelamar.apk"
                    className="ngelamar-spotlight__btn ngelamar-spotlight__btn--primary"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span>{copy.ctaDownload}</span>
                  </a>
                ) : (
                  <NavLink
                    to="/produk"
                    className="ngelamar-spotlight__btn ngelamar-spotlight__btn--primary"
                  >
                    <span>{copy.ctaDetail}</span>
                    <svg viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M 2 7 Q 10 3, 18 7 M 15 2 L 21 7 L 15 12" />
                    </svg>
                  </NavLink>
                )}
              </div>
              {cta === 'download' && (
                <p className="ngelamar-hero__note">{copy.downloadNote}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
