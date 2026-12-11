import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage'
import { PageWrapper } from '../components/layout/PageWrapper'
import { Button } from '../components/ui/Button'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  const { t, language } = useLanguage()

  return (
    <PageWrapper>
      <div className="flex items-center justify-center min-h-[60vh] px-4">
        <div className="text-center animate-fade-in">
          <div className="text-8xl font-black text-primary-200 mb-4">404</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {language === 'ta' ? 'பக்கம் கிடைக்கவில்லை' : 'Page Not Found'}
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            {language === 'ta'
              ? 'நீங்கள் தேடும் பக்கம் இருக்கவில்லை அல்லது நகர்த்தப்பட்டிருக்கலாம்.'
              : 'The page you are looking for does not exist or may have been moved.'}
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link to="/">
              <Button icon={<Home className="h-4 w-4" />}>
                {t.nav.home}
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => window.history.back()}
              icon={<ArrowLeft className="h-4 w-4" />}
            >
              {t.common.back}
            </Button>
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
