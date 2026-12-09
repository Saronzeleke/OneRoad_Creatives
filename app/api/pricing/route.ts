import { NextRequest, NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';

/**
 * GET /api/pricing
 * Fetch all active pricing (public endpoint)
 */
export async function GET() {
  try {
    const supabase = await createServiceRoleClient();
    const result = await (supabase
      .from('pricing' as any)
      .select('service_name, base_price, display_label, is_active, updated_at')
      .eq('is_active', true)
      .order('created_at', { ascending: true }) as any);

    const { data, error } = result;

    if (error) {
      console.error('[PRICING API] Error fetching pricing:', error);
      return NextResponse.json(
        { success: false, error: 'Failed to fetch pricing' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data }, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('[PRICING API] Unexpected error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/pricing
 * Update pricing (admin only - requires admin API key in header)
 */
export async function POST(request: NextRequest) {
  try {
    // Admin authentication via header
    const adminKey = request.headers.get('x-admin-key');
    if (!adminKey || adminKey !== process.env.ADMIN_API_KEY) {
      console.warn('[PRICING API] Unauthorized pricing update attempt');
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { service_name, base_price, display_label } = body;

    // Validation
    if (!service_name || typeof base_price !== 'number' || base_price < 0) {
      return NextResponse.json(
        { success: false, error: 'Invalid pricing data' },
        { status: 400 }
      );
    }

    const supabase = await createServiceRoleClient();

    // Check if pricing exists for this service
    const existingCheck = await (supabase
      .from('pricing' as any)
      .select('id')
      .eq('service_name', service_name)
      .single() as any);

    const { data: existing, error: checkError } = existingCheck;

    if (checkError && checkError.code !== 'PGRST116') {
      console.error('[PRICING API] Error checking existing pricing:', checkError);
      return NextResponse.json(
        { success: false, error: 'Database error' },
        { status: 500 }
      );
    }

    let result: any;

    if (existing?.id) {
      // Update existing
      const updateResponse = await ((supabase
        .from('pricing' as any) as any)
        .update({
          base_price,
          display_label: display_label || `Starting at $${base_price}`,
          updated_at: new Date().toISOString(),
        })
        .eq('service_name', service_name)
        .select() as any);

      const { data: updateData, error: updateError } = updateResponse;

      if (updateError) {
        console.error('[PRICING API] Database error:', updateError);
        return NextResponse.json(
          { success: false, error: 'Failed to update pricing' },
          { status: 500 }
        );
      }
      result = updateData;
    } else {
      // Insert new
      const insertResponse = await ((supabase
        .from('pricing' as any) as any)
        .insert({
          service_name,
          base_price,
          display_label: display_label || `Starting at $${base_price}`,
          is_active: true,
        })
        .select() as any);

      const { data: insertData, error: insertError } = insertResponse;

      if (insertError) {
        console.error('[PRICING API] Database error:', insertError);
        return NextResponse.json(
          { success: false, error: 'Failed to insert pricing' },
          { status: 500 }
        );
      }
      result = insertData;
    }

    console.log(`[PRICING API] Successfully updated: ${service_name} = $${base_price}`);
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('[PRICING API] Unexpected error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
