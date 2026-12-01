import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/motion.css'
import './styles/enterprise-polish.css'
import App from './App.tsx'

// The build ships rendered content; mount interactive UI with the saved language.
document.documentElement.classList.add('app-ready')

// Optional production analytics — set VITE_GA_MEASUREMENT_ID and/or VITE_CLARITY_ID in Vercel env vars.
const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim()
if (gaId && typeof window !== 'undefined') {
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
  document.head.appendChild(s)
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
  w.dataLayer = w.dataLayer || []
  w.gtag = function gtag(...args: unknown[]) {
    w.dataLayer.push(args)
  }
  w.gtag('js', new Date())
  w.gtag('config', gaId)
}

const clarityId = import.meta.env.VITE_CLARITY_ID?.trim()
if (clarityId && typeof window !== 'undefined') {
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`
  document.head.appendChild(s)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
