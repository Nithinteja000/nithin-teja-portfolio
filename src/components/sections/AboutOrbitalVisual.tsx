'use client';

import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { OrbitalCoreScene } from '@/components/3d/OrbitalCoreScene';
import { DnaHelixScene } from '@/components/3d/DnaHelixScene';

export function AboutOrbitalVisual({
  mode = 'dna',
  accentColor = '#DFC8A8',
  secondaryColor = '#9C7A54',
  label = '3D INTERSECTION HELIX',
}: {
  mode?: 'dna' | 'orbital';
  accentColor?: string;
  secondaryColor?: string;
  label?: string;
}) {
  const { tier } = useDeviceTier();
  const particleCount = tier === 'high' ? 95 : tier === 'mid' ? 60 : 30;

  return (
    <div className="relative h-72 sm:h-88 w-full overflow-hidden rounded-2xl border border-white/16 bg-gradient-to-br from-[#3C362F] via-[#2B251F] to-[#1E1A16]">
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
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/12 bg-[#1E1A16]/85 px-4 py-2.5">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#DFC8A8]">
          {label}
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#EAE7E1]">
          INTERACTIVE 3D
        </span>
      </div>
    </div>
  );
}
