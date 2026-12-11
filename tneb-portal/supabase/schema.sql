-- =====================================================
-- TANGEDCO Online Payment Portal - Supabase Schema
-- =====================================================
-- Run this SQL in your Supabase SQL Editor
-- (Dashboard → SQL Editor → New Query → Paste → Run)

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- 1. Profiles Table (extends auth.users)
-- =====================================================
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  consumer_number TEXT UNIQUE NOT NULL,
  mobile TEXT NOT NULL,
  email TEXT,
  language TEXT DEFAULT 'ta' CHECK (language IN ('ta', 'en')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 2. Bills Table
-- =====================================================
CREATE TABLE IF NOT EXISTS bills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  consumer_number TEXT NOT NULL,
  bill_period TEXT NOT NULL,
  amount NUMERIC(10,2) NOT NULL,
  due_date DATE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 3. Payments Table
-- =====================================================
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bill_id UUID NOT NULL REFERENCES bills(id) ON DELETE CASCADE,
  consumer_number TEXT NOT NULL,
  amount NUMERIC(10,2) NOT NULL,
  payment_method TEXT NOT NULL,
  transaction_ref TEXT,
  status TEXT DEFAULT 'initiated' CHECK (status IN ('initiated', 'success', 'failed')),
  paid_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- 4. QuickPay Sessions Table
-- =====================================================
CREATE TABLE IF NOT EXISTS quickpay_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  consumer_number TEXT NOT NULL,
  otp TEXT,
  otp_expires_at TIMESTAMPTZ,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- Indexes for performance
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_bills_consumer ON bills(consumer_number);
CREATE INDEX IF NOT EXISTS idx_bills_status ON bills(status);
CREATE INDEX IF NOT EXISTS idx_payments_consumer ON payments(consumer_number);
CREATE INDEX IF NOT EXISTS idx_payments_bill ON payments(bill_id);
CREATE INDEX IF NOT EXISTS idx_profiles_consumer ON profiles(consumer_number);

-- =====================================================
-- Row Level Security (RLS) Policies
-- =====================================================

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bills ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE quickpay_sessions ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can only read/update their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Bills: Users can only see bills matching their consumer number
CREATE POLICY "Users can view own bills"
  ON bills FOR SELECT
  USING (
    consumer_number IN (
      SELECT consumer_number FROM profiles WHERE id = auth.uid()
    )
  );

-- Allow QuickPay (anonymous read for bills - handled via Edge Function in production)
CREATE POLICY "Allow quickpay bill read"
  ON bills FOR SELECT
  USING (true);

-- Payments: Users can view/insert their own payments
CREATE POLICY "Users can view own payments"
  ON payments FOR SELECT
  USING (
    consumer_number IN (
      SELECT consumer_number FROM profiles WHERE id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own payments"
  ON payments FOR INSERT
  WITH CHECK (
    consumer_number IN (
      SELECT consumer_number FROM profiles WHERE id = auth.uid()
    )
  );

-- QuickPay sessions: Allow public insert/select for OTP flow
CREATE POLICY "Allow quickpay session operations"
  ON quickpay_sessions FOR ALL
  USING (true);

-- =====================================================
-- Sample Data (for testing)
-- =====================================================
-- Uncomment below to insert test data after creating a test user

/*
-- After signing up a test user, run:
INSERT INTO profiles (id, full_name, consumer_number, mobile, email, language)
VALUES (
  'YOUR_TEST_USER_UUID',
  'Test User',
  '123456789',
  '9876543210',
  'test@example.com',
  'ta'
);

INSERT INTO bills (consumer_number, bill_period, amount, due_date, status)
VALUES
  ('123456789', 'July 2024', 1250.00, '2024-08-15', 'pending'),
  ('123456789', 'June 2024', 980.50, '2024-07-15', 'paid'),
  ('123456789', 'May 2024', 1100.75, '2024-06-15', 'paid');
*/
