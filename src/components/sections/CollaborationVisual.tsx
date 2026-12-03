'use client';

import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { ParticleFieldScene } from '@/components/3d/ParticleFieldScene';

export function CollaborationVisual() {
  const { particleBudget } = useDeviceTier();
  const count = Math.min(900, Math.max(0, Math.floor(particleBudget * 0.45)));

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-white/16 bg-[#2B251F]/90">
      <LazyCanvas cameraPosition={[0, 0, 7]} fov={50}>
        <ParticleFieldScene count={count} converge />
      </LazyCanvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/12 bg-[#1E1A16]/85 px-4 py-2.5">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#DFC8A8]">
          MULTI-DISCIPLINARY CONVERGENCE CORE
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#EAE7E1]">
          ALL BACKGROUNDS WELCOME
        </span>
      </div>
    </div>
  );
}
