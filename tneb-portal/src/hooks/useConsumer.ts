import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Bill, Payment } from '../types'

export function useConsumer(consumerNumber: string | undefined) {
  const [bills, setBills] = useState<Bill[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchBills = useCallback(async () => {
    if (!consumerNumber) return
    setLoading(true)
    setError(null)

    try {
      const { data, error: billsError } = await supabase
        .from('bills')
        .select('*')
        .eq('consumer_number', consumerNumber)
        .order('due_date', { ascending: false })

      if (billsError) throw billsError

      setBills((data || []).map(b => ({
        id: b.id,
        consumerNumber: b.consumer_number,
        billPeriod: b.bill_period,
        amount: b.amount,
        dueDate: b.due_date,
        status: b.status,
      })))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch bills')
    } finally {
      setLoading(false)
    }
  }, [consumerNumber])

  const fetchPayments = useCallback(async () => {
    if (!consumerNumber) return

    try {
      const { data, error: payError } = await supabase
        .from('payments')
        .select('*')
        .eq('consumer_number', consumerNumber)
        .order('paid_at', { ascending: false })

      if (payError) throw payError

      setPayments((data || []).map(p => ({
        id: p.id,
        billId: p.bill_id,
        consumerNumber: p.consumer_number,
        amount: p.amount,
        paymentMethod: p.payment_method,
        transactionRef: p.transaction_ref || undefined,
        status: p.status,
        paidAt: p.paid_at,
      })))
    } catch (err) {
      console.error('Failed to fetch payments:', err)
    }
  }, [consumerNumber])

  useEffect(() => {
    fetchBills()
    fetchPayments()
  }, [fetchBills, fetchPayments])

  return { bills, payments, loading, error, refetch: () => { fetchBills(); fetchPayments() } }
}
