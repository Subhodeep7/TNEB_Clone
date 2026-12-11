import { Languages } from 'lucide-react'
import { useLanguage } from '../../i18n/useLanguage'

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button
      onClick={toggleLanguage}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
        bg-white/20 hover:bg-white/30 text-white transition-all duration-200
        border border-white/20 hover:border-white/40"
      title={language === 'ta' ? 'Switch to English' : 'தமிழுக்கு மாற்று'}
    >
      <Languages className="h-3.5 w-3.5" />
      {language === 'ta' ? 'EN' : 'தமிழ்'}
    </button>
  )
}
