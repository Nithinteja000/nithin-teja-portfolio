'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/types/database';
import { SITE_CONFIG } from '@/config/site';
import { usePrefersReducedMotion } from '@/hooks/useDeviceTier';

interface EditorialShowcaseSliderProps {
  projects: ProjectItem[];
}

/**
 * Interactive Squarespace-inspired horizontal moving slide deck for featured projects.
 * Supports cursor drag/swipe, prev/next event triggers, dot selection triggers, and hover pause.
 */
export function EditorialShowcaseSlider({
  projects,
}: EditorialShowcaseSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const dragStartXRef = useRef<number | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const total = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    if (reducedMotion || paused || isDragging || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isDragging, paused, reducedMotion, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) return;
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
    setDragOffsetPx(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartXRef.current === null) return;
    setDragOffsetPx(e.clientX - dragStartXRef.current);
  };

  const finishDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e && e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const delta = dragOffsetPx;
    dragStartXRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
    if (delta <= -48) {
      goNext();
    } else if (delta >= 48) {
      goPrev();
    }
  };

  if (!activeProject) return null;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="space-y-6"
    >
      {/* Featured Active Moving Slide Deck with Cursor Drag */}
      <div
        data-cursor="DRAG"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`overflow-hidden rounded-2xl border border-white/18 bg-[#3C362F]/85 select-none touch-pan-y transition-colors hover:border-white/35 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          className={`flex will-change-transform ${
            isDragging
              ? ''
              : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
          }`}
          style={{
            transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
          }}
        >
          {projects.map((project, idx) => (
            <div
              key={`slide-${project.id}`}
              className="w-full shrink-0 p-5 sm:p-10 grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-[#DFC8A8]/45 bg-[#2B251F] px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.2em] text-white">
                    SLIDE 0{idx + 1} / 0{total}
                  </span>
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#EAE7E1]">
                    {project.category} · {project.project_state}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-5xl font-medium tracking-tight text-white">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-[#EAE7E1] leading-relaxed max-w-2xl">
                  {project.full_description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={`${project.id}-${tech}`}
                      className="rounded-md border border-white/18 bg-[#2B251F]/80 px-2.5 py-1 font-mono-label text-[11px] text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-xl border border-white/16 bg-[#2B251F]/90 p-6">
                <div className="space-y-2">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#DFC8A8]">
                    CORE INSIGHT
                  </p>
                  <p className="text-sm text-[#EAE7E1] leading-relaxed">
                    {project.discovery || project.short_description}
                  </p>
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  prefetch
                  data-cursor={SITE_CONFIG.microcopy.projectsHover}
                  className="inline-flex items-center justify-between border-t border-white/14 pt-4 font-mono-label text-xs uppercase tracking-[0.16em] text-white hover:text-[#DFC8A8] transition-colors"
                >
                  <span>Discover the Story</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Slider Controls & Clickable Slide Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {projects.map((project, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={`dot-${project.id}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide ${idx + 1}: ${project.title}`}
                aria-pressed={isCurrent}
                className={`min-h-[44px] rounded-full px-4 py-2 font-mono-label text-[11px] uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] cursor-pointer touch-manipulation ${
                  isCurrent
                    ? 'border border-white bg-[#2B251F] text-white'
                    : 'border border-white/22 bg-transparent text-[#EAE7E1] hover:border-white/60 hover:text-white'
                }`}
              >
                0{idx + 1} · {project.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/28 bg-[#2B251F]/80 text-white hover:border-white active:scale-[0.95] transition-transform cursor-pointer touch-manipulation"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project slide"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/28 bg-[#2B251F]/80 text-white hover:border-white active:scale-[0.95] transition-transform cursor-pointer touch-manipulation"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Quick Direct Project Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <Link
            key={project.id}
            href={`/projects/${project.slug}`}
            prefetch
            onMouseEnter={() => setActiveIndex(idx)}
            data-cursor={SITE_CONFIG.microcopy.projectsHover}
            className={`group glass-surface flex flex-col justify-between rounded-2xl p-6 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
              idx === activeIndex
                ? 'border-white/60 shadow-[0_14px_30px_rgba(14,11,8,0.45)]'
                : 'hover:border-white/40'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#DFC8A8]/40 bg-[#2B251F]/80 px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#DFC8A8]">
                  {project.project_state}
                </span>
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#EAE7E1]">
                  {project.category}
                </span>
              </div>
              <h3 className="font-display text-2xl font-medium text-white group-hover:text-white transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-[#EAE7E1] leading-relaxed">
                {project.short_description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/14 pt-4">
              <span className="font-mono-label text-xs uppercase tracking-wider text-white">
                Discover the Story
              </span>
              <ArrowUpRight className="h-4 w-4 text-white" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
