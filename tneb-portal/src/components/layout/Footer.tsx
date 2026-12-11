import { useLanguage } from '../../i18n/useLanguage'
import { Zap, ExternalLink } from 'lucide-react'

export function Footer() {
  const { t } = useLanguage()

  const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/TANGEDCOOffcl', color: 'hover:bg-blue-600' },
    { name: 'Twitter', href: 'https://twitter.com/TANGEDCO_Offcl', color: 'hover:bg-sky-500' },
    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCrxNwnwxRy3EYOzy3iXsiUw', color: 'hover:bg-red-600' },
    { name: 'Instagram', href: 'https://www.instagram.com/tangedco_official', color: 'hover:bg-pink-500' },
  ]

  const footerLinks = [
    { label: t.footer.aboutUs, href: 'https://www.tnpdcl.org/en/tnpdcl/about-us/tnpdcl-profile/' },
    { label: t.footer.contactUs, href: 'https://www.tnpdcl.org/en/tnpdcl/reach-us/contact-information/' },
    { label: t.footer.cyberSecurity, href: '#' },
    { label: t.footer.privacyPolicy, href: '#' },
  ]

  return (
    <footer className="bg-gradient-to-b from-primary-700 to-primary-900 text-white mt-auto">
      {/* Social Links */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-sm font-semibold text-primary-200 mb-4">
            {t.footer.followUs}
          </p>
          <div className="flex justify-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                  transition-all duration-200 hover:scale-110 ${link.color}`}
                title={link.name}
              >
                <span className="text-xs font-bold">{link.name[0]}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary-200 hover:text-white transition-colors flex items-center gap-1"
            >
              {link.label}
              <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary-300" />
            <span className="text-sm text-primary-300">{t.footer.copyright}</span>
          </div>
          <p className="text-xs text-primary-400">
            Government of Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  )
}
