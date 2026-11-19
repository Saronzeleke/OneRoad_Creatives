/**
 * Testimonials Manager
 * Provides professional, realistic testimonials for OneRod Creatives
 * Client-safe: Uses defaults only, no database queries
 * 
 * For database-backed testimonials, call /api/testimonials endpoint from client
 */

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
    client_photo_path: '/images/musilm_wedding.jpg',
    testimonial_text: 'OneRod captured our wedding with breathtaking cinematography and artistic vision. Every moment—from preparations to celebration—was preserved with genuine emotion and technical excellence. Their team was professional, attentive, and truly understood what we wanted. The final film exceeded our expectations.',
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
    client_title: 'Creative Director',
    client_company: 'Addis Events Management',
    client_photo_path: '/images/Ortodox_wedding.webp',
    testimonial_text: 'We hired OneRod for our major event coverage. Their photographers and videographers brought cinematic quality to every shot. The professionalism, attention to detail, and ability to capture authentic moments without being intrusive made all the difference. Highly recommended for anyone wanting world-class event documentation.',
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
    testimonial_text: 'OneRod created stunning property photography and promotional content for our real estate portfolio. Their eye for composition and understanding of commercial photography elevated our listings significantly. Professionalism, punctuality, and exceptional quality—exactly what we needed.',
    rating: 5,
    featured: true,
    is_active: true,
    sort_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

/**
 * Get testimonials from defaults
 * Returns featured testimonials only
 */
export async function getFeaturedTestimonials(
  limit: number = 3
): Promise<{ success: boolean; data?: Testimonial[]; error?: string }> {
  try {
    const testimonials = DEFAULT_TESTIMONIALS.filter(
      (t) => t.featured && t.is_active
    ).slice(0, limit);

    return {
      success: true,
      data: testimonials,
    };
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to fetch testimonials';
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Get all testimonials from defaults
 */
export async function getTestimonials(
  limit?: number,
  featured?: boolean
): Promise<{ success: boolean; data?: Testimonial[]; error?: string }> {
  try {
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
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to fetch testimonials';
    return {
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Get a single testimonial by ID from defaults
 */
export async function getTestimonialById(
  id: string
): Promise<{ success: boolean; data?: Testimonial; error?: string }> {
  try {
    const testimonial = DEFAULT_TESTIMONIALS.find(
      (t) => t.id === id && t.is_active
    );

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
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to fetch testimonial';
    return {
      success: false,
      error: errorMessage,
    };
  }
}
