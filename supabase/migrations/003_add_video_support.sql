-- Add video support to portfolio_items table

-- Add media_type column (NULL = image, 'video' = video file)
ALTER TABLE IF EXISTS public.portfolio_items 
ADD COLUMN IF NOT EXISTS media_type TEXT 
CHECK (media_type IS NULL OR media_type IN ('image', 'video'));

-- Add video_poster_path column (optional poster image for video thumbnails)
ALTER TABLE IF EXISTS public.portfolio_items 
ADD COLUMN IF NOT EXISTS video_poster_path TEXT;

-- Create index on media_type for efficient filtering
CREATE INDEX IF NOT EXISTS idx_portfolio_items_media_type 
ON public.portfolio_items(media_type);

-- Add comment for documentation
COMMENT ON COLUMN public.portfolio_items.media_type IS 'Type of media: NULL or ''image'' for photos, ''video'' for video files';
COMMENT ON COLUMN public.portfolio_items.video_poster_path IS 'Optional poster image path for video thumbnails (used for preview before playing)';
