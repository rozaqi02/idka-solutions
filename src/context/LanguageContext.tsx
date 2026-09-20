import { useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Lang } from '../data/translations'
import { LanguageContext } from './languageContextState'

const STORAGE_KEY = 'idka-lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'id' || saved === 'en') return saved
    } catch {
      // ignore
    }
    return 'id' // primary audience and static SEO metadata are Indonesian
  })

  useEffect(() => {
    document.documentElement.lang = lang === 'id' ? 'id' : 'en'
    document.querySelector<HTMLMetaElement>('meta[property="og:locale"]')
      ?.setAttribute('content', lang === 'id' ? 'id_ID' : 'en_US')
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }, [])

  const toggle = useCallback(() => {
    setLang(lang === 'en' ? 'id' : 'en')
  }, [lang, setLang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}
