import { useEffect, useRef, useState } from 'react'

function seed(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return value
  return (match[1].includes('.') ? '0.0' : '0') + match[2]
}

export default function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(() => seed(value))

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value)
      return
    }

    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/)
    if (!match) {
      setShown(value)
      return
    }

    const target = Number(match[1])
    const suffix = match[2]
    const isFloat = match[1].includes('.')
    setShown((isFloat ? '0.0' : '0') + suffix)

    let raf = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const duration = 1100
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration)
          const eased = 1 - (1 - t) ** 3
          const current = target * eased
          setShown((isFloat ? current.toFixed(1) : String(Math.round(current))) + suffix)
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <span ref={ref} className={`count-up${className ? ` ${className}` : ''}`}>
      {shown}
    </span>
  )
}
