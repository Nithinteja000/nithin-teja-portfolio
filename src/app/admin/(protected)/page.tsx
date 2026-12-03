import Link from 'next/link';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminSeedSyncButton } from '@/components/admin/AdminSeedSyncButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const db = createSupabaseAdminClient();

  let counts = {
    projectsPublished: 0,
    projectsDraft: 0,
    research: 0,
    caseStudies: 0,
    experience: 0,
    skills: 0,
    interests: 0,
    services: 0,
    collaborations: 0,
    contacts: 0,
  };
  let recentLogs: Array<{
    id: string;
    action: string;
    target_table: string;
    summary: string;
    created_at: string;
  }> = [];

  if (db) {
    const [
      projRes,
      resRes,
      csRes,
      expRes,
      skRes,
      intRes,
      srvRes,
      colRes,
      conRes,
      logRes,
    ] = await Promise.all([
      db.from('projects').select('status'),
      db.from('research').select('id', { count: 'exact', head: true }),
      db.from('case_studies').select('id', { count: 'exact', head: true }),
      db.from('experience').select('id', { count: 'exact', head: true }),
      db.from('skills').select('id', { count: 'exact', head: true }),
      db.from('interests').select('id', { count: 'exact', head: true }),
      db.from('services').select('id', { count: 'exact', head: true }),
      db
        .from('collaboration_submissions')
        .select('id', { count: 'exact', head: true }),
      db
        .from('contact_submissions')
        .select('id', { count: 'exact', head: true }),
      db
        .from('admin_audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(8),
    ]);

    const projRows = projRes.data || [];
    counts = {
      projectsPublished: projRows.filter((p) => p.status === 'published').length,
      projectsDraft: projRows.filter((p) => p.status !== 'published').length,
      research: resRes.count || 0,
      caseStudies: csRes.count || 0,
      experience: expRes.count || 0,
      skills: skRes.count || 0,
      interests: intRes.count || 0,
      services: srvRes.count || 0,
      collaborations: colRes.count || 0,
      contacts: conRes.count || 0,
    };
    recentLogs = logRes.data || [];
  }

  const hasMissingSeedTables =
    counts.research === 0 ||
    counts.caseStudies === 0 ||
    counts.skills === 0 ||
    counts.interests === 0 ||
    counts.services === 0;

  const statCards = [
    {
      label: 'Projects (Published / Draft)',
      value: `${counts.projectsPublished} / ${counts.projectsDraft}`,
      href: '/admin/projects',
    },
    { label: 'Research Posts', value: counts.research, href: '/admin/research' },
    {
      label: 'Case Studies',
      value: counts.caseStudies,
      href: '/admin/case-studies',
    },
    {
      label: 'Skills / Interests / Services',
      value: `${counts.skills} / ${counts.interests} / ${counts.services}`,
      href: '/admin/settings',
    },
    {
      label: 'Collaboration Requests',
      value: counts.collaborations,
      href: '/admin/submissions',
    },
    {
      label: 'Contact Messages',
      value: counts.contacts,
      href: '/admin/submissions',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-medium text-white">
          CMS Overview
        </h1>
        <p className="text-sm text-[#EAE7E1]">
          Manage published content, drafts, resume uploads, SEO metadata, and
          incoming submissions. Saving updates live pages automatically.
        </p>
      </div>

      {hasMissingSeedTables && <AdminSeedSyncButton />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-white/14 bg-[#2B251F]/80 p-5 hover:border-[#DFC8A8]/70 transition-colors"
          >
            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#EAE7E1]">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl font-medium text-white">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-white/14 bg-[#2B251F]/80 p-6 space-y-4">
        <h2 className="font-display text-xl font-medium text-white">
          Recent Admin Activity
        </h2>
        {recentLogs.length === 0 ? (
          <p className="text-sm text-[#EAE7E1]">No activity recorded yet.</p>
        ) : (
          <ul className="space-y-2 text-xs">
            {recentLogs.map((log) => (
              <li
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/12 bg-[#1E1A16] px-4 py-2.5"
              >
                <span className="text-white">{log.summary}</span>
                <span className="font-mono-label text-[#DFC8A8]">
                  {log.action} · {log.target_table}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
