// @ts-nocheck
import { createServiceRoleClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Database } from '@/types/database';

type Collaborator = Database['public']['Tables']['collaborators']['Row'];
type CollaboratorInsert = Database['public']['Tables']['collaborators']['Insert'];

/**
 * Get all active collaborators
 */
export async function getActiveCollaborators(): Promise<Collaborator[]> {
  const supabase = await createServiceRoleClient();

  const { data, error } = await supabase
    .from('collaborators')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching collaborators:', error);
    return [];
  }

  return data || [];
}

/**
 * Get all collaborators (including inactive)
 */
export async function getAllCollaborators(): Promise<Collaborator[]> {
  const supabase = await createServiceRoleClient();

  const { data, error } = await supabase
    .from('collaborators')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('Error fetching all collaborators:', error);
    return [];
  }

  return data || [];
}

/**
 * Create a new collaborator
 */
export async function createCollaborator(
  collaborator: Omit<CollaboratorInsert, 'id' | 'created_at' | 'updated_at'>
) {
  const supabase = await createServiceRoleClient();

  const { data, error } = await supabase
    .from('collaborators')
    .insert(collaborator)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/collaborators');
  revalidatePath('/admin/collaborators');
  return { success: true, data };
}

/**
 * Update an existing collaborator
 */
export async function updateCollaborator(
  id: string,
  updates: Partial<Omit<CollaboratorInsert, 'id' | 'created_at' | 'updated_at'>>
) {
  const supabase = await createServiceRoleClient();

  const { data, error } = await supabase
    .from('collaborators')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/collaborators');
  revalidatePath('/admin/collaborators');
  return { success: true, data };
}

/**
 * Delete a collaborator (soft delete by setting is_active to false)
 */
export async function deleteCollaborator(id: string) {
  const supabase = await createServiceRoleClient();

  const { error } = await supabase
    .from('collaborators')
    .update({ is_active: false })
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/collaborators');
  revalidatePath('/admin/collaborators');
  return { success: true };
}

/**
 * Reorder collaborators
 */
export async function reorderCollaborators(
  updates: Array<{ id: string; sort_order: number }>
) {
  const supabase = await createServiceRoleClient();

  const promises = updates.map(({ id, sort_order }) =>
    supabase.from('collaborators').update({ sort_order }).eq('id', id)
  );

  const results = await Promise.all(promises);
  const hasError = results.some((result) => result.error);

  if (hasError) {
    return { success: false, error: 'Failed to reorder collaborators' };
  }

  revalidatePath('/collaborators');
  revalidatePath('/admin/collaborators');
  return { success: true };
}
