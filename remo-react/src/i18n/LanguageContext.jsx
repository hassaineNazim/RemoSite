import { createContext, useContext, useState, useEffect } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      // Check query param e.g. ?lang=ar (takes priority for shared links & SEO)
      const params = new URLSearchParams(window.location.search)
      const qLang = params.get('lang')
      if (qLang && (qLang === 'fr' || qLang === 'ar' || qLang === 'en')) {
        return qLang
      }
      const saved = localStorage.getItem('remo_lang')
      if (saved && (saved === 'fr' || saved === 'ar' || saved === 'en')) {
        return saved
      }
    } catch {
      // ignore
    }
    return 'fr'
  })

  useEffect(() => {
    try {
      localStorage.setItem('remo_lang', lang)
    } catch {
      // ignore
    }

    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'

    if (lang === 'ar') {
      document.body.classList.add('rtl-layout')
    } else {
      document.body.classList.remove('rtl-layout')
    }
  }, [lang])

  const setLang = (newLang) => {
    if (newLang === 'fr' || newLang === 'ar' || newLang === 'en') {
      setLangState(newLang)
    }
  }

  const t = translations[lang] || translations.fr
  const isRTL = lang === 'ar'

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

/* eslint-disable-next-line react-refresh/only-export-components */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
