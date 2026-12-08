'use client';

import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { ResearchAmbientVideoScene } from '@/components/3d/ResearchAmbientVideoScene';

interface ResearchMotionBackdropProps {
  variant?: 'card' | 'banner';
}

/**
 * Seamlessly plays a smooth 3D orbital & quantum-wave motion study behind Research UI
 * while preserving the site's Warm Cream / Linen and Bronze Espresso editorial palette.
 */
export function ResearchMotionBackdrop({
  variant = 'card',
}: ResearchMotionBackdropProps) {
  const { tier } = useDeviceTier();
  const particleBudget = tier === 'high' ? 110 : tier === 'mid' ? 70 : 32;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Smooth studio light-wave foundation before WebGL mounts or under reduced-motion */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(223,200,168,0.42),transparent_58%),radial-gradient(circle_at_24%_82%,rgba(138,109,75,0.16),transparent_52%)]"
      />

      <div className="absolute inset-0 h-full w-full">
        <LazyCanvas
          cameraPosition={variant === 'card' ? [0, 0.35, 5.4] : [0, 0.25, 5.8]}
          fov={44}
          fallback={
            <div className="h-full w-full bg-[radial-gradient(circle_at_68%_42%,rgba(156,122,84,0.28),transparent_60%)]" />
          }
        >
          <ResearchAmbientVideoScene
            variant={variant}
            particleBudget={particleBudget}
          />
        </LazyCanvas>
      </div>

      {/* Warm cream veil inside cards so foreground typography keeps high WCAG contrast */}
      {variant === 'card' && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFFDF9]/82 via-[#FFFDF9]/66 to-[#F4EFE6]/72 backdrop-blur-[1px]" />
      )}
    </div>
  );
}
