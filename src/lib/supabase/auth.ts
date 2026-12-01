import { redirect } from 'next/navigation';
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
  isSupabaseServerConfigured,
} from '@/lib/supabase/server';

export interface AdminSessionUser {
  id: string;
  email: string;
  fullName: string;
  role: 'owner' | 'editor';
}

export async function getAuthenticatedAdmin(): Promise<AdminSessionUser | null> {
  if (!isSupabaseServerConfigured()) return null;
  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    if (error || !user || !user.email) return null;

    const { data: profile } = await supabase
      .from('admin_profiles')
      .select('id, email, full_name, role, is_active')
      .eq('id', user.id)
      .eq('is_active', true)
      .maybeSingle();

    if (!profile) return null;

    return {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role as 'owner' | 'editor',
    };
  } catch {
    return null;
  }
}

export async function requireAdminOrRedirect(): Promise<AdminSessionUser> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect('/admin/login');
  }
  return admin;
}

export async function recordAdminAuditLog(params: {
  actorId: string | null;
  actorEmail: string | null;
  action: string;
  targetTable: string;
  targetId?: string | null;
  summary: string;
}) {
  const adminDb = createSupabaseAdminClient();
  if (!adminDb) return;
  await adminDb.from('admin_audit_logs').insert({
    actor_id: params.actorId,
    actor_email: params.actorEmail,
    action: params.action,
    target_table: params.targetTable,
    target_id: params.targetId ?? null,
    summary: params.summary,
  });
}
