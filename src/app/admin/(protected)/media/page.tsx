import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { AdminMediaManager } from '@/components/admin/AdminMediaManager';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  const db = createSupabaseAdminClient();
  const { data } = db
    ? await db
        .from('media_assets')
        .select('*')
        .order('created_at', { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-3xl font-bold text-[#E8E8EB]">
          Media &amp; Resume CMS
        </h1>
        <p className="text-sm text-[#9C9CA8]">
          Upload portfolio images or update your live Resume PDF (automatically
          reflected on Contact and Profile).
        </p>
      </div>

      <AdminMediaManager initialAssets={data || []} />
    </div>
  );
}
