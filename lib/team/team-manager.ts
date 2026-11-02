// @ts-nocheck
'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Database } from '@/types/database';

type TeamMember = Database['public']['Tables']['team_members']['Row'];

/**
 * Add a new team member
 */
export async function addTeamMember(
  name: string,
  role: string,
  photoPath: string,
  bio?: string,
  email?: string,
  socialLinks?: Record<string, string>
) {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('team_members')
      .insert({
        name,
        role,
        photo_path: photoPath,
        bio: bio || null,
        email: email || null,
        social_links: socialLinks || null,
        sort_order: 0,
        is_active: true,
      })
      .select()
      .single();

    if (error) throw error;

    revalidatePath('/team');
    revalidatePath('/');

    return { success: true, data };
  } catch (error) {
    console.error('Error adding team member:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to add team member' 
    };
  }
}

/**
 * Update team member
 */
export async function updateTeamMember(
  id: string,
  updates: Partial<TeamMember>
) {
  try {
    const supabase = await createServerSupabaseClient();

    const updateData = {
      ...updates,
      updated_at: new Date().toISOString(),
    };

    delete (updateData as any).id;
    delete (updateData as any).created_at;

    const { data, error } = await supabase
      .from('team_members')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    revalidatePath('/team');
    revalidatePath('/');

    return { success: true, data };
  } catch (error) {
    console.error('Error updating team member:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update team member' 
    };
  }
}

/**
 * Delete team member
 */
export async function deleteTeamMember(id: string) {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('team_members')
      .delete()
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/team');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error deleting team member:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to delete team member' 
    };
  }
}

/**
 * Get all active team members
 */
export async function getAllTeamMembers() {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error) {
    console.error('Error fetching team members:', error);
    return { 
      success: false, 
      data: [],
      error: error instanceof Error ? error.message : 'Failed to fetch team members' 
    };
  }
}

/**
 * Get all team members (including inactive - admin only)
 */
export async function getAllTeamMembersAdmin() {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) throw error;

    return { success: true, data: data || [] };
  } catch (error) {
    console.error('Error fetching team members:', error);
    return { 
      success: false, 
      data: [],
      error: error instanceof Error ? error.message : 'Failed to fetch team members' 
    };
  }
}

/**
 * Update team member sort order
 */
export async function updateTeamMemberOrder(id: string, sortOrder: number) {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('team_members')
      .update({ sort_order: sortOrder })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/team');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error updating team member order:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update order' 
    };
  }
}

/**
 * Toggle team member active status
 */
export async function toggleTeamMemberActive(id: string, isActive: boolean) {
  try {
    const supabase = await createServerSupabaseClient();

    const { error } = await supabase
      .from('team_members')
      .update({ is_active: isActive })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/team');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    console.error('Error toggling team member status:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Failed to update status' 
    };
  }
}
