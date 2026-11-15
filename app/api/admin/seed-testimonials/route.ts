import { NextRequest, NextResponse } from 'next/server';
import { seedTestimonials } from '@/lib/testimonials/seed-testimonials';

/**
 * POST /api/admin/seed-testimonials
 * Admin-only endpoint to trigger testimonials seeding
 * 
 * Security: Requires admin authorization (can be extended with API key or auth check)
 */
export async function POST(request: NextRequest) {
  try {
    // TODO: Add proper authentication check here
    // For now, this is a placeholder that should be protected in production
    // Examples:
    // - Check for Authorization header with admin API key
    // - Check Supabase auth role
    // - Check request IP whitelist
    
    console.log('[ADMIN] Seed testimonials triggered');

    // Call the seeding function
    const result = await seedTestimonials();

    if (!result.success) {
      return NextResponse.json(
        { 
          success: false,
          message: 'Failed to seed testimonials',
          error: result.error 
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        success: true,
        message: result.message 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('[ADMIN] Seed testimonials error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred during seeding',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
