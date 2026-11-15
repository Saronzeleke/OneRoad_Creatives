import { NextRequest, NextResponse } from 'next/server';
import { seedTestimonials } from '@/lib/testimonials/seed-testimonials';

/**
 * POST /api/admin/seed-testimonials
 * Seeds the testimonials table with default data
 * This endpoint requires the SEED_KEY environment variable for security
 */
export async function POST(request: NextRequest) {
  try {
    // Verify authorization - check for seed key
    const authHeader = request.headers.get('authorization');
    const seedKey = process.env.SEED_KEY;

    if (!seedKey || authHeader !== `Bearer ${seedKey}`) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Run seeding
    const result = await seedTestimonials();

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: result.message },
      { status: 200 }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('Error in seed endpoint:', errorMessage);
    return NextResponse.json(
      { success: false, message: errorMessage },
      { status: 500 }
    );
  }
}
