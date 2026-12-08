'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  CMS_SYNC_CHANNEL,
  CMS_SYNC_STORAGE_KEY,
} from '@/lib/realtime/cms-sync';

/**
 * Subscribes to CMS mutation broadcasts so open public pages refresh automatically
 * in real time whenever content is published, edited, or deleted in /admin.
 */
export function CmsLiveSync() {
  const router = useRouter();
  const refreshTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const scheduleRefresh = () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
      refreshTimerRef.current = window.setTimeout(() => {
        router.refresh();
      }, 120);
    };

    let channel: BroadcastChannel | null = null;
    try {
      if ('BroadcastChannel' in window) {
        channel = new BroadcastChannel(CMS_SYNC_CHANNEL);
        channel.onmessage = () => scheduleRefresh();
      }
    } catch {
      channel = null;
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === CMS_SYNC_STORAGE_KEY) {
        scheduleRefresh();
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
      if (channel) {
        channel.close();
      }
      window.removeEventListener('storage', onStorage);
    };
  }, [router]);

  return null;
}
