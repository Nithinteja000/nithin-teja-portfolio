'use client';

import { ResearchMotionBackdrop } from '@/components/sections/ResearchMotionBackdrop';

export function ResearchVisualBanner() {
  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl border border-[#231E19]/15 bg-gradient-to-br from-[#F4EFE6] via-[#EAE1D3] to-[#DDD2C0]">
      {/* Smooth Playing Background 3D Motion Scene */}
      <ResearchMotionBackdrop variant="banner" />

      {/* Giant Editorial Typography Layered Over Warm 3D Backdrop */}
      <svg
        aria-hidden="true"
        role="presentation"
        viewBox="0 0 900 240"
        className="pointer-events-none relative z-10 h-full w-full select-none"
      >
        <text
          x="450"
          y="150"
          textAnchor="middle"
          fill="#231E19"
          fillOpacity="0.12"
          fontSize="135"
          fontWeight="600"
          letterSpacing="-4"
        >
          CURIOSITY
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-[#231E19]/15 bg-[#231E19]/90 px-4 py-2.5 text-white backdrop-blur-sm">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em]">
          WARM EDITORIAL 3D STUDY
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#DFC8A8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#DFC8A8]" />
          LIVE 3D MOTION
        </span>
      </div>
    </div>
  );
}
