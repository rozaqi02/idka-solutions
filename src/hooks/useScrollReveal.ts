import { useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'

type Options = {
  threshold?: number
  rootMargin?: string
  /**
   * Optional key that changes when the DOM of reveal targets changes
   * (e.g. portfolio filter). Prefer a primitive over an array.
   */
  watchKey?: string | number | boolean
}

/**
 * One-shot, non-blocking section and content reveal.
 * Sections keep their normal layout and remain scrollable while the visual entrance
 * plays once as they approach the viewport.
 */
export function useScrollReveal(options: Options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -15% 0px', watchKey } = options
  const { lang } = useLanguage()

  useEffect(() => {
    if (typeof window === 'undefined') return

    // Reduced motion: show everything immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document
        .querySelectorAll('.reveal, .reveal--left, .reveal--right, .reveal--scale, .section-reveal')
        .forEach((el) => el.classList.add('reveal--visible'))
      return
    }

    const isMobile = window.matchMedia('(max-width: 768px), (pointer: coarse)').matches

    document.querySelectorAll<HTMLElement>('main section:not([data-hero-enter]), footer').forEach((section, index) => {
      section.classList.add('section-reveal', `section-reveal--${index % 4}`)
    })

    document
      .querySelectorAll<HTMLElement>(
        '.artistic-grid, .porto-grid, .packages-grid, .artistic-packages-grid, .process-list, .faq-list, .kontak-info, .portfolio-preview-grid',
      )
      .forEach((grid) => {
        Array.from(grid.children).forEach((child, i) => {
          const node = child as HTMLElement
          if (!node.style.getPropertyValue('--stagger')) {
            node.style.setProperty('--stagger', `${Math.min(i, 8) * 70}ms`)
          }
        })
      })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('reveal--visible')
          observer.unobserve(entry.target)
        })
      },
      {
        threshold: isMobile ? 0.1 : threshold,
        rootMargin: isMobile ? '0px 0px -10% 0px' : rootMargin,
      },
    )

    const observe = () => {
      document
        .querySelectorAll<HTMLElement>('.reveal, .reveal--left, .reveal--right, .reveal--scale, .section-reveal')
        .forEach((el) => {
          const rect = el.getBoundingClientRect()
          const inViewport = rect.top < window.innerHeight + 120 && rect.bottom > -120
          if (inViewport || el.classList.contains('reveal--visible')) {
            el.classList.add('reveal--visible')
          } else {
            observer.observe(el)
          }
        })
    }

    observe()
    const timer = setTimeout(observe, 50)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [threshold, rootMargin, watchKey, lang])
}
