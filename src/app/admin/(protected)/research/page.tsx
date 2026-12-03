import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminCollectionManager } from '@/components/admin/AdminCollectionManager';

export const dynamic = 'force-dynamic';

export default async function AdminResearchPage() {
  const db = createSupabaseAdminClient();
  const { data } = db
    ? await db
        .from('research')
        .select('*')
        .order('sort_order', { ascending: true })
    : { data: [] };

  return (
    <AdminCollectionManager
      table="research"
      title="Research & Exploration CMS"
      basePath="/research"
      initialRecords={data || []}
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        { key: 'topic', label: 'Topic', type: 'text', required: true },
        { key: 'topic_slug', label: 'Topic Slug', type: 'text', required: true },
        { key: 'research_status', label: 'Exploration Status', type: 'text' },
        {
          key: 'cover_image_url',
          label: 'Cover Image URL (paste from Media)',
          type: 'text',
        },
        {
          key: 'related_topics',
          label: 'Related Topics (comma-separated)',
          type: 'tags',
        },
        { key: 'summary', label: 'Summary', type: 'textarea', required: true },
        {
          key: 'research_question',
          label: 'Core Research Question',
          type: 'textarea',
          required: true,
        },
        { key: 'exploration', label: 'Exploration', type: 'textarea' },
        { key: 'evidence', label: 'Evidence', type: 'textarea' },
        { key: 'personal_thoughts', label: 'Personal Thoughts', type: 'textarea' },
      ]}
    />
  );
}
