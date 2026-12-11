import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '../i18n/useLanguage'
import { useAuth } from '../hooks/useAuth'
import { supabase } from '../lib/supabase'
import { PageWrapper } from '../components/layout/PageWrapper'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Alert } from '../components/ui/Alert'
import { UserPlus, Search, ArrowLeft, CheckCircle } from 'lucide-react'

export default function RegisterPage() {
  const { t, language } = useLanguage()
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState<1 | 2>(1)
  const [consumerNumber, setConsumerNumber] = useState('')
  const [consumerFound, setConsumerFound] = useState(false)
  const [consumerError, setConsumerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const step1Schema = z.object({
    consumerNo: z.string().min(1, t.register.requiredField),
  })

  const step2Schema = z.object({
    fullName: z.string().min(1, t.register.requiredField),
    email: z.string().email(t.register.invalidEmail),
    mobile: z.string().min(10, t.register.invalidMobile).max(15),
    password: z.string().min(6, t.register.passwordMin),
    confirmPassword: z.string(),
    terms: z.literal(true, { errorMap: () => ({ message: t.register.requiredField }) }),
  }).refine((data) => data.password === data.confirmPassword, {
    message: t.register.passwordMismatch,
    path: ['confirmPassword'],
  })

  const step1Form = useForm({ resolver: zodResolver(step1Schema) })
  const step2Form = useForm({ resolver: zodResolver(step2Schema) })

  const handleStep1 = async (data: { consumerNo: string }) => {
    setConsumerError('')
    setLoading(true)
    setConsumerNumber(data.consumerNo)

    try {
      const { data: existing, error: checkError } = await supabase
        .from('profiles')
        .select('consumer_number')
        .eq('consumer_number', data.consumerNo)
        .single()

      if (existing) {
        setConsumerError(language === 'en'
          ? 'This consumer number is already registered'
          : 'இந்த நுகர்வோர் எண் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது')
        setLoading(false)
        return
      }

      if (checkError && checkError.code !== 'PGRST116') {
        setConsumerError(t.register.consumerNotFound)
        setLoading(false)
        return
      }

      setConsumerFound(true)
      setStep(2)
    } catch {
      setConsumerError(t.register.consumerNotFound)
    } finally {
      setLoading(false)
    }
  }

  const handleStep2 = async (data: {
    fullName: string
    email: string
    mobile: string
    password: string
  }) => {
    setError(null)
    setLoading(true)

    const { error: signUpError } = await signUp(data.email, data.password, {
      full_name: data.fullName,
      consumer_number: consumerNumber,
      mobile: data.mobile,
      language,
    })

    setLoading(false)

    if (signUpError) {
      setError(signUpError)
    } else {
      setSuccess(true)
    }
  }

  if (success) {
    return (
      <PageWrapper>
        <div className="max-w-lg mx-auto px-4 py-16">
          <Card>
            <div className="text-center py-8">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">{t.register.registrationSuccess}</h2>
              <p className="text-sm text-gray-500 mb-6">
                {language === 'ta'
                  ? 'உங்கள் மின்னஞ்சலை சரிபார்த்து கடவுச்சொல்லை அமைக்கவும்.'
                  : 'Check your email to set your password.'}
              </p>
              <Button onClick={() => navigate('/login')}>
                {t.register.backToLogin}
              </Button>
            </div>
          </Card>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Card title={t.register.title} headerRight={<UserPlus className="h-5 w-5 text-white/80" />}>
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${step >= 1 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                1
              </div>
              <span className="text-xs font-semibold hidden sm:inline">{t.register.step1Title}</span>
            </div>
            <div className={`w-12 h-0.5 ${step >= 2 ? 'bg-primary-500' : 'bg-gray-200'}`} />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${step >= 2 ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                2
              </div>
              <span className="text-xs font-semibold hidden sm:inline">{t.register.step2Title}</span>
            </div>
          </div>

          {error && <Alert variant="error" className="mb-4" onClose={() => setError(null)}>{error}</Alert>}
          {consumerError && <Alert variant="error" className="mb-4" onClose={() => setConsumerError('')}>{consumerError}</Alert>}

          {/* Step 1: Consumer Verification */}
          {step === 1 && (
            <form onSubmit={step1Form.handleSubmit(handleStep1)} className="space-y-4">
              <p className="text-sm text-gray-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
                {t.register.step1Desc}
              </p>
              <Input
                label={t.register.consumerNumber}
                icon={<Search className="h-4 w-4" />}
                placeholder="e.g., 012345678"
                error={step1Form.formState.errors.consumerNo?.message}
                {...step1Form.register('consumerNo')}
              />
              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" loading={loading}>
                  {t.register.checkDetail}
                </Button>
                <Link to="/login">
                  <Button variant="ghost" type="button" icon={<ArrowLeft className="h-4 w-4" />}>
                    {t.register.backToLogin}
                  </Button>
                </Link>
              </div>
            </form>
          )}

          {/* Step 2: Registration Form */}
          {step === 2 && consumerFound && (
            <form onSubmit={step2Form.handleSubmit(handleStep2)} className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                {t.register.consumerFound}: <strong>{consumerNumber}</strong>
              </div>

              <Input
                label={t.register.fullName}
                placeholder={language === 'ta' ? 'முழு பெயர்' : 'Enter your full name'}
                error={step2Form.formState.errors.fullName?.message}
                {...step2Form.register('fullName')}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="email"
                  label={t.register.email}
                  placeholder="email@example.com"
                  error={step2Form.formState.errors.email?.message}
                  {...step2Form.register('email')}
                />
                <Input
                  type="tel"
                  label={t.register.mobile}
                  placeholder="9876543210"
                  error={step2Form.formState.errors.mobile?.message}
                  {...step2Form.register('mobile')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="password"
                  label={t.register.newPassword}
                  error={step2Form.formState.errors.password?.message}
                  {...step2Form.register('password')}
                />
                <Input
                  type="password"
                  label={t.register.confirmPassword}
                  error={step2Form.formState.errors.confirmPassword?.message}
                  {...step2Form.register('confirmPassword')}
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                  {...step2Form.register('terms')}
                />
                <span className="text-sm text-gray-600">{t.register.termsAgree}</span>
              </label>
              {step2Form.formState.errors.terms && (
                <p className="text-xs text-red-500">{step2Form.formState.errors.terms.message}</p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" loading={loading}>
                  {t.register.registerBtn}
                </Button>
                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => setStep(1)}
                  icon={<ArrowLeft className="h-4 w-4" />}
                >
                  {t.register.backToLogin}
                </Button>
              </div>
            </form>
          )}
        </Card>
      </div>
    </PageWrapper>
  )
}
