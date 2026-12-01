import { SITE_CONFIG } from '@/config/site';

export default function GlobalLoading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#38BDF8]/25 border-t-[#38BDF8]" />
      <p className="font-mono-label text-xs uppercase tracking-[0.24em] text-[#94A3B8]">
        {SITE_CONFIG.microcopy.loading}
      </p>
    </div>
  );
}
