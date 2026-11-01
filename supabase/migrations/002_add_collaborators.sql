-- Create collaborators table
CREATE TABLE IF NOT EXISTS public.collaborators (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name TEXT NOT NULL,
  logo_path TEXT NOT NULL,
  website_url TEXT,
  description TEXT,
  collaboration_type TEXT NOT NULL CHECK (collaboration_type IN ('client', 'partner', 'vendor', 'featured')),
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for active collaborators
CREATE INDEX IF NOT EXISTS idx_collaborators_active_order ON public.collaborators(is_active, sort_order);

-- Apply updated_at trigger
CREATE TRIGGER collaborators_updated_at
  BEFORE UPDATE ON public.collaborators
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- Enable RLS
ALTER TABLE public.collaborators ENABLE ROW LEVEL SECURITY;

-- RLS Policies for collaborators
CREATE POLICY "Active collaborators are viewable by everyone"
  ON public.collaborators FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage collaborators"
  ON public.collaborators FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Service role can manage collaborators"
  ON public.collaborators FOR ALL
  USING (auth.role() = 'service_role');
