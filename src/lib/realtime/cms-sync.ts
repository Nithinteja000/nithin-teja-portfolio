'use client';

const CMS_SYNC_CHANNEL = 'nithin-cms-sync';
const CMS_SYNC_STORAGE_KEY = 'nithin-cms-sync-ts';

/**
 * Notifies any open portfolio tabs in real time whenever content, media, or seed data updates in /admin.
 */
export function notifyCmsContentUpdated(table = 'all') {
  if (typeof window === 'undefined') return;
  const payload = { table, timestamp: Date.now() };

  try {
    if ('BroadcastChannel' in window) {
      const channel = new BroadcastChannel(CMS_SYNC_CHANNEL);
      channel.postMessage(payload);
      channel.close();
    }
  } catch {
    // Ignore environments blocking BroadcastChannel
  }

  try {
    window.localStorage.setItem(CMS_SYNC_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / private browsing restrictions
  }
}

export { CMS_SYNC_CHANNEL, CMS_SYNC_STORAGE_KEY };
