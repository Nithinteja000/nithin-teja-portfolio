'use client';

import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { OrbitalCoreScene } from '@/components/3d/OrbitalCoreScene';
import { DnaHelixScene } from '@/components/3d/DnaHelixScene';

export function AboutOrbitalVisual({
  mode = 'dna',
  accentColor = '#38BDF8',
  secondaryColor = '#E0A84B',
  label = '3D INTERSECTION HELIX',
}: {
  mode?: 'dna' | 'orbital';
  accentColor?: string;
  secondaryColor?: string;
  label?: string;
}) {
  const { tier } = useDeviceTier();
  const particleCount = tier === 'high' ? 130 : tier === 'mid' ? 75 : 35;

  return (
    <div className="relative h-72 sm:h-88 w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#070D18] via-[#0B1628] to-[#1A2332]/80">
      <LazyCanvas cameraPosition={[0, 0, 6.2]} fov={45}>
        {mode === 'dna' ? (
          <DnaHelixScene particleCount={particleCount} />
        ) : (
          <OrbitalCoreScene
            accentColor={accentColor}
            secondaryColor={secondaryColor}
            particleCount={particleCount}
          />
        )}
      </LazyCanvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#04080F]/75 px-4 py-2.5 backdrop-blur-md">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#38BDF8]">
          {label}
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#E0A84B]">
          INTERACTIVE 3D
        </span>
      </div>
    </div>
  );
}
