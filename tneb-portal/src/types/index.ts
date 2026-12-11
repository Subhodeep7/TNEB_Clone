export interface User {
  id: string
  email?: string
  fullName: string
  consumerNumber: string
  mobile: string
  language: 'ta' | 'en'
}

export interface Bill {
  id: string
  consumerNumber: string
  billPeriod: string
  amount: number
  dueDate: string
  status: 'pending' | 'paid' | 'overdue'
}

export interface Payment {
  id: string
  billId: string
  consumerNumber: string
  amount: number
  paymentMethod: string
  transactionRef?: string
  status: 'initiated' | 'success' | 'failed'
  paidAt: string
}

export interface NavItem {
  label: string
  labelTa: string
  href: string
  external?: boolean
}

export type Language = 'ta' | 'en'
