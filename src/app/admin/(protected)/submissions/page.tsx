import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminSubmissionsManager } from '@/components/admin/AdminSubmissionsManager';

export const dynamic = 'force-dynamic';

export default async function AdminSubmissionsPage() {
  const db = createSupabaseAdminClient();

  const [collabs, contacts, emailLogs] = db
    ? await Promise.all([
        db
          .from('collaboration_submissions')
          .select('*')
          .order('created_at', { ascending: false }),
        db
          .from('contact_submissions')
          .select('*')
          .order('created_at', { ascending: false }),
        db
          .from('email_delivery_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(30),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-bold text-[#E8E8EB]">
          Submissions &amp; Email Monitoring
        </h1>
        <p className="text-sm text-[#9C9CA8]">
          Review collaboration and contact requests, update statuses, and retry
          failed notifications without ever losing a submission.
        </p>
      </div>

      <AdminSubmissionsManager
        initialCollaborations={collabs.data || []}
        initialContacts={contacts.data || []}
        initialEmailLogs={emailLogs.data || []}
      />
    </div>
  );
}
