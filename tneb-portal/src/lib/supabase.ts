import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          consumer_number: string
          mobile: string
          email: string | null
          language: 'ta' | 'en'
          created_at: string
        }
        Insert: {
          id: string
          full_name: string
          consumer_number: string
          mobile: string
          email?: string | null
          language?: 'ta' | 'en'
          created_at?: string
        }
      }
      bills: {
        Row: {
          id: string
          consumer_number: string
          bill_period: string
          amount: number
          due_date: string
          status: 'pending' | 'paid' | 'overdue'
          created_at: string
        }
        Insert: {
          id?: string
          consumer_number: string
          bill_period: string
          amount: number
          due_date: string
          status?: 'pending' | 'paid' | 'overdue'
          created_at?: string
        }
      }
      payments: {
        Row: {
          id: string
          bill_id: string
          consumer_number: string
          amount: number
          payment_method: string
          transaction_ref: string | null
          status: 'initiated' | 'success' | 'failed'
          paid_at: string
        }
        Insert: {
          id?: string
          bill_id: string
          consumer_number: string
          amount: number
          payment_method: string
          transaction_ref?: string | null
          status?: 'initiated' | 'success' | 'failed'
          paid_at?: string
        }
      }
      quickpay_sessions: {
        Row: {
          id: string
          consumer_number: string
          otp: string | null
          otp_expires_at: string | null
          verified: boolean
          created_at: string
        }
        Insert: {
          id?: string
          consumer_number: string
          otp?: string | null
          otp_expires_at?: string | null
          verified?: boolean
          created_at?: string
        }
      }
    }
  }
}
