import { useLanguage } from '../i18n/useLanguage'
import { useAuth } from '../hooks/useAuth'
import { useConsumer } from '../hooks/useConsumer'
import { PageWrapper } from '../components/layout/PageWrapper'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Alert } from '../components/ui/Alert'
import { PageSpinner } from '../components/ui/Spinner'
import {
  User, Zap, Receipt, CreditCard, Clock,
  CheckCircle, AlertCircle, ArrowRight
} from 'lucide-react'

export default function DashboardPage() {
  const { t } = useLanguage()
  const { user } = useAuth()
  const { bills, payments, loading, error } = useConsumer(user?.consumerNumber)

  if (loading) {
    return (
      <PageWrapper>
        <PageSpinner text={t.common.loading} />
      </PageWrapper>
    )
  }

  const pendingBills = bills.filter(b => b.status === 'pending' || b.status === 'overdue')
  const paidBills = bills.filter(b => b.status === 'paid')
  const totalDue = pendingBills.reduce((sum, b) => sum + b.amount, 0)

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-6 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary-100 w-12 h-12 rounded-2xl flex items-center justify-center">
              <User className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {t.dashboard.welcome}, {user?.fullName || 'User'}!
              </h1>
              <p className="text-sm text-gray-500">
                {user?.consumerNumber}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <Alert variant="error" className="mb-4">{error}</Alert>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-primary-100">{t.dashboard.amount}</p>
                <p className="text-2xl font-bold">₹{totalDue.toFixed(2)}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <Zap className="h-6 w-6" />
              </div>
            </div>
            <p className="text-xs text-primary-200 mt-2">
              {pendingBills.length} {t.dashboard.pending.toLowerCase()}
            </p>
          </div>

          <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-teal-100">{t.dashboard.outstandingBills}</p>
                <p className="text-2xl font-bold">{pendingBills.length}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <Receipt className="h-6 w-6" />
              </div>
            </div>
            <p className="text-xs text-teal-200 mt-2">
              {paidBills.length} {t.dashboard.paid.toLowerCase()}
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-100">{t.dashboard.paymentHistory}</p>
                <p className="text-2xl font-bold">{payments.length}</p>
              </div>
              <div className="bg-white/20 p-3 rounded-xl">
                <CreditCard className="h-6 w-6" />
              </div>
            </div>
            <p className="text-xs text-green-200 mt-2">
              {payments.filter(p => p.status === 'success').length} successful
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Bills */}
          <Card title={t.dashboard.outstandingBills}>
            {pendingBills.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <p className="text-sm text-gray-500">{t.dashboard.noBills}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {pendingBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${bill.status === 'overdue' ? 'bg-red-50' : 'bg-amber-50'}`}>
                        {bill.status === 'overdue' ? (
                          <AlertCircle className="h-4 w-4 text-red-500" />
                        ) : (
                          <Clock className="h-4 w-4 text-amber-500" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{bill.billPeriod}</p>
                        <p className="text-xs text-gray-500">
                          {t.dashboard.dueDate}: {new Date(bill.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-bold text-primary-600">₹{bill.amount.toFixed(2)}</p>
                      <Button size="sm" variant="secondary" icon={<ArrowRight className="h-3 w-3" />}>
                        {t.dashboard.payNow}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Payment History */}
          <Card title={t.dashboard.paymentHistory}>
            {payments.length === 0 ? (
              <div className="text-center py-8">
                <Receipt className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">{t.common.loading}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {payments.slice(0, 5).map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${payment.status === 'success' ? 'bg-green-50' : payment.status === 'failed' ? 'bg-red-50' : 'bg-blue-50'}`}>
                        {payment.status === 'success' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : payment.status === 'failed' ? (
                          <AlertCircle className="h-4 w-4 text-red-500" />
                        ) : (
                          <Clock className="h-4 w-4 text-blue-500" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          ₹{payment.amount.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {payment.paymentMethod} • {new Date(payment.paidAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full
                      ${payment.status === 'success' ? 'bg-green-100 text-green-700'
                        : payment.status === 'failed' ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                      }`}>
                      {payment.status === 'success' ? t.dashboard.paid
                        : payment.status === 'failed' ? 'Failed'
                        : t.dashboard.pending}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </PageWrapper>
  )
}
