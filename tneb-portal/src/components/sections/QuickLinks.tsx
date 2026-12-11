import { useLanguage } from '../../i18n/useLanguage'
import { ExternalLink, Link2 } from 'lucide-react'

export function QuickLinks() {
  const { t } = useLanguage()

  const links = [
    { label: t.info.tnpdcl, href: 'https://www.tnpdcl.org/' },
    { label: t.info.tantransco, href: 'http://www.tantransco.org/' },
    { label: t.info.tnebltd, href: 'http://www.tnebltd.org/' },
  ]

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Link2 className="h-4 w-4 text-teal-500" />
        <h4 className="text-sm font-bold text-gray-800">{t.info.usefulLinks}</h4>
      </div>
      <div className="space-y-2">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-primary-600 hover:text-primary-800
              hover:bg-primary-50 px-2 py-1.5 rounded-lg transition-colors group"
          >
            <ExternalLink className="h-3 w-3 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}
