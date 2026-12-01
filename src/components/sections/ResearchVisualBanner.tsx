'use client';

import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { BiolumOrbScene } from '@/components/3d/BiolumOrbScene';

export function ResearchVisualBanner() {
  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-2xl border border-black/15 bg-gradient-to-br from-[#E4E7EC] via-[#D9DCE1] to-[#BCC3CE]">
      {/* Pin 2 NOOMO LABS Giant Display Typography Behind 3D Orb */}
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
          fill="#0A0A0A"
          fillOpacity="0.88"
          fontSize="135"
          fontWeight="800"
          letterSpacing="-5"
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
              className="h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(180,86,212,0.45),transparent_55%)]"
            />
          }
        >
          <BiolumOrbScene />
        </LazyCanvas>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-between border-t border-black/10 bg-[#0A0A0A]/80 px-4 py-2.5 text-white backdrop-blur-md">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em]">
          [PIN 02 STUDIO CONTRAST / 3D ORB]
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#E5B4F5]">
          INTERACTIVE
        </span>
      </div>
    </div>
  );
}
