import { NextRequest, NextResponse } from 'next/server';
import { getActiveCollaborators } from '@/lib/auth/collaborator-helpers';

/**
 * GET /api/collaborators
 * Returns active collaborators from database
 * Falls back to empty array if database unavailable
 */
export async function GET(request: NextRequest) {
  try {
    const collaborators = await getActiveCollaborators();
    
    return NextResponse.json(
      {
        success: true,
        data: collaborators || [],
      },
      { 
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching collaborators:', error);
    
    // Return empty array with success flag on error
    // Client will use placeholder fallback
    return NextResponse.json(
      {
        success: true,
        data: [],
      },
      { 
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  }
}
