'use client';

import type { AnalyticsEventName } from '@/config/site';

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, data?: Record<string, string | number | boolean>) => void;
    };
  }
}

/**
 * Privacy-conscious cookieless analytics tracker (PRD §25).
 * Never blocks UI interaction and never sends sensitive personal fields.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  payload?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  try {
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(eventName, payload);
    }
  } catch {
    // Analytics must never interrupt user journeys
  }
}
