'use client';

import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '@/config/site';
import { usePrefersReducedMotion } from '@/hooks/useDeviceTier';

export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<'enter' | 'fading' | 'done'>('enter');

  useEffect(() => {
    if (reducedMotion) return;
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 220);
    const doneTimer = window.setTimeout(() => setPhase('done'), 620);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [reducedMotion]);

  if (reducedMotion || phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[120] flex justify-center pt-5 transition-opacity duration-400 ease-out ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="rounded-full border border-white/20 bg-[#1E1A16]/90 px-4 py-1.5 backdrop-blur-md shadow-[0_8px_24px_rgba(14,11,8,0.45)]">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-white">
          {SITE_CONFIG.brandName}
        </span>
      </div>
    </div>
  );
}
