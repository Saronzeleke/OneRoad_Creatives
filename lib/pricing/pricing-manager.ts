import { createServerSupabaseClient } from '@/lib/supabase/server';

export interface PricingItem {
  id: string;
  service_name: string;
  base_price: number;
  display_label: string;
  is_active: boolean;
  updated_at: string;
}

/**
 * Fetch all active pricing from Supabase
 * Returns map of service_name -> base_price for easy lookup
 */
export async function getPricingMap(): Promise<Record<string, number>> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from('pricing')
      .select('service_name, base_price')
      .eq('is_active', true);

    if (error) {
      console.error('[PRICING] Database error:', error);
      return {};
    }

    if (!data || data.length === 0) {
      console.warn('[PRICING] No pricing data found in database');
      return {};
    }

    // Convert to map for O(1) lookup
    return data.reduce((map, item: any) => {
      map[item.service_name] = item.base_price;
      return map;
    }, {} as Record<string, number>);
  } catch (error) {
    console.error('[PRICING] Unexpected error:', error);
    return {};
  }
}

/**
 * Get price for a specific service
 */
export async function getServicePrice(serviceName: string): Promise<number | null> {
  const pricing = await getPricingMap();
  return pricing[serviceName] || null;
}

/**
 * Get all pricing items with metadata
 */
export async function getAllPricing(): Promise<PricingItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
      .from('pricing')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('[PRICING] Database error:', error);
      return [];
    }

    return (data || []) as PricingItem[];
  } catch (error) {
    console.error('[PRICING] Unexpected error:', error);
    return [];
  }
}
