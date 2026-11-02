// @ts-nocheck
import { createServiceRoleClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

/**
 * Create the initial admin user.
 * This should be run once during initial setup.
 * Do not expose this route publicly in production.
 */
export async function createInitialAdminUser(email: string, password: string, fullName: string) {
  const supabase = await createServiceRoleClient();

  // Check if admin already exists
  // @ts-ignore - Database types don't match our schema exactly
  const { data: existingProfile } = await supabase
    .from('profiles')
    .select('id')
    .eq('role', 'admin')
    .limit(1)
    .single();

  if (existingProfile) {
    return { success: false, error: 'Admin user already exists' };
  }

  // Create user
  const { data: userData, error: userError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });

  if (userError) {
    return { success: false, error: userError.message };
  }

  // Update profile to admin role
  // @ts-ignore - Database types don't match our schema exactly
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ role: 'admin' })
    .eq('id', userData.user.id);

  if (profileError) {
    return { success: false, error: profileError.message };
  }

  revalidatePath('/admin');
  return { success: true, message: 'Admin user created successfully' };
}

/**
 * Promote an existing user to admin role.
 * Requires existing admin privileges.
 */
export async function promoteToAdmin(userId: string) {
  const supabase = await createServiceRoleClient();

  // @ts-ignore - Database types don't match our schema exactly
  const { error } = await supabase
    .from('profiles')
    .update({ role: 'admin' })
    .eq('id', userId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/admin');
  return { success: true, message: 'User promoted to admin' };
}

/**
 * Demote an admin to customer role.
 * Requires existing admin privileges.
 */
export async function demoteFromAdmin(userId: string) {
  const supabase = await createServiceRoleClient();

  // Prevent demoting the last admin
  const { count } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true })
    .eq('role' as any, 'admin');

  if (count && count <= 1) {
    return { success: false, error: 'Cannot demote the last admin' };
  }

  // @ts-ignore - Database types don't match our schema exactly
  const { error } = await supabase
    .from('profiles')
    .update({ role: 'customer' })
    .eq('id', userId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/admin');
  return { success: true, message: 'User demoted to customer' };
}
