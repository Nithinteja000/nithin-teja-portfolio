'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STAGES } from '@/config/site';
import { useDeviceTier } from '@/hooks/useDeviceTier';

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { reducedMotion } = useDeviceTier();
  const current = PROCESS_STAGES[activeIndex];

  return (
    <div className="space-y-10">
      <div className="glass-surface rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
            STAGE {current.number} / 06 â€” {current.cue}
          </span>
          <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F2F0EC]">
            {current.visualState}
          </span>
        </div>

        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#F5EFE6]/12">
          <motion.div
            className="h-full bg-gradient-to-r from-[#8A6D4B] via-[#C9AD88] to-[#DFC8A8]"
            animate={{
              width: `${((activeIndex + 1) / PROCESS_STAGES.length) * 100}%`,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.35, ease: 'easeOut' }}
          />
        </div>

        <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {PROCESS_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl border p-3.5 text-left transition-[transform,background-color,border-color] duration-100 active:scale-[0.97] cursor-pointer ${
                  active
                    ? 'border-[#DFC8A8] bg-[#2B251F]/95 shadow-[0_8px_20px_rgba(18,14,10,0.28)]'
                    : 'border-white/12 bg-[#1E1A16]/60 hover:border-[#DFC8A8]/45'
                }`}
              >
                <p className="font-mono-label text-[10px] text-[#DFC8A8]">
                  {stage.number}
                </p>
                <p className="mt-1 font-display text-base font-medium text-white">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.number}
          initial={reducedMotion ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl border border-[#DFC8A8]/30 bg-[#1E1A16]/90 p-6 sm:p-8 space-y-3"
        >
          <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
            {current.number} / {current.title}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
            {current.title} â€” {current.cue}
          </h2>
          <p className="text-base text-[#EAE7E1] leading-relaxed max-w-3xl">
            {current.summary}
          </p>
        </motion.div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROCESS_STAGES.map((stage, idx) => (
          <div
            key={`detail-${stage.number}`}
            onMouseEnter={() => setActiveIndex(idx)}
            className={`glass-surface rounded-2xl p-6 transition-colors ${
              activeIndex === idx
                ? 'border-[#DFC8A8]/65'
                : 'border-white/12'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                STAGE {stage.number}
              </span>
              <span className="font-mono-label text-[11px] text-[#F2F0EC]">
                {stage.cue}
              </span>
            </div>
            <h3 className="font-display text-2xl font-medium text-white mb-2">
              {stage.title}
            </h3>
            <p className="text-sm text-[#EAE7E1] leading-relaxed">
              {stage.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
