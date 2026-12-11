import { useState } from 'react'
import { Link } from 'react-router-dom'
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
import { KeyRound, ArrowLeft, CheckCircle, Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
  const { t } = useLanguage()
  const { resetPassword } = useAuth()
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(z.object({
      email: z.string().email(t.register.invalidEmail),
    })),
  })

  const onSubmit = async (data: { email: string }) => {
    setError(null)
    setLoading(true)
    const { error: resetError } = await resetPassword(data.email)
    setLoading(false)

    if (resetError) {
      setError(t.forgot.resetError)
    } else {
      setSent(true)
    }
  }

  return (
    <PageWrapper>
      <div className="max-w-lg mx-auto px-4 py-16">
        <Card
          title={t.forgot.title}
          headerRight={<KeyRound className="h-5 w-5 text-white/80" />}
        >
          {sent ? (
            <div className="text-center py-8">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{t.forgot.resetSent}</h3>
              <p className="text-sm text-gray-500 mb-6">
                {t.forgot.desc}
              </p>
              <Link to="/login">
                <Button icon={<ArrowLeft className="h-4 w-4" />}>
                  {t.forgot.backToLogin}
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-600 mb-6">{t.forgot.desc}</p>

              {error && (
                <Alert variant="error" className="mb-4" onClose={() => setError(null)}>
                  {error}
                </Alert>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input
                  type="email"
                  label={t.forgot.emailLabel}
                  icon={<Mail className="h-4 w-4" />}
                  placeholder="your@email.com"
                  error={errors.email?.message}
                  {...register('email')}
                />

                <div className="flex items-center gap-3 pt-2">
                  <Button type="submit" loading={loading}>
                    {t.forgot.sendReset}
                  </Button>
                  <Link to="/login">
                    <Button variant="ghost" type="button" icon={<ArrowLeft className="h-4 w-4" />}>
                      {t.forgot.backToLogin}
                    </Button>
                  </Link>
                </div>
              </form>
            </>
          )}
        </Card>
      </div>
    </PageWrapper>
  )
}
