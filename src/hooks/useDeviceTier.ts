'use client';

import { useSyncExternalStore } from 'react';

export type DeviceTier = 'high' | 'mid' | 'low' | 'mobile';

function subscribeMedia(query: string, callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia(query);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function subscribeResize(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('resize', callback, { passive: true });
  return () => window.removeEventListener('resize', callback);
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia('(prefers-reduced-motion: reduce)', cb),
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches),
    () => false
  );
}

export function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function getClientTierSnapshot(): string {
  if (typeof window === 'undefined') return 'mid:0';
  const touch =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    Boolean(window.matchMedia?.('(pointer: coarse)').matches);
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;

  let tier: DeviceTier = 'mid';
  if (width < 768 || touch) {
    tier = 'mobile';
  } else if (cores <= 2 || (memory !== undefined && memory <= 2)) {
    tier = 'low';
  } else if (cores >= 8 && (memory === undefined || memory >= 8)) {
    tier = 'high';
  }
  return `${tier}:${touch ? '1' : '0'}`;
}

export function useDeviceTier(): {
  tier: DeviceTier;
  reducedMotion: boolean;
  isTouch: boolean;
  particleBudget: number;
  enable3D: boolean;
} {
  const reducedMotion = usePrefersReducedMotion();
  const snapshot = useSyncExternalStore(
    subscribeResize,
    getClientTierSnapshot,
    () => 'mid:0'
  );

  const [tierRaw, touchRaw] = snapshot.split(':');
  const tier = (tierRaw as DeviceTier) || 'mid';
  const isTouch = touchRaw === '1';

  const particleBudget =
    reducedMotion || tier === 'low'
      ? 0
      : tier === 'mobile'
        ? 220
        : tier === 'mid'
          ? 650
          : 1000;

  return {
    tier,
    reducedMotion,
    isTouch,
    particleBudget,
    enable3D: !reducedMotion && tier !== 'low',
  };
}
