import { useState, useEffect } from 'react'
import { useLanguage } from '../context/languageContextState'
import './ScrollToTop.css'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const { lang } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      const root = document.scrollingElement || document.documentElement
      setVisible(root.scrollTop > 400)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      type="button"
      className={`scroll-top${visible ? ' scroll-top--visible' : ''}`}
      onClick={scrollUp}
      aria-label={lang === 'en' ? 'Back to top' : 'Kembali ke atas'}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  )
}
