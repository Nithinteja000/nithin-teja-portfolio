'use client';

import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { ParticleFieldScene } from '@/components/3d/ParticleFieldScene';

export function CollaborationVisual() {
  const { particleBudget } = useDeviceTier();
  const count = Math.min(900, Math.max(0, Math.floor(particleBudget * 0.45)));

  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#17171F]/70">
      <LazyCanvas cameraPosition={[0, 0, 7]} fov={50}>
        <ParticleFieldScene count={count} converge />
      </LazyCanvas>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#0A0A0D]/80 px-4 py-2.5 backdrop-blur-md">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#D9FF57]">
          MULTI-DISCIPLINARY CONVERGENCE CORE
        </span>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#9C9CA8]">
          ALL BACKGROUNDS WELCOME
        </span>
      </div>
    </div>
  );
}
