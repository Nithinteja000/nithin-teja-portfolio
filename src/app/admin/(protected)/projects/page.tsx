import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminCollectionManager } from '@/components/admin/AdminCollectionManager';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const db = createSupabaseAdminClient();
  const { data } = db
    ? await db
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
    : { data: [] };

  return (
    <AdminCollectionManager
      table="projects"
      title="Projects CMS"
      basePath="/projects"
      initialRecords={data || []}
      fields={[
        { key: 'title', label: 'Project Title', type: 'text', required: true },
        { key: 'slug', label: 'URL Slug', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'text', required: true },
        {
          key: 'project_state',
          label: 'State',
          type: 'select',
          options: ['LIVE', 'COMPLETED', 'BUILDING', 'EXPERIMENT', 'CONCEPT'],
        },
        {
          key: 'short_description',
          label: 'One-Liner Summary',
          type: 'textarea',
          required: true,
        },
        {
          key: 'full_description',
          label: 'Full Overview',
          type: 'textarea',
          required: true,
        },
        { key: 'problem', label: 'Problem', type: 'textarea' },
        { key: 'discovery', label: 'Discovery Insight', type: 'textarea' },
        { key: 'architecture', label: 'Architecture', type: 'textarea' },
        { key: 'results', label: 'Results', type: 'textarea' },
        { key: 'learnings', label: 'Learnings', type: 'textarea' },
        {
          key: 'thumbnail_url',
          label: 'Thumbnail Image URL (paste from Media)',
          type: 'text',
        },
        {
          key: 'hero_image_url',
          label: 'Hero Image URL (paste from Media)',
          type: 'text',
        },
        { key: 'live_url', label: 'Live Demo URL', type: 'text' },
        { key: 'github_url', label: 'GitHub URL', type: 'text' },
        { key: 'is_featured', label: 'Featured on Home', type: 'checkbox' },
      ]}
    />
  );
}
