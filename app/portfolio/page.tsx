import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';

type DbPortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

export type PortfolioItem = DbPortfolioItem;

async function getPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('Supabase portfolio fetch error:', error.message);
      return [];
    }

    return data || [];
  } catch (err) {
    console.error('Unexpected portfolio fetch error:', err);
    return [];
  }
}

const placeholderPortfolio: PortfolioItem[] = [
  {
    id: '1',
    title: 'Wedding Ceremony',
    description: 'Timeless moments of love and commitment captured with cinematic precision.',
    image_path: '/images/wedding.jpg',
    media_path: '/videos/wedd.mp4',
    media_type: 'video',
    video_poster_path: '/images/wedding.jpg',
    category: 'Wedding',
    alt_text: 'Wedding ceremony video production',
    is_published: true,
    sort_order: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Graduation Celebration',
    description: 'Academic achievement immortalized through dynamic visual storytelling.',
    image_path: '/images/graduate.webp',
    media_path: '/videos/graduation.mp4',
    media_type: 'video',
    video_poster_path: '/images/graduate.webp',
    category: 'Celebration',
    alt_text: 'Graduation ceremony video',
    is_published: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Ashenda Festival',
    description: 'Cultural heritage celebrated through powerful cinematic documentation.',
    image_path: '/images/ashenda.jpg',
    media_path: '/videos/ashenda.mp4',
    media_type: 'video',
    video_poster_path: '/images/ashenda.jpg',
    category: 'Cultural',
    alt_text: 'Ashenda festival video',
    is_published: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Melse Celebration',
    description: 'Ethiopian coming-of-age ceremony captured with cinematic precision and cultural reverence.',
    image_path: '/images/showreel.webp',
    media_path: '/videos/showreel.mp4',
    media_type: 'video',
    video_poster_path: '/images/showreel.webp',
    category: 'Cultural',
    alt_text: 'Ethiopian Melse ceremony video',
    is_published: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Shmgelina Ceremony',
    description: 'Sacred Ethiopian religious celebration documented with reverence and artistic excellence.',
    image_path: '/images/shmglna.jpg',
    media_path: '/videos/shmglna.mp4',
    media_type: 'video',
    video_poster_path: '/images/shmglna.jpg',
    category: 'Cultural',
    alt_text: 'Shmgelina ceremony video',
    is_published: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Serg Wedding Ceremony',
    description: 'Traditional Ethiopian wedding celebration immortalized with cinematic storytelling and cultural authenticity.',
    image_path: '/images/serg.jpg',
    media_path: '/videos/serg.mp4',
    media_type: 'video',
    video_poster_path: '/images/serg.jpg',
    category: 'Wedding',
    alt_text: 'Serg Ethiopian wedding video',
    is_published: true,
    sort_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Engagement Portrait',
    description: 'Romantic moments of betrothal captured with elegance and professional photographic mastery.',
    image_path: '/images/patr.jpg',
    media_path: '/images/patr.jpg',
    media_type: null,
    video_poster_path: null,
    category: 'Portrait',
    alt_text: 'Engagement portrait photography',
    is_published: true,
    sort_order: 6,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'Event Coverage',
    description: 'Every moment captured with professional lighting and editorial composition.',
    image_path: '/images/event.webp',
    media_path: '/images/event.webp',
    media_type: null,
    video_poster_path: null,
    category: 'Event',
    alt_text: 'Professional event photography',
    is_published: true,
    sort_order: 7,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '9',
    title: 'Commercial Product',
    description: 'Brand vision brought to life through premium product and lifestyle imagery.',
    image_path: '/images/chef.jpg',
    media_path: '/images/chef.jpg',
    media_type: null,
    video_poster_path: null,
    category: 'Commercial',
    alt_text: 'Commercial product photography',
    is_published: true,
    sort_order: 8,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '10',
    title: 'Lifestyle Editorial',
    description: 'Authentic moments of beauty and elegance captured in natural light.',
    image_path: '/images/5.webp',
    media_path: '/images/5.webp',
    media_type: null,
    video_poster_path: null,
    category: 'Editorial',
    alt_text: 'Lifestyle editorial photography',
    is_published: true,
    sort_order: 9,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default async function PortfolioPage() {
  const portfolioItems = await getPortfolioItems();
  const displayItems = portfolioItems.length > 0 ? portfolioItems : placeholderPortfolio;

  const categories = Array.from(
    new Set(displayItems.map((item) => item.category).filter((c): c is string => Boolean(c)))
  ).sort();

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-transparent to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <span className="label-pill mb-6 inline-flex">Portfolio</span>
            <h1 className="mb-6 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground text-balance leading-[1.1]">
              Our Work in Focus
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              A comprehensive collection of photography and cinematography projects that showcase our commitment to excellence and creative vision.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="pb-32">
        <div className="container mx-auto px-6">
          <PortfolioGallery items={displayItems} categories={categories} />
        </div>
      </section>
    </PageLayout>
  );
}