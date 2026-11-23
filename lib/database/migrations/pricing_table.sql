-- Create pricing table in Supabase
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.pricing (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  service_name TEXT NOT NULL UNIQUE,
  base_price DECIMAL(10, 2) NOT NULL,
  display_label TEXT DEFAULT 'Starting at $' || base_price::TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.pricing ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read active pricing
CREATE POLICY "Allow public read" ON public.pricing
  FOR SELECT USING (is_active = true);

-- Policy: Only admins can insert/update pricing
CREATE POLICY "Admin only write" ON public.pricing
  FOR INSERT WITH CHECK (auth.jwt() ->> 'role' = 'admin');

CREATE POLICY "Admin only update" ON public.pricing
  FOR UPDATE USING (auth.jwt() ->> 'role' = 'admin');

-- Initial pricing data (sample - client updates these)
INSERT INTO public.pricing (service_name, base_price) VALUES
  ('Wedding Photography & Videography', 2500),
  ('Corporate Events', 1500),
  ('Event Photography', 1200),
  ('Graduation & Milestones', 800),
  ('Professional Portraits', 350),
  ('Commercial & Brand Photography', 1000)
ON CONFLICT (service_name) DO NOTHING;

-- Create index for fast lookups
CREATE INDEX idx_pricing_service_name ON public.pricing(service_name);
CREATE INDEX idx_pricing_is_active ON public.pricing(is_active);
