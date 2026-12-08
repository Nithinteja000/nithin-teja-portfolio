'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gauge } from 'lucide-react';
import type { ServiceItem } from '@/types/database';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { RacingCarScene } from '@/components/3d/RacingCarScene';

const CHECKPOINTS = [
  { id: 'direction', label: '01 / DIRECTION', detail: 'Product Thinking & Journeys' },
  { id: 'design', label: '02 / DESIGN', detail: 'Usability, Clarity & UI' },
  { id: 'build', label: '03 / BUILD', detail: 'Web, Apps & AI Workflows' },
  { id: 'launch', label: '04 / LAUNCH', detail: 'Execution, SEO & Growth' },
] as const;

export function ServicesTrack({ services }: { services: ServiceItem[] }) {
  const [activeCheckpoint, setActiveCheckpoint] = useState(0);
  const { reducedMotion, tier } = useDeviceTier();
  const particleCount = tier === 'high' ? 140 : tier === 'mid' ? 80 : 35;

  return (
    <div className="space-y-12">
      {/* 3D Sculpted Car + Warm Editorial Speed Track */}
      <div className="rounded-2xl border border-[#DFC8A8]/25 bg-gradient-to-br from-[#3C362F] via-[#2B251F] to-[#1E1A16] p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
            <Gauge className="h-4 w-4" />
            <span>3D SPEED TUNNEL — FROM EARLY IDEA TO LAUNCH</span>
          </div>
          <span className="font-mono-label text-xs text-[#EAE7E1]">
            CLICK ANY CHECKPOINT TO ACCELERATE
          </span>
        </div>

        <div className="relative h-56 sm:h-72 w-full overflow-hidden rounded-xl border border-white/15 bg-[#1E1A16]">
          <LazyCanvas cameraPosition={[2.6, 1.45, 4.4]} fov={46}>
            <RacingCarScene
              activeCheckpoint={activeCheckpoint}
              particleCount={particleCount}
            />
          </LazyCanvas>
          <div className="pointer-events-none absolute left-4 bottom-3 rounded-full border border-[#DFC8A8]/40 bg-[#1E1A16]/90 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#DFC8A8]">
            ACTIVE STAGE: {CHECKPOINTS[activeCheckpoint].label}
          </div>
        </div>

        <div className="relative pt-2">
          <div className="h-1 w-full rounded-full bg-[#F5EFE6]/15" />
          <motion.div
            className="absolute top-2 left-0 h-1 rounded-full bg-gradient-to-r from-[#8A6D4B] via-[#C9AD88] to-[#DFC8A8]"
            animate={{
              width: `${((activeCheckpoint + 1) / CHECKPOINTS.length) * 100}%`,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: 'easeOut' }}
          />
          <div className="mt-5 grid gap-3 grid-cols-2 sm:grid-cols-4">
            {CHECKPOINTS.map((cp, idx) => {
              const active = idx === activeCheckpoint;
              return (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => setActiveCheckpoint(idx)}
                  className={`rounded-xl border p-4 text-left transition-[transform,background-color,border-color,box-shadow] duration-100 active:scale-[0.98] cursor-pointer touch-manipulation ${
                    active
                      ? 'border-[#DFC8A8] bg-[#2B251F]/95 shadow-[0_8px_20px_rgba(18,14,10,0.28)]'
                      : 'border-white/12 bg-[#1E1A16]/60 hover:border-[#DFC8A8]/45'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#DFC8A8]">
                      {cp.label}
                    </p>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#DFC8A8]" />
                    )}
                  </div>
                  <p className="mt-1 text-sm font-medium text-white">
                    {cp.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6 Services Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => (
          <motion.article
            key={service.id}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
              delay: reducedMotion ? 0 : idx * 0.03,
            }}
            className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7 hover:border-[#DFC8A8]/55 transition-colors"
          >
            <div className="space-y-4">
              <span className="inline-block font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                {service.checkpoint_label}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-white">
                {service.title}
              </h2>
              <p className="text-sm text-[#EAE7E1] leading-relaxed">
                {service.summary}
              </p>
            </div>

            <ul className="mt-6 space-y-2 border-t border-white/12 pt-4 text-xs text-[#E8DFD1]">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFC8A8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
