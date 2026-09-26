import { useEffect } from 'react'
import { useLanguage } from '../context/languageContextState'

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
 * Entrances start only after a target intersects the viewport. Doodle SVGs keep a
 * separate in-view state so their drawing loop pauses while they are off-screen.
 */
export function useScrollReveal(options: Options = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -15% 0px', watchKey } = options
  const { lang } = useLanguage()

  useEffect(() => {
    if (typeof window === 'undefined') return

    const revealSelector = '.reveal, .reveal--left, .reveal--right, .reveal--scale, .section-reveal'
    const doodleSelector = '.scribble-underline-svg, .continuous-line-svg, .process-line-svg, .doodle-badge__bg'

    // Reduced motion: show everything immediately and leave doodles static.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll(revealSelector).forEach((el) => el.classList.add('reveal--visible'))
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

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('reveal--visible')
          revealObserver.unobserve(entry.target)
        })
      },
      {
        threshold: isMobile ? 0.1 : threshold,
        rootMargin: isMobile ? '0px 0px -10% 0px' : rootMargin,
      },
    )

    const doodleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('doodle-in-view')
          doodleObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.05, rootMargin: '0px' },
    )

    const observe = () => {
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((el) => {
        if (!el.classList.contains('reveal--visible')) revealObserver.observe(el)
      })

      document.querySelectorAll<SVGElement>(doodleSelector).forEach((el) => {
        doodleObserver.observe(el)
      })
    }

    observe()
    const timer = setTimeout(observe, 50)

    return () => {
      clearTimeout(timer)
      revealObserver.disconnect()
      doodleObserver.disconnect()
    }
  }, [threshold, rootMargin, watchKey, lang])
}
