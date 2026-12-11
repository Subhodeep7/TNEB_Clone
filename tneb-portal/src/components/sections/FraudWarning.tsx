import { useLanguage } from '../../i18n/useLanguage'
import { AlertTriangle, X } from 'lucide-react'
import { useState } from 'react'

export function FraudWarning() {
  const { t } = useLanguage()
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-gradient-to-r from-red-50 to-amber-50 border border-red-200 rounded-xl p-4 animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="shrink-0 bg-red-100 rounded-full p-2">
          <AlertTriangle className="h-5 w-5 text-red-600 animate-pulse-gentle" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-red-800 mb-1">{t.info.fraudWarning}</h3>
          <p className="text-xs text-red-700 leading-relaxed">{t.info.fraudMessage}</p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="shrink-0 p-1 rounded-full hover:bg-red-100 transition-colors"
        >
          <X className="h-4 w-4 text-red-400" />
        </button>
      </div>
    </div>
  )
}
