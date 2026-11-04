import { PageLayout } from '@/components/layout/page-layout';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Database } from '@/types/database';
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery';
import { HeroPortfolio } from '@/components/portfolio/hero-portfolio';
import { EmptyPortfolioState } from '@/components/portfolio/empty-state';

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

export default async function PortfolioPage() {
  const portfolioItems = await getPortfolioItems();
  
  // Only display real portfolio items from database
  // Show empty state if no real content is available
  const displayItems = portfolioItems;
  const hasContent = displayItems.length > 0;

  const categories = Array.from(
    new Set(displayItems.map((item) => item.category).filter((c): c is string => Boolean(c)))
  ).sort();

  return (
    <PageLayout>
      <HeroPortfolio />

      {/* Gallery Section or Empty State */}
      {hasContent ? (
        <section className="pb-32" id="portfolio-gallery">
          <div className="container mx-auto px-6">
            <PortfolioGallery items={displayItems} categories={categories} />
          </div>
        </section>
      ) : (
        <EmptyPortfolioState />
      )}
    </PageLayout>
  );
}
