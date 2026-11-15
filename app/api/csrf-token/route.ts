import { NextResponse } from 'next/server';
import { generateCsrfToken } from '@/lib/csrf';

/**
 * GET /api/csrf-token
 * Returns a CSRF token for form submissions
 * Sets httpOnly cookie on the response
 */
export async function GET() {
  try {
    // Generate and set CSRF token (cookie is set within generateCsrfToken)
    const token = await generateCsrfToken();

    return NextResponse.json(
      {
        token,
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[CSRF] Token generation error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to generate CSRF token',
      },
      { status: 500 }
    );
  }
}
