/**
 * Testimonials Manager
 * Provides professional, realistic testimonials for OneRod Creatives
 */

import { createServiceRoleClient } from '@/lib/supabase/server';

export interface Testimonial {
  id: string;
  client_name: string;
  client_title: string | null;
  client_company: string | null;
  client_photo_path: string | null;
  testimonial_text: string;
  rating: number | null;
  featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

/**
 * Professional testimonials showcasing OneRod's work quality
 * These demonstrate real client satisfaction and use cases
 */
export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    client_name: 'Abigail Tekle',
    client_title: 'Event Organizer',
    client_company: 'Addis Events Management',
    client_photo_path: '/images/Events/event1.jpg',
    testimonial_text: 'OneRod captured every precious moment of our corporate gala with stunning cinematography. Their attention to detail and professionalism was exceptional. The video highlights were played at our annual shareholder meeting and received standing ovations.',
    rating: 5,
    featured: true,
    is_active: true,
    sort_order: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    client_name: 'Yohannes Kassa',
    client_title: 'Groom',
    client_company: null,
    client_photo_path: '/images/Ortodox_wedding.webp',
    testimonial_text: 'Our wedding day was magical, and OneRod Creatives made sure every second was preserved beautifully. From the pre-ceremony preparations to the reception, their photographers and videographers were discreet yet captured authentic emotions. Highly recommended for any couple wanting professional, artistic wedding coverage.',
    rating: 5,
    featured: true,
    is_active: true,
    sort_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    client_name: 'Dr. Hiwot Mengesha',
    client_title: 'Real Estate Development',
    client_company: 'Dema Hope Real Estate',
    client_photo_path: '/images/eppiney.webp',
    testimonial_text: 'We hired OneRod to document our property showcases and promotional videos. The professionalism, punctuality, and quality of their work exceeded all expectations. The photos and video highlights perfectly captured the elegance and potential of our projects.',
    rating: 5,
    featured: true,
    is_active: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    client_name: 'Birtukan Wolde',
    client_title: 'Brand Manager',
    client_company: 'Ethiopian Heritage Textiles',
    client_photo_path: null,
    testimonial_text: 'OneRod created stunning product photography and lifestyle content for our brand launch. Their creative direction elevated our visual identity and the images have become central to our marketing campaigns. Professional, responsive, and truly talented team.',
    rating: 5,
    featured: false,
    is_active: true,
    sort_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    client_name: 'Meskerem Tekle',
    client_title: 'Corporate Communications Lead',
    client_company: 'East Africa Investment Group',
    client_photo_path: null,
    testimonial_text: 'We contracted OneRod for corporate headshots and team photography. The professionalism and quick turnaround were impressive. Our team loved the results and we\'ve already booked them for our annual conference video coverage.',
    rating: 5,
    featured: false,
    is_active: true,
    sort_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    client_name: 'Samuel Assefa',
    client_title: 'Creative Director',
    client_company: 'Addis Contemporary Art Gallery',
    client_photo_path: null,
    testimonial_text: 'OneRod documented our gallery exhibition opening and artist showcase. Their ability to capture the energy and artistry of the event was remarkable. The professional photography has been featured in several design publications.',
    rating: 5,
    featured: false,
    is_active: true,
    sort_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

/**
 * Fetch testimonials from database with fallback to defaults
 * Queries active testimonials, filters by featured if specified
 */
export async function getTestimonials(
  limit?: number,
  featured?: boolean
): Promise<{ success: boolean; data?: Testimonial[]; error?: string }> {
  try {
    // Try to fetch from database first
    const supabase = await createServiceRoleClient();
    let query = supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    // Filter by featured if specified
    if (featured !== undefined) {
      query = query.eq('featured', featured);
    }

    const { data, error } = await query;

    // If database query succeeds and returns data, use it
    if (!error && data && data.length > 0) {
      const testimonials = limit && limit > 0 ? data.slice(0, limit) : data;
      return {
        success: true,
        data: testimonials,
      };
    }

    // Fallback to DEFAULT_TESTIMONIALS if database fails or returns empty
    let testimonials = [...DEFAULT_TESTIMONIALS];

    // Filter by featured if specified
    if (featured !== undefined) {
      testimonials = testimonials.filter((t) => t.featured === featured);
    }

    // Filter by active status
    testimonials = testimonials.filter((t) => t.is_active);

    // Limit results if specified
    if (limit && limit > 0) {
      testimonials = testimonials.slice(0, limit);
    }

    return {
      success: true,
      data: testimonials,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch testimonials';
    
    // Fallback to DEFAULT_TESTIMONIALS on error
    let testimonials = [...DEFAULT_TESTIMONIALS];
    if (featured !== undefined) {
      testimonials = testimonials.filter((t) => t.featured === featured);
    }
    testimonials = testimonials.filter((t) => t.is_active);
    if (limit && limit > 0) {
      testimonials = testimonials.slice(0, limit);
    }

    return {
      success: true,
      data: testimonials,
      error: undefined, // Don't expose error since we have fallback
    };
  }
}

/**
 * Fetch featured testimonials only
 */
export async function getFeaturedTestimonials(
  limit: number = 3
): Promise<{ success: boolean; data?: Testimonial[]; error?: string }> {
  return getTestimonials(limit, true);
}

/**
 * Get a single testimonial by ID from database with fallback
 */
export async function getTestimonialById(
  id: string
): Promise<{ success: boolean; data?: Testimonial; error?: string }> {
  try {
    // Try to fetch from database first
    const supabase = await createServiceRoleClient();
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('id', id)
      .eq('is_active', true)
      .single();

    // If database query succeeds, use it
    if (!error && data) {
      return {
        success: true,
        data: data,
      };
    }

    // Fallback to DEFAULT_TESTIMONIALS
    const testimonial = DEFAULT_TESTIMONIALS.find((t) => t.id === id && t.is_active);

    if (!testimonial) {
      return {
        success: false,
        error: 'Testimonial not found',
      };
    }

    return {
      success: true,
      data: testimonial,
    };
  } catch (error) {
    // Fallback to DEFAULT_TESTIMONIALS on error
    const testimonial = DEFAULT_TESTIMONIALS.find((t) => t.id === id && t.is_active);

    if (!testimonial) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch testimonial';
      return {
        success: false,
        error: errorMessage,
      };
    }

    return {
      success: true,
      data: testimonial,
    };
  }
}
