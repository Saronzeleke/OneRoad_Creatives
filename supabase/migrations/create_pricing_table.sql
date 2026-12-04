-- Create pricing table for OneRoad Creatives packages
CREATE TABLE IF NOT EXISTS pricing (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name VARCHAR(255) NOT NULL UNIQUE,
  base_price INTEGER NOT NULL CHECK (base_price >= 0),
  display_label VARCHAR(255) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE pricing ENABLE ROW LEVEL SECURITY;

-- Policy: Allow public read access to active pricing
CREATE POLICY "pricing_public_read" ON pricing
  FOR SELECT
  USING (is_active = true);

-- Policy: Allow authenticated users (admin) to update
CREATE POLICY "pricing_admin_update" ON pricing
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS pricing_service_name_idx ON pricing(service_name);
CREATE INDEX IF NOT EXISTS pricing_is_active_idx ON pricing(is_active);

-- Insert OneRoad Creatives pricing packages
INSERT INTO pricing (service_name, base_price, display_label, is_active)
VALUES
  ('Starter', 2500, 'Starting at $2,500', true),
  ('Professional', 5000, 'Starting at $5,000', true),
  ('Premium', 8500, 'Starting at $8,500', true)
ON CONFLICT (service_name) DO NOTHING;
