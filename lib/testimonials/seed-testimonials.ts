/**
 * Testimonials Seeding Script
 * Seeds the testimonials table with default data
 */

import { createServiceRoleClient } from '@/lib/supabase/server';
import { DEFAULT_TESTIMONIALS } from './testimonials-manager';

/**
 * Seed testimonials table with default data
 * Safe to call multiple times - will skip existing records
 */
export async function seedTestimonials() {
  try {
    const supabase = await createServiceRoleClient();

    // Check if testimonials already exist
    const { data: existing } = await supabase
      .from('testimonials')
      .select('id')
      .limit(1);

    if (existing && existing.length > 0) {
      console.log('Testimonials table already seeded. Skipping.');
      return { success: true, message: 'Testimonials already seeded' };
    }

    // Convert DEFAULT_TESTIMONIALS to the format Supabase expects
    const testimonials = DEFAULT_TESTIMONIALS.map((t) => ({
      id: t.id,
      client_name: t.client_name,
      client_title: t.client_title,
      client_company: t.client_company,
      client_photo_path: t.client_photo_path,
      testimonial_text: t.testimonial_text,
      rating: t.rating,
      featured: t.featured,
      is_active: t.is_active,
      sort_order: t.sort_order,
      created_at: t.created_at,
      updated_at: t.updated_at,
    }));

    // Insert all testimonials
    const { error } = await supabase
      .from('testimonials')
      .insert(testimonials as any);

    if (error) {
      console.error('Error seeding testimonials:', error);
      return { success: false, error: error.message };
    }

    console.log(`✓ Successfully seeded ${testimonials.length} testimonials`);
    return { success: true, message: `Seeded ${testimonials.length} testimonials` };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error in seedTestimonials:', errorMessage);
    return { success: false, error: errorMessage };
  }
}
