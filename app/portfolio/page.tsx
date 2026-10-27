import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';

type PortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

async function getPortfolioItems(): Promise<PortfolioItem[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('portfolio_items')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  return data || [];
}

const placeholderPortfolio = [
  {
    id: '1',
    title: 'Urban Portrait',
    description: 'Capturing the essence of city life through compelling portraits',
    image_path: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
    category: 'Portrait',
    alt_text: 'Urban portrait photography',
    is_published: true,
    sort_order: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Wedding Day',
    description: 'Beautiful moments from a romantic wedding ceremony',
    image_path: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    category: 'Wedding',
    alt_text: 'Wedding photography',
    is_published: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Corporate Event',
    description: 'Professional coverage of corporate gatherings and conferences',
    image_path: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
    category: 'Event',
    alt_text: 'Corporate event photography',
    is_published: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Product Photography',
    description: 'High-quality product shots for e-commerce and marketing',
    image_path: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    category: 'Commercial',
    alt_text: 'Product photography',
    is_published: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Nature Landscape',
    description: 'Stunning landscape photography capturing natural beauty',
    image_path: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    category: 'Landscape',
    alt_text: 'Landscape photography',
    is_published: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Fashion Editorial',
    description: 'Creative fashion photography for magazines and brands',
    image_path: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
    category: 'Fashion',
    alt_text: 'Fashion photography',
    is_published: true,
    sort_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default async function PortfolioPage() {
  const portfolioItems = await getPortfolioItems();

  const displayItems = portfolioItems.length > 0 ? portfolioItems : placeholderPortfolio;

  // Get unique categories
  const categories = Array.from(
    new Set(displayItems.map((item) => item.category).filter(Boolean))
  );

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Portfolio</h1>
          <p className="text-muted-foreground">
            Browse our collection of photography work
          </p>
        </div>

        <PortfolioGallery items={displayItems} categories={categories} />
      </div>
    </PageLayout>
  );
}
