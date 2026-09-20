import { useEffect } from 'react'
import { useLanguage } from '../context/languageContextState'

/**
 * One-shot hero entrance for [data-hero-enter="variant"].
 * - Desktop: creative per-route keyframes (see hero-enter.css)
 * - Mobile / coarse pointer: .hero-in--lite (opacity + translate only)
 * - Starts only when the hero intersects the viewport
 * - Settles after the longer entrance finishes and drops will-change
 */
export function useHeroEnter() {
  const { lang } = useLanguage()

  useEffect(() => {
    const roots = document.querySelectorAll<HTMLElement>('[data-hero-enter]')
    if (roots.length === 0) return

    const liteMq = window.matchMedia(
      '(max-width: 768px), (prefers-reduced-motion: reduce), (hover: none) and (pointer: coarse)',
    )
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)')

    let cancelled = false
    let settleTimer = 0

    const applyLite = () => {
      roots.forEach((el) => {
        el.classList.toggle('hero-in--lite', liteMq.matches)
      })
    }
    applyLite()

    const play = (el: HTMLElement) => {
      if (cancelled) return

      // If hero is already settled from a previous run (e.g. language switch), keep it settled instantly.
      if (el.classList.contains('hero-in--settled')) {
        el.classList.add('hero-in--play')
        return
      }

      el.classList.remove('hero-in--play', 'hero-in--settled')
      void el.offsetWidth
      if (reduceMq.matches) {
        el.classList.add('hero-in--play', 'hero-in--settled')
        return
      }
      el.classList.add('hero-in--play')

      window.clearTimeout(settleTimer)
      // Let the slower entrance and final ink-written words finish before settling.
      settleTimer = window.setTimeout(() => {
        if (cancelled) return
        el.classList.add('hero-in--settled')
      }, liteMq.matches ? 3400 : 4200)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          play(entry.target as HTMLElement)
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px' },
    )

    roots.forEach((el) => observer.observe(el))

    const onLiteChange = () => applyLite()
    liteMq.addEventListener('change', onLiteChange)

    return () => {
      cancelled = true
      window.clearTimeout(settleTimer)
      observer.disconnect()
      liteMq.removeEventListener('change', onLiteChange)
    }
  }, [lang])
}
