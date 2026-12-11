import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../../i18n/useLanguage'
import { useAuth } from '../../hooks/useAuth'
import { LanguageToggle } from '../ui/LanguageToggle'
import { Zap, Menu, X, LogOut } from 'lucide-react'

export function Header() {
  const { t } = useLanguage()
  const { user, signOut } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems: Array<{ label: string; href: string; external?: boolean }> = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.billCalculator, href: '/calculator' },
    { label: t.nav.eReceipt, href: '/e-receipt' },
    { label: t.nav.eInvoice, href: '/e-invoice' },
    { label: t.nav.quickPay, href: '/quickpay' },
    { label: t.nav.neftRtgs, href: '/neft-rtgs', external: true },
  ]

  const authItems: Array<{ label: string; href: string; external?: boolean }> = user
    ? [
        { label: t.nav.login, href: '/dashboard' },
      ]
    : [
        { label: t.nav.login, href: '/login' },
      ]

  const allItems = [...navItems, ...authItems]

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar with logo */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-teal-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-white rounded-xl p-2 shadow-md group-hover:shadow-lg transition-shadow">
              <Zap className="h-8 w-8 text-primary-500" />
            </div>
            <div className="text-white">
              <h1 className="text-xl font-bold tracking-tight leading-tight">
                TANGEDCO
              </h1>
              <p className="text-[10px] text-primary-200 font-medium tracking-wider uppercase">
                Tamil Nadu Electricity Board
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            {user && (
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
                  bg-white/20 hover:bg-white/30 text-white transition-all duration-200
                  border border-white/20 hover:border-white/40"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t.nav.logout}
              </button>
            )}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/20 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="bg-primary-500 border-b border-primary-400 shadow-md">
        <div className="max-w-7xl mx-auto px-4">
          <div className="hidden md:flex items-center gap-1 py-1">
            {allItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`
                  px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200
                  ${location.pathname === item.href
                    ? 'bg-white/25 text-white shadow-sm'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                  }
                `}
                {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b shadow-lg animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {allItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${location.pathname === item.href
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-700 hover:bg-gray-50'
                  }
                `}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t flex items-center gap-2">
              <LanguageToggle />
              {user && (
                <button
                  onClick={() => { signOut(); setMobileMenuOpen(false) }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
                    bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.nav.logout}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
