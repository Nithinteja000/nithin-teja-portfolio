import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminCollectionManager } from '@/components/admin/AdminCollectionManager';

export const dynamic = 'force-dynamic';

export default async function AdminCaseStudiesPage() {
  const db = createSupabaseAdminClient();
  const { data } = db
    ? await db
        .from('case_studies')
        .select('*')
        .order('sort_order', { ascending: true })
    : { data: [] };

  return (
    <AdminCollectionManager
      table="case_studies"
      title="Case Studies CMS"
      basePath="/case-studies"
      initialRecords={data || []}
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text', required: true },
        {
          key: 'cover_image_url',
          label: 'Cover Image URL (paste from Media)',
          type: 'text',
        },
        { key: 'overview', label: 'Overview', type: 'textarea', required: true },
        { key: 'problem', label: '01 Problem', type: 'textarea', required: true },
        { key: 'research', label: '02 Research', type: 'textarea' },
        { key: 'discovery', label: '03 Discovery', type: 'textarea' },
        { key: 'strategy', label: '06 Strategy', type: 'textarea' },
        { key: 'design', label: '07 Design', type: 'textarea' },
        { key: 'engineering', label: '08 Engineering', type: 'textarea' },
        { key: 'deployment', label: '11 Deployment', type: 'textarea' },
        {
          key: 'outcomes_and_learnings',
          label: '12 Outcomes & Learnings',
          type: 'textarea',
        },
      ]}
    />
  );
}
