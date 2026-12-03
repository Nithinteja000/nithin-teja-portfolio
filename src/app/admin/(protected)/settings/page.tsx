import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminCollectionManager } from '@/components/admin/AdminCollectionManager';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  const db = createSupabaseAdminClient();

  const [
    profileRes,
    skillsRes,
    interestsRes,
    expRes,
    eduRes,
    srvRes,
    contactSetRes,
    siteSetRes,
    auditRes,
  ] = db
    ? await Promise.all([
        db.from('profile').select('*').limit(1),
        db.from('skills').select('*').order('sort_order'),
        db.from('interests').select('*').order('sort_order'),
        db.from('experience').select('*').order('sort_order'),
        db.from('education').select('*').order('sort_order'),
        db.from('services').select('*').order('sort_order'),
        db.from('contact_settings').select('*').limit(1),
        db.from('site_settings').select('*').limit(1),
        db
          .from('admin_audit_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(25),
      ])
    : [
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
        { data: [] },
      ];

  return (
    <div className="space-y-14">
      <AdminCollectionManager
        table="profile"
        title="Profile & Hero Bio"
        basePath="/about"
        hasSeo={false}
        allowCreate={false}
        allowDelete={false}
        initialRecords={profileRes.data || []}
        fields={[
          { key: 'full_name', label: 'Full Name', type: 'text', required: true },
          { key: 'brand_name', label: 'Brand Name', type: 'text', required: true },
          { key: 'tagline', label: 'Tagline', type: 'text', required: true },
          { key: 'hero_headline', label: 'Hero Headline', type: 'text', required: true },
          {
            key: 'hero_support_line',
            label: 'Hero Supporting Line',
            type: 'textarea',
            required: true,
          },
          {
            key: 'identity_labels',
            label: 'Identity Badges (comma-separated)',
            type: 'tags',
          },
          { key: 'about_headline', label: 'About Headline', type: 'text', required: true },
          { key: 'about_intro', label: 'About Intro', type: 'textarea', required: true },
          { key: 'avatar_url', label: 'Avatar URL', type: 'text' },
          { key: 'resume_url', label: 'Resume PDF URL', type: 'text' },
        ]}
      />

      <AdminCollectionManager
        table="skills"
        title="Skills & Capabilities"
        basePath="/skills"
        hasSeo={false}
        initialRecords={skillsRes.data || []}
        fields={[
          { key: 'name', label: 'Skill Name', type: 'text', required: true },
          { key: 'slug', label: 'Slug', type: 'text', required: true },
          {
            key: 'category',
            label: 'Module Category',
            type: 'select',
            options: ['Product', 'Research', 'Design', 'Technology', 'Execution'],
          },
          { key: 'description', label: 'Description', type: 'textarea', required: true },
          {
            key: 'experience_note',
            label: 'Real-World Experience Note',
            type: 'textarea',
            required: true,
          },
          {
            key: 'related_skills',
            label: 'Related Skills (comma-separated)',
            type: 'tags',
          },
          {
            key: 'project_examples',
            label: 'Project Examples (comma-separated)',
            type: 'tags',
          },
        ]}
      />

      <AdminCollectionManager
        table="interests"
        title="Interests & Curiosity Multiverse"
        basePath="/interests"
        hasSeo={false}
        initialRecords={interestsRes.data || []}
        fields={[
          { key: 'name', label: 'Interest / World', type: 'text', required: true },
          { key: 'slug', label: 'Slug', type: 'text', required: true },
          {
            key: 'universe_theme',
            label: 'Universe Theme Label',
            type: 'text',
            required: true,
          },
          {
            key: 'why_it_interests_me',
            label: 'Why It Interests Me',
            type: 'textarea',
            required: true,
          },
          {
            key: 'current_exploration',
            label: 'Current Exploration',
            type: 'textarea',
            required: true,
          },
          {
            key: 'related_project_slugs',
            label: 'Related Project Slugs (comma-separated)',
            type: 'tags',
          },
        ]}
      />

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
          { key: 'skills', label: 'Skills Applied (comma-separated)', type: 'tags' },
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

      <AdminCollectionManager
        table="contact_settings"
        title="Contact & Social Settings"
        basePath="/contact"
        hasSeo={false}
        allowCreate={false}
        allowDelete={false}
        initialRecords={contactSetRes.data || []}
        fields={[
          { key: 'email', label: 'Contact Email', type: 'text', required: true },
          { key: 'linkedin_url', label: 'LinkedIn URL', type: 'text', required: true },
          { key: 'github_url', label: 'GitHub URL', type: 'text', required: true },
          { key: 'instagram_url', label: 'Instagram URL', type: 'text', required: true },
          {
            key: 'instagram_handle',
            label: 'Instagram Handle',
            type: 'text',
            required: true,
          },
          { key: 'location_label', label: 'Location', type: 'text', required: true },
          {
            key: 'availability_note',
            label: 'Availability Note',
            type: 'textarea',
            required: true,
          },
          { key: 'resume_url', label: 'Resume URL', type: 'text' },
        ]}
      />

      <AdminCollectionManager
        table="site_settings"
        title="Site & Global SEO Settings"
        basePath="/"
        hasSeo={false}
        allowCreate={false}
        allowDelete={false}
        initialRecords={siteSetRes.data || []}
        fields={[
          { key: 'site_name', label: 'Site Brand Name', type: 'text', required: true },
          {
            key: 'canonical_url',
            label: 'Canonical Domain URL',
            type: 'text',
            required: true,
          },
          {
            key: 'default_seo_title',
            label: 'Default SEO Title',
            type: 'text',
            required: true,
          },
          {
            key: 'default_seo_description',
            label: 'Default SEO Meta Description',
            type: 'textarea',
            required: true,
          },
          { key: 'allow_ai_crawlers', label: 'Allow AI Crawlers', type: 'checkbox' },
        ]}
      />

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-medium text-white">
          Read-Only Admin Audit Log
        </h2>
        <div className="space-y-2">
          {(auditRes.data || []).length === 0 ? (
            <p className="text-sm text-[#EAE7E1]">No audit entries recorded yet.</p>
          ) : (
            (auditRes.data || []).map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/14 bg-[#2B251F]/80 px-4 py-3 text-xs"
              >
                <div>
                  <span className="font-semibold text-white">{log.summary}</span>
                  <span className="ml-2 text-[#EAE7E1]">
                    by {log.actor_email || 'system'}
                  </span>
                </div>
                <span className="font-mono-label text-[#DFC8A8]">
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
