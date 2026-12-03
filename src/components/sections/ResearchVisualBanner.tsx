'use client';

import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { BiolumOrbScene } from '@/components/3d/BiolumOrbScene';

export function ResearchVisualBanner() {
  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl border border-[#231E19]/15 bg-gradient-to-br from-[#F4EFE6] via-[#EAE1D3] to-[#DDD2C0]">
      {/* Giant Editorial Typography Behind Warm Sculptural 3D Orb */}
      <svg
        aria-hidden="true"
        role="presentation"
        viewBox="0 0 900 240"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <text
          x="450"
          y="150"
          textAnchor="middle"
          fill="#231E19"
          fillOpacity="0.14"
          fontSize="135"
          fontWeight="600"
          letterSpacing="-4"
        >
          CURIOSITY
        </text>
      </svg>

      <div className="relative z-10 h-full w-full">
        <LazyCanvas
          cameraPosition={[0, 0, 5.5]}
          fov={44}
          fallback={
            <div
              aria-hidden="true"
              className="h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(156,122,84,0.32),transparent_55%)]"
            />
          }
        >
          <BiolumOrbScene />
        </LazyCanvas>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-[#231E19]/15 bg-[#231E19]/90 px-4 py-2.5 text-white">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em]">
          WARM EDITORIAL 3D STUDY
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#DFC8A8]">
          INTERACTIVE
        </span>
      </div>
    </div>
  );
}
