'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import type { InterestItem } from '@/types/database';
import { useDeviceTier } from '@/hooks/useDeviceTier';
import { LazyCanvas } from '@/components/3d/LazyCanvas';
import { ParticleFieldScene } from '@/components/3d/ParticleFieldScene';

export function MultiversePortals({
  interests,
}: {
  interests: InterestItem[];
}) {
  const [selected, setSelected] = useState<InterestItem | null>(null);
  const { particleBudget, reducedMotion } = useDeviceTier();

  return (
    <div className="space-y-10">
      {/* Ambient Multiverse Particle Portal Banner */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-2xl border border-white/15 bg-[#081224]">
        <LazyCanvas cameraPosition={[0, 0, 7.5]} fov={52}>
          <ParticleFieldScene
            count={Math.min(280, Math.floor(particleBudget * 0.45))}
          />
        </LazyCanvas>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#04080F]/45 px-4 text-center">
          <p className="font-mono-label text-xs uppercase tracking-[0.26em] text-[#38BDF8]">
            CURIOSITY MULTIVERSE / {interests.length} WORLDS
          </p>
          <p className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#F1F5F9]">
            Select any portal to explore what pulls my curiosity
          </p>
        </div>
      </div>

      {/* Responsive Frosted Glass Portal Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {interests.map((interest) => (
          <button
            key={interest.id}
            type="button"
            onClick={() => setSelected(interest)}
            data-cursor="PORTAL"
            className="group glass-surface relative overflow-hidden rounded-2xl p-6 text-left transition-[transform,border-color,box-shadow] duration-100 ease-out hover:-translate-y-1 active:scale-[0.98] hover:border-[#38BDF8]/70 hover:shadow-[0_12px_28px_rgba(56,189,248,0.16)] cursor-pointer touch-manipulation"
          >
            <div
              aria-hidden="true"
              className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#04080F]"
              style={{
                boxShadow: `0 0 16px ${interest.accent_color}45`,
              }}
            >
              <Sparkles
                className="h-4 w-4"
                style={{ color: interest.accent_color }}
              />
            </div>
            <p
              className="font-mono-label text-[10px] uppercase tracking-[0.2em]"
              style={{ color: interest.accent_color }}
            >
              {interest.universe_theme}
            </p>
            <h2 className="mt-1.5 font-display text-xl font-bold text-[#F1F5F9] group-hover:text-[#38BDF8] transition-colors duration-100">
              {interest.name}
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
              {interest.why_it_interests_me}
            </p>
            <p className="mt-4 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#F1F5F9]/70 group-hover:text-[#38BDF8]">
              OPEN PORTAL →
            </p>
          </button>
        ))}
      </div>

      {/* Portal Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portal-dialog-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0D]/80 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={reducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-2xl border border-[#00D9FF]/45 bg-[#17171F] p-6 sm:p-8 space-y-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close portal details"
                className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-[#9C9CA8] hover:text-[#E8E8EB]"
              >
                <X className="h-4 w-4" />
              </button>

              <p
                className="font-mono-label text-xs uppercase tracking-[0.22em]"
                style={{ color: selected.accent_color }}
              >
                {selected.universe_theme}
              </p>

              <h3
                id="portal-dialog-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#E8E8EB]"
              >
                {selected.name}
              </h3>

              <div className="space-y-4 text-sm text-[#9C9CA8] leading-relaxed">
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#E8E8EB] mb-1">
                    WHY IT INTERESTS ME
                  </p>
                  <p>{selected.why_it_interests_me}</p>
                </div>

                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#00D9FF] mb-1">
                    CURRENT EXPLORATION
                  </p>
                  <p>{selected.current_exploration}</p>
                </div>

                {selected.open_questions.length > 0 && (
                  <div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#D9FF57] mb-1">
                      OPEN QUESTIONS
                    </p>
                    <ul className="space-y-1.5">
                      {selected.open_questions.map((q) => (
                        <li key={q}>• {q}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {(selected.related_project_slugs.length > 0 ||
                selected.related_research_topics.length > 0) && (
                <div className="flex flex-wrap gap-2.5 border-t border-white/10 pt-4">
                  {selected.related_project_slugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/projects/${slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0A0A0D] px-3.5 py-1.5 font-mono-label text-[11px] uppercase text-[#00D9FF]"
                    >
                      Project: {slug} <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                  {selected.related_research_topics.map((topic) => (
                    <Link
                      key={topic}
                      href={`/research/${topic}`}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0A0A0D] px-3.5 py-1.5 font-mono-label text-[11px] uppercase text-[#A88BFF]"
                    >
                      Research: {topic} <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
