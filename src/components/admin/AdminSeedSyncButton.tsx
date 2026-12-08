'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { DatabaseZap } from 'lucide-react';
import { notifyCmsContentUpdated } from '@/lib/realtime/cms-sync';

export function AdminSeedSyncButton() {
  const router = useRouter();
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSync = async () => {
    setSyncing(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/seed', { method: 'POST' });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        seededCounts?: Record<string, number>;
      };
      if (!res.ok || !json.ok) {
        setMessage(json.error || 'Could not sync starter content.');
        return;
      }
      const summary = Object.entries(json.seededCounts || {})
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ');
      setMessage(
        summary
          ? `Synced starter data (${summary}) and refreshed site cache.`
          : 'All CMS collections are already populated.'
      );
      notifyCmsContentUpdated('all');
      router.refresh();
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="rounded-2xl border border-[#DFC8A8]/40 bg-[#2B251F]/90 p-5 flex flex-wrap items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#DFC8A8]">
          DATABASE SYNC
        </p>
        <p className="text-sm text-white">
          Populate empty CMS collections (Research, Case Studies, Skills, Interests, Services) from starter data.
        </p>
        {message && (
          <p className="text-xs text-[#DFC8A8] pt-1">{message}</p>
        )}
      </div>
      <button
        type="button"
        onClick={handleSync}
        disabled={syncing}
        className="inline-flex items-center gap-2 rounded-full bg-[#DFC8A8] px-5 py-2.5 font-mono-label text-xs font-semibold uppercase tracking-wider text-[#1E1A16] hover:bg-white disabled:opacity-60 cursor-pointer"
      >
        <DatabaseZap className="h-4 w-4" />
        {syncing ? 'Syncing...' : 'Sync Starter Data'}
      </button>
    </div>
  );
}
