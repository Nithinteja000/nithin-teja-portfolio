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
      {/* Real 3D Futuristic Racing Car + Speed Tunnel (PRD §10 Section 06 + Pin 4 Emerald) */}
      <div className="rounded-2xl border border-[#4ADE80]/30 bg-gradient-to-br from-[#071A0E] via-[#05110A] to-[#04080F] p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono-label text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
            <Gauge className="h-4 w-4" />
            <span>3D SPEED TUNNEL — FROM EARLY IDEA TO LAUNCH</span>
          </div>
          <span className="font-mono-label text-xs text-[#94A3B8]">
            CLICK ANY CHECKPOINT TO ACCELERATE
          </span>
        </div>

        <div className="relative h-56 sm:h-72 w-full overflow-hidden rounded-xl border border-white/10 bg-[#040D07]">
          <LazyCanvas cameraPosition={[2.6, 1.45, 4.4]} fov={46}>
            <RacingCarScene
              activeCheckpoint={activeCheckpoint}
              particleCount={particleCount}
            />
          </LazyCanvas>
          <div className="pointer-events-none absolute left-4 bottom-3 rounded-full border border-[#4ADE80]/40 bg-[#040D07]/85 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#4ADE80] backdrop-blur-md">
            ACTIVE STAGE: {CHECKPOINTS[activeCheckpoint].label}
          </div>
        </div>

        <div className="relative pt-2">
          <div className="h-1 w-full rounded-full bg-white/10" />
          <motion.div
            className="absolute top-2 left-0 h-1 rounded-full bg-gradient-to-r from-[#199E49] via-[#4ADE80] to-[#38BDF8]"
            animate={{
              width: `${((activeCheckpoint + 1) / CHECKPOINTS.length) * 100}%`,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: 'easeOut' }}
          />
          <div className="mt-5 grid gap-3 sm:grid-cols-4">
            {CHECKPOINTS.map((cp, idx) => {
              const active = idx === activeCheckpoint;
              return (
                <button
                  key={cp.id}
                  type="button"
                  onClick={() => setActiveCheckpoint(idx)}
                  className={`rounded-xl border p-4 text-left transition-[transform,background-color,border-color,box-shadow] duration-100 active:scale-[0.98] cursor-pointer touch-manipulation ${
                    active
                      ? 'border-[#4ADE80] bg-[#071A0E]/95 shadow-[0_0_20px_rgba(74,222,128,0.25)]'
                      : 'border-white/10 bg-[#071A0E]/45 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#4ADE80]">
                      {cp.label}
                    </p>
                    {active && (
                      <span className="h-2 w-2 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#F1F5F9]">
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
            className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-7 hover:border-[#4ADE80]/55 transition-colors"
          >
            <div className="space-y-4">
              <span className="inline-block font-mono-label text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
                {service.checkpoint_label}
              </span>
              <h2 className="font-display text-2xl font-bold text-[#F1F5F9]">
                {service.title}
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {service.summary}
              </p>
            </div>

            <ul className="mt-6 space-y-2 border-t border-white/10 pt-4 text-xs text-[#F1F5F9]/85">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4ADE80]" />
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
