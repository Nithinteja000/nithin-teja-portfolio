'use client';

import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { HeroCityScene } from '@/components/3d/HeroCityScene';

export function HeroVisualShell({
  variant = 'hero',
}: {
  variant?: 'hero' | 'contact';
}) {
  const { particleBudget } = useDeviceTier();

  return (
    <LazyCanvas
      cameraPosition={variant === 'contact' ? [0, 1.4, 8] : [0, 1.8, 9.5]}
      fov={46}
      fallback={
        <div
          aria-hidden="true"
          className="h-full w-full bg-[radial-gradient(circle_at_72%_32%,rgba(223,200,168,0.22),transparent_48%),radial-gradient(circle_at_24%_74%,rgba(156,122,84,0.18),transparent_46%),linear-gradient(180deg,#1E1A16_0%,#2B251F_100%)]"
        />
      }
    >
      <HeroCityScene particleBudget={particleBudget} variant={variant} />
    </LazyCanvas>
  );
}
