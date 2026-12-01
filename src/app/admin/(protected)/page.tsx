import Link from 'next/link';
import { createSupabaseAdminClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const db = createSupabaseAdminClient();

  let counts = {
    projectsPublished: 0,
    projectsDraft: 0,
    research: 0,
    caseStudies: 0,
    experience: 0,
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
    const [projRes, resRes, csRes, expRes, colRes, conRes, logRes] =
      await Promise.all([
        db.from('projects').select('status'),
        db.from('research').select('id', { count: 'exact', head: true }),
        db.from('case_studies').select('id', { count: 'exact', head: true }),
        db.from('experience').select('id', { count: 'exact', head: true }),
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
      collaborations: colRes.count || 0,
      contacts: conRes.count || 0,
    };
    recentLogs = logRes.data || [];
  }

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
      label: 'Collaboration Requests',
      value: counts.collaborations,
      href: '/admin/submissions',
    },
    {
      label: 'Contact Messages',
      value: counts.contacts,
      href: '/admin/submissions',
    },
    {
      label: 'Experience Entries',
      value: counts.experience,
      href: '/admin/settings',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-bold text-[#E8E8EB]">
          CMS Overview
        </h1>
        <p className="text-sm text-[#9C9CA8]">
          Manage published content, drafts, resume uploads, SEO metadata, and
          incoming submissions.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-white/10 bg-[#17171F]/80 p-5 hover:border-[#00D9FF]/60 transition-colors"
          >
            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#9C9CA8]">
              {card.label}
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-[#E8E8EB]">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-white/10 bg-[#17171F]/80 p-6 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#E8E8EB]">
          Recent Admin Activity
        </h2>
        {recentLogs.length === 0 ? (
          <p className="text-sm text-[#9C9CA8]">No activity recorded yet.</p>
        ) : (
          <ul className="space-y-2 text-xs">
            {recentLogs.map((log) => (
              <li
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0A0A0D] px-4 py-2.5"
              >
                <span className="text-[#E8E8EB]">{log.summary}</span>
                <span className="font-mono-label text-[#00D9FF]">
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
