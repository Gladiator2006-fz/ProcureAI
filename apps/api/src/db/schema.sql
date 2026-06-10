-- Run this in your Supabase SQL editor

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  description TEXT,
  budget NUMERIC DEFAULT 0,
  quantity INTEGER DEFAULT 1,
  delivery_timeline TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending','processing','fulfilled','cancelled')),
  payment_status TEXT DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid','escrowed','paid','refunded')),
  vendor_id UUID,
  tx_id TEXT,
  ai_suggestions JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Vendors table
CREATE TABLE IF NOT EXISTS vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category TEXT,
  rating NUMERIC DEFAULT 0,
  algo_address TEXT,
  contact_email TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS Policies
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own orders" ON orders FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own orders" ON orders FOR DELETE USING (auth.uid() = user_id);

-- Sample vendors
INSERT INTO vendors (name, category, rating, description) VALUES
  ('TechSource Pro', 'Electronics', 4.8, 'Premium electronics and components supplier'),
  ('OfficeMart', 'Office Supplies', 4.5, 'All office essentials at competitive prices'),
  ('GlobalLogistics Co', 'Shipping', 4.7, 'Fast international shipping solutions'),
  ('CloudEquip', 'IT Equipment', 4.6, 'Server and networking hardware specialists');
