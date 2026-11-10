// @ts-nocheck
'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Database } from '@/types/database';

type PortfolioItem = Database['public']['Tables']['portfolio_items']['Row'];

/**
 * Add a new video to the portfolio
 */
export async function addVideo(
  title: string,
  description: string,
  videoPath: string,
  posterPath: string,
  category: string,
  isFeatured: boolean = false
) {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('portfolio_items')
      .insert({
        title,
        description,
        image_path: posterPath,
        media_path: videoPath,
        media_type: 'video',
        video_poster_path: posterPath,
        category,
        alt_text: title,
        is_published: true,
        sort_order: 0,
      })
      .select()
      .single();

    if (error) throw error;

    revalidatePath('/admin/videos');
    revalidatePath('/portfolio');
    revalidatePath('/');

    return { success: true, data };
  } catch (error) {
    console.error('Error adding video:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to add video' 
    };
  }
}

/**
 * Update video details
 */
export async function updateVideo(
  id: string,
  updates: Partial<PortfolioItem>
) {
  try {
    const supabase = await createServerSupabaseClient();

    // Ensure media_type is 'video'
    const updateData = {
      ...updates,
      media_type: 'video',
      updated_at: new Date().toISOString(),
    };

    // Remove id from update data (can't update primary key)
    delete (updateData as any).id;
    delete (updateData as any).created_at;

    const { data, error } = await supabase
      .from('portfolio_items')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    revalidatePath('/admin/videos');
    revalidatePath('/portfolio');
    revalidatePath('/');

    return { success: true, data };
  } catch (error) {
    console.error('Error updating video:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update video' 
    };
  }
}

/**
 * Delete a video
 */
export async function deleteVideo(id: string) {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('portfolio_items')
      .delete()
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/admin/videos');
    revalidatePath('/portfolio');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error deleting video:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to delete video' 
    };
  }
}

/**
 * Get all videos (admin view)
 */
export async function getAllVideos() {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('media_type', 'video')
      .order('sort_order', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error) {
    console.error('Error fetching videos:', error);
    return { 
      success: false, 
      data: [],
      error: error instanceof Error ? error.message : 'Failed to fetch videos' 
    };
  }
}

/**
 * Get videos by category
 */
export async function getVideosByCategory(category: string) {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('media_type', 'video')
      .eq('category', category)
      .order('sort_order', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error) {
    console.error('Error fetching videos by category:', error);
    return { 
      success: false, 
      data: [],
      error: error instanceof Error ? error.message : 'Failed to fetch videos' 
    };
  }
}

/**
 * Update video sort order (for reordering)
 */
export async function updateVideoOrder(id: string, sortOrder: number) {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('portfolio_items')
      .update({ sort_order: sortOrder })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/admin/videos');
    revalidatePath('/portfolio');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error updating video order:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update order' 
    };
  }
}

/**
 * Toggle video published status
 */
export async function toggleVideoPublished(id: string, isPublished: boolean) {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('portfolio_items')
      .update({ is_published: isPublished })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/admin/videos');
    revalidatePath('/portfolio');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error toggling video published status:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update status' 
    };
  }
}

/**
 * Get featured videos (for home page)
 * Falls back to empty array if table doesn't exist (database not initialized)
 */
export async function getFeaturedVideos(limit: number = 3) {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('portfolio_items')
      .select('*')
      .eq('media_type', 'video')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
      .limit(limit);

    // If table doesn't exist (PGRST205), return empty array gracefully
    if (error?.code === 'PGRST205') {
      console.warn('Portfolio table not initialized in database. Using static fallback.');
      return { success: true, data: [] };
    }

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error) {
    console.error('Error fetching featured videos:', error);
    // Return empty array instead of error - let static data handle it
    return { 
      success: true,
      data: [],
      error: error instanceof Error ? error.message : 'Failed to fetch featured videos' 
    };
  }
}
