import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '../i18n/useLanguage'
import { useAuth } from '../hooks/useAuth'
import { PageWrapper } from '../components/layout/PageWrapper'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Alert } from '../components/ui/Alert'
import { Captcha } from '../components/ui/Captcha'
import { StatsBar } from '../components/sections/StatsBar'
import { FraudWarning } from '../components/sections/FraudWarning'
import { AppDownload } from '../components/sections/AppDownload'
import { QuickLinks } from '../components/sections/QuickLinks'
import { User, Lock, Zap, Shield } from 'lucide-react'

export default function LoginPage() {
  const { t } = useLanguage()
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [captchaValue, setCaptchaValue] = useState('')
  const [captchaError, setCaptchaError] = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(z.object({
      userId: z.string().min(1, t.login.captchaRequired),
      password: z.string().min(1, t.login.captchaRequired),
    })),
  })

  const handleCaptchaVerify = useCallback((value: string) => {
    setCaptchaValue(value)
    setCaptchaError('')
  }, [])

  const onSubmit = async (data: { userId: string; password: string }) => {
    setError(null)
    setCaptchaError('')

    if (!captchaValue) {
      setCaptchaError(t.login.captchaRequired)
      return
    }

    setLoading(true)
    const { error: authError } = await signIn(data.userId, data.password)
    setLoading(false)

    if (authError) {
      setError(t.login.invalidCredentials)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Pay early notice */}
        <div className="text-center mb-6 animate-fade-in">
          <p className="text-sm font-semibold text-primary-600 bg-primary-50 inline-block px-4 py-2 rounded-full">
            {t.login.payEarly}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Login Card */}
          <div className="lg:col-span-7">
            <Card
              title={t.login.title}
              subtitle={t.login.subtitle}
              headerRight={<Shield className="h-5 w-5 text-white/80" />}
            >
              {error && (
                <Alert variant="error" className="mb-4" onClose={() => setError(null)}>
                  {error}
                </Alert>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input
                  label={t.login.userId}
                  icon={<User className="h-4 w-4" />}
                  placeholder="Enter your user ID"
                  error={errors.userId?.message}
                  {...register('userId')}
                />

                <Input
                  type="password"
                  label={t.login.password}
                  icon={<Lock className="h-4 w-4" />}
                  placeholder="Enter your password"
                  error={errors.password?.message}
                  {...register('password')}
                />

                <div>
                  <label className="block text-sm font-semibold text-primary-700 mb-1.5">
                    {t.login.captchaLabel}
                  </label>
                  <Captcha onVerify={handleCaptchaVerify} error={captchaError} />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <Button
                    type="submit"
                    loading={loading}
                    icon={<Zap className="h-4 w-4" />}
                    size="lg"
                  >
                    {t.login.submit}
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-gray-100">
                  <Link
                    to="/register"
                    className="text-sm font-semibold text-primary-600 hover:text-primary-800 transition-colors"
                  >
                    {t.login.newUser}
                  </Link>
                  <span className="hidden sm:inline text-gray-300">|</span>
                  <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-primary-600 hover:text-primary-800 transition-colors"
                  >
                    {t.login.forgotPassword}
                  </Link>
                </div>
              </form>

              <div className="mt-4 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-500 font-medium">
                  {t.login.maintenanceTime}
                </p>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-5">
            <AppDownload />
            <QuickLinks />
            <StatsBar />
          </div>
        </div>

        {/* Fraud Warning */}
        <div className="mt-6">
          <FraudWarning />
        </div>
      </div>
    </PageWrapper>
  )
}
