import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ToastContainer from './components/Toast'
import ErrorBoundary from './components/ErrorBoundary'
import ScrollToTop from './components/ScrollToTop'
import { useToast } from './hooks/useToast'
import { LanguageProvider } from './context/LanguageContext'

// React.lazy code splitting per route
const Home           = lazy(() => import('./pages/Home'))
const Layanan        = lazy(() => import('./pages/Layanan'))
const Produk         = lazy(() => import('./pages/Produk'))
const Portofolio     = lazy(() => import('./pages/Portofolio'))
const TentangKami    = lazy(() => import('./pages/TentangKami'))
const Kontak         = lazy(() => import('./pages/Kontak'))
const InstagramPosts = lazy(() => import('./pages/InstagramPosts'))
const NotFound       = lazy(() => import('./pages/NotFound'))

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      role="status"
      aria-live="polite"
      aria-label="Memuat halaman..."
    >
      <div className="page-loader">
        <div className="page-loader__dot" />
        <div className="page-loader__dot" />
        <div className="page-loader__dot" />
      </div>
      <span className="sr-only">Memuat halaman...</span>
    </div>
  )
}

function ScrollRestorer() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])
  return null
}

function HashScroller() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const id = decodeURIComponent(hash.replace(/^#/, ''))
    if (!id) return

    let tries = 0
    let timer = 0

    const go = () => {
      const el = document.getElementById(id)
      if (!el) {
        if (tries++ < 24) timer = window.setTimeout(go, 50)
        return
      }
      const navRaw = getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')
      const nav = Number.parseInt(navRaw, 10) || 76
      const top = el.getBoundingClientRect().top + window.scrollY - nav - 16
      window.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
    }

    timer = window.setTimeout(go, 80)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}

function AnimatedRoutes({ addToast }: { addToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  const location = useLocation()

  return (
    <div key={location.pathname} className="page-enter">
      <ErrorBoundary resetKey={location.pathname}>
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/"           element={<Home />} />
            <Route path="/layanan"    element={<Layanan />} />
            <Route path="/produk"     element={<Produk />} />
            <Route path="/portofolio" element={<Portofolio />} />
            <Route path="/tentang"    element={<TentangKami />} />
            <Route path="/kontak"     element={<Kontak addToast={addToast} />} />
            <Route path="/ig-posts"   element={<InstagramPosts />} />
            <Route path="*"           element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export function AppContent() {
  const { toasts, addToast, removeToast } = useToast()

  return (
    <LanguageProvider>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', width: '100%' }}>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <ScrollRestorer />
          <HashScroller />
          <Navbar />
          <main id="main-content">
            <AnimatedRoutes addToast={addToast} />
          </main>
          <Footer />
          <ScrollToTop />
          <ToastContainer toasts={toasts} onRemove={removeToast} />
        </div>
    </LanguageProvider>
  )
}

function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>
}

export default App
