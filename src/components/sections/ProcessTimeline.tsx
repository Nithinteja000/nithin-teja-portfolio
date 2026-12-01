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
          <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            STAGE {current.number} / 06 — {current.cue}
          </span>
          <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#E0A84B]">
            {current.visualState}
          </span>
        </div>

        <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-[#38BDF8] via-[#E0A84B] to-[#4ADE80]"
            animate={{
              width: `${((activeIndex + 1) / PROCESS_STAGES.length) * 100}%`,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.4, ease: 'easeOut' }}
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
                className={`rounded-xl border p-3.5 text-left backdrop-blur-xl transition-all ${
                  active
                    ? 'border-[#38BDF8] bg-[#081526]/85 shadow-[0_0_20px_rgba(56,189,248,0.22)]'
                    : 'border-white/10 bg-white/[0.04] hover:border-white/25'
                }`}
              >
                <p className="font-mono-label text-[10px] text-[#E0A84B]">
                  {stage.number}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#F1F5F9]">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.number}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl border border-[#38BDF8]/35 bg-[#04080F]/85 p-6 sm:p-8 space-y-3"
        >
          <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
            {current.number} / {current.title}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
            {current.title} — {current.cue}
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed max-w-3xl">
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
                ? 'border-[#38BDF8]/65'
                : 'border-white/10'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#E0A84B]">
                STAGE {stage.number}
              </span>
              <span className="font-mono-label text-[11px] text-[#38BDF8]">
                {stage.cue}
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F1F5F9] mb-2">
              {stage.title}
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {stage.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
