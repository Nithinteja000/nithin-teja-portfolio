import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminCollectionManager } from '@/components/admin/AdminCollectionManager';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const db = createSupabaseAdminClient();

  const [expRes, eduRes, srvRes, auditRes] = db
    ? await Promise.all([
        db.from('experience').select('*').order('sort_order'),
        db.from('education').select('*').order('sort_order'),
        db.from('services').select('*').order('sort_order'),
        db
          .from('admin_audit_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(25),
      ])
    : [{ data: [] }, { data: [] }, { data: [] }, { data: [] }];

  return (
    <div className="space-y-14">
      <AdminCollectionManager
        table="experience"
        title="Experience Entries"
        basePath="/experience"
        hasSeo={false}
        initialRecords={expRes.data || []}
        fields={[
          { key: 'company', label: 'Company', type: 'text', required: true },
          { key: 'role', label: 'Role', type: 'text', required: true },
          { key: 'location', label: 'Location', type: 'text', required: true },
          { key: 'start_date', label: 'Start Date', type: 'text', required: true },
          { key: 'end_date', label: 'End Date', type: 'text', required: true },
          { key: 'duration_label', label: 'Duration Label', type: 'text', required: true },
          { key: 'one_liner', label: 'One-liner', type: 'textarea', required: true },
          { key: 'description', label: 'Description', type: 'textarea', required: true },
        ]}
      />

      <AdminCollectionManager
        table="education"
        title="Education Entries"
        basePath="/education"
        hasSeo={false}
        initialRecords={eduRes.data || []}
        fields={[
          { key: 'level', label: 'Level (e.g. MCA)', type: 'text', required: true },
          { key: 'degree_title', label: 'Degree Title', type: 'text', required: true },
          { key: 'institution', label: 'Institution', type: 'text' },
          { key: 'university_or_board', label: 'University / Board', type: 'text' },
          { key: 'score_label', label: 'Score', type: 'text', required: true },
        ]}
      />

      <AdminCollectionManager
        table="services"
        title="Services Entries"
        basePath="/services"
        hasSeo={false}
        initialRecords={srvRes.data || []}
        fields={[
          { key: 'title', label: 'Service Title', type: 'text', required: true },
          { key: 'slug', label: 'Slug', type: 'text', required: true },
          { key: 'checkpoint_label', label: 'Checkpoint Label', type: 'text', required: true },
          { key: 'summary', label: 'Summary', type: 'textarea', required: true },
        ]}
      />

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#E8E8EB]">
          Read-Only Admin Audit Log
        </h2>
        <div className="space-y-2">
          {(auditRes.data || []).length === 0 ? (
            <p className="text-sm text-[#9C9CA8]">No audit entries recorded yet.</p>
          ) : (
            (auditRes.data || []).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#17171F]/80 px-4 py-3 text-xs"
              >
                <div>
                  <span className="font-semibold text-[#E8E8EB]">
                    {log.summary}
                  </span>
                  <span className="ml-2 text-[#9C9CA8]">
                    by {log.actor_email || 'system'}
                  </span>
                </div>
                <span className="font-mono-label text-[#00D9FF]">
                  {log.action} · {log.target_table}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
