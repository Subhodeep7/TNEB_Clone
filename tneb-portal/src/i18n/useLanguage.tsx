import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { translations, type TranslationKey } from './translations'
import type { Language } from '../types'

interface LanguageContextType {
  language: Language
  t: TranslationKey
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('tneb-language')
    return (saved === 'en' || saved === 'ta') ? saved : 'ta'
  })

  useEffect(() => {
    localStorage.setItem('tneb-language', language)
    document.documentElement.lang = language
  }, [language])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ta' ? 'en' : 'ta')
  }

  const t = translations[language]

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
