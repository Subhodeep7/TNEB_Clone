import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useLanguage } from '../i18n/useLanguage'
import { supabase } from '../lib/supabase'
import { PageWrapper } from '../components/layout/PageWrapper'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Alert } from '../components/ui/Alert'
import { Captcha } from '../components/ui/Captcha'
import { Zap, Search, CreditCard, Smartphone, Building2 } from 'lucide-react'

interface BillData {
  id: string
  bill_period: string
  amount: number
  due_date: string
  status: string
}

export default function QuickPayPage() {
  const { t } = useLanguage()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [captchaValue, setCaptchaValue] = useState('')
  const [captchaError, setCaptchaError] = useState('')
  const [bills, setBills] = useState<BillData[]>([])
  const [selectedBill, setSelectedBill] = useState<BillData | null>(null)
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(z.object({
      consumerNo: z.string().min(1, t.register.requiredField),
    })),
  })

  const handleCaptchaVerify = useCallback((value: string) => {
    setCaptchaValue(value)
    setCaptchaError('')
  }, [])

  const onSubmit = async (data: { consumerNo: string }) => {
    setError(null)
    setCaptchaError('')

    if (!captchaValue) {
      setCaptchaError(t.login.captchaRequired)
      return
    }

    setLoading(true)
    try {
      const { data: billData, error: fetchError } = await supabase
        .from('bills')
        .select('*')
        .eq('consumer_number', data.consumerNo)
        .eq('status', 'pending')
        .order('due_date', { ascending: false })

      if (fetchError) throw fetchError

      if (!billData || billData.length === 0) {
        setError(t.dashboard.noBills)
      } else {
        setBills(billData)
      }
    } catch {
      setError(t.common.error)
    } finally {
      setLoading(false)
    }
  }

  const handlePayment = async () => {
    if (!selectedBill || !paymentMethod) return

    setLoading(true)
    try {
      const { error: payError } = await supabase
        .from('payments')
        .insert({
          bill_id: selectedBill.id,
          consumer_number: bills[0]?.id ? selectedBill.id : '',
          amount: selectedBill.amount,
          payment_method: paymentMethod,
          status: 'initiated',
        })

      if (payError) throw payError

      setSelectedBill(null)
      setPaymentMethod(null)
      setBills([])
    } catch {
      setError(t.common.error)
    } finally {
      setLoading(false)
    }
  }

  const paymentMethods = [
    { id: 'upi', label: t.quickPay.upi, icon: Smartphone, color: 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100' },
    { id: 'card', label: t.quickPay.card, icon: CreditCard, color: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100' },
    { id: 'netbanking', label: t.quickPay.netBanking, icon: Building2, color: 'bg-teal-50 border-teal-200 text-teal-700 hover:bg-teal-100' },
  ]

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-6 animate-fade-in">
          <h1 className="text-2xl font-bold text-primary-700">{t.quickPay.title}</h1>
          <p className="text-sm text-gray-500 mt-1">{t.quickPay.subtitle}</p>
        </div>

        <Card subtitle={t.quickPay.desc}>
          {error && (
            <Alert variant="error" className="mb-4" onClose={() => setError(null)}>
              {error}
            </Alert>
          )}

          {bills.length === 0 ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <Input
                label={t.quickPay.consumerNumber}
                icon={<Search className="h-4 w-4" />}
                placeholder="e.g., 012345678"
                error={errors.consumerNo?.message}
                {...register('consumerNo')}
              />

              <div>
                <label className="block text-sm font-semibold text-primary-700 mb-1.5">
                  {t.login.captchaLabel}
                </label>
                <Captcha onVerify={handleCaptchaVerify} error={captchaError} />
              </div>

              <Button type="submit" loading={loading} icon={<Zap className="h-4 w-4" />}>
                {t.quickPay.submit}
              </Button>
            </form>
          ) : (
            <div className="space-y-5">
              {/* Bill List */}
              <div className="space-y-3">
                {bills.map((bill) => (
                  <div
                    key={bill.id}
                    onClick={() => setSelectedBill(bill)}
                    className={`
                      border-2 rounded-xl p-4 cursor-pointer transition-all duration-200
                      ${selectedBill?.id === bill.id
                        ? 'border-primary-500 bg-primary-50 shadow-md'
                        : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500">{t.dashboard.billPeriod}</p>
                        <p className="text-sm font-semibold text-gray-800">{bill.bill_period}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{t.dashboard.amount}</p>
                        <p className="text-lg font-bold text-primary-600">₹{bill.amount.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500">
                        {t.dashboard.dueDate}: {new Date(bill.due_date).toLocaleDateString()}
                      </p>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                        {t.dashboard.pending}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Payment Method Selection */}
              {selectedBill && (
                <div className="animate-slide-up">
                  <h3 className="text-sm font-bold text-gray-800 mb-3">{t.quickPay.payWith}</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`
                          flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200
                          ${paymentMethod === method.id
                            ? 'border-primary-500 bg-primary-50 shadow-md scale-[1.02]'
                            : method.color
                          }
                        `}
                      >
                        <method.icon className="h-6 w-6" />
                        <span className="text-xs font-semibold">{method.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <Button
                      onClick={handlePayment}
                      loading={loading}
                      disabled={!paymentMethod}
                      icon={<Zap className="h-4 w-4" />}
                      size="lg"
                    >
                      {t.dashboard.payNow} ₹{selectedBill.amount.toFixed(2)}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => { setSelectedBill(null); setPaymentMethod(null) }}
                    >
                      {t.common.cancel}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <Link to="/login" className="text-sm font-semibold text-primary-600 hover:text-primary-800">
              {t.register.backToLogin} →
            </Link>
          </div>
        </Card>
      </div>
    </PageWrapper>
  )
}
