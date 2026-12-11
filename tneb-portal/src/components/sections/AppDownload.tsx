import { useLanguage } from '../../i18n/useLanguage'
import { Smartphone, Apple, QrCode } from 'lucide-react'

export function AppDownload() {
  const { t } = useLanguage()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="bg-white rounded-xl border border-gray-100 p-5 text-center hover:shadow-md transition-shadow group">
        <div className="bg-green-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
          <Smartphone className="h-7 w-7 text-green-600" />
        </div>
        <h4 className="text-sm font-bold text-gray-800 mb-1">{t.info.androidApp}</h4>
        <div className="bg-gray-100 rounded-lg p-3 inline-block mb-2">
          <QrCode className="h-16 w-16 text-gray-400" />
        </div>
        <p className="text-[10px] text-gray-400 mt-2">
          {t.info.installationGuide}
        </p>
      </div>
      <div className="bg-white rounded-xl border border-gray-100 p-5 text-center hover:shadow-md transition-shadow group">
        <div className="bg-gray-50 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
          <Apple className="h-7 w-7 text-gray-800" />
        </div>
        <h4 className="text-sm font-bold text-gray-800 mb-1">{t.info.iosApp}</h4>
        <div className="bg-gray-100 rounded-lg p-3 inline-block mb-2">
          <QrCode className="h-16 w-16 text-gray-400" />
        </div>
        <p className="text-[10px] text-gray-400 mt-2">
          {t.info.installationGuide}
        </p>
      </div>
    </div>
  )
}
