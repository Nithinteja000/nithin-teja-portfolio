'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import type { ProjectItem } from '@/types/database';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics/track';
import { useDeviceTier } from '@/hooks/useDeviceTier';

const FILTERS = [
  'All',
  'AI',
  'Development',
  'Product',
  'Research',
  'Experiments',
] as const;

type FilterOption = (typeof FILTERS)[number];

export function ProjectsGallery({ projects }: { projects: ProjectItem[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const { reducedMotion } = useDeviceTier();

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.filter_group === activeFilter);

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    trackEvent('project_filter_changed', { filter });
  };

  return (
    <div className="space-y-10">
      {/* Glass Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2.5"
      >
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleFilterChange(filter)}
              className={`rounded-full px-4 py-2 font-mono-label text-xs uppercase tracking-[0.16em] backdrop-blur-xl transition-all ${
                active
                  ? 'border border-[#F2A944] bg-[#1F1507]/85 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_20px_rgba(242,169,68,0.32)]'
                  : 'border border-white/15 bg-white/[0.05] text-[#94A3B8] hover:border-[#F2A944]/50 hover:text-[#F1F5F9]'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-2xl p-10 text-center space-y-3">
          <p className="font-display text-xl font-semibold text-[#F1F5F9]">
            No projects published under &ldquo;{activeFilter}&rdquo; yet.
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('All')}
            className="font-mono-label text-xs uppercase tracking-wider text-[#F2A944] underline underline-offset-4"
          >
            Reset filter to All
          </button>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
                delay: reducedMotion ? 0 : index * 0.03,
              }}
              className="group glass-surface relative flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#F2A944]/65"
            >
              <div>
                {/* Pin 5 Warm Amber Showcase Preview Band */}
                <div className="relative mb-5 h-44 overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#2B1B07] via-[#17120B] to-[#0A0805] p-5 flex flex-col justify-between">
                  <svg
                    aria-hidden="true"
                    role="presentation"
                    viewBox="0 0 220 80"
                    className="pointer-events-none absolute -right-2 -bottom-2 w-44 select-none"
                  >
                    <text
                      x="210"
                      y="64"
                      textAnchor="end"
                      fill="rgba(242, 169, 68, 0.14)"
                      fontSize="54"
                      fontWeight="700"
                    >
                      {project.title.split(' ')[0]}
                    </text>
                  </svg>
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full border border-[#F2A944]/45 bg-[#F2A944]/15 px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#F2A944]">
                      {project.project_state}
                    </span>
                    {project.year && (
                      <span className="font-mono-label text-[11px] text-[#94A3B8]">
                        {project.year}
                      </span>
                    )}
                  </div>
                  <div className="relative z-10">
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                      {project.category}
                    </p>
                    <p className="font-display text-2xl font-bold text-[#F1F5F9] group-hover:text-[#F2A944] transition-colors">
                      {project.title}
                    </p>
                  </div>
                </div>

                <h2 className="font-display text-xl font-bold text-[#F1F5F9] mb-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={() =>
                      trackEvent('project_opened', { slug: project.slug })
                    }
                    className="hover:text-[#F2A944] transition-colors"
                    data-cursor={SITE_CONFIG.microcopy.projectsHover}
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
                  {project.short_description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#04080F]/80 px-2 py-0.5 font-mono-label text-[10px] text-[#F1F5F9]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={() =>
                    trackEvent('project_opened', { slug: project.slug })
                  }
                  data-cursor={SITE_CONFIG.microcopy.projectsHover}
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#F2A944] hover:underline"
                >
                  View Project <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-3">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      onClick={() =>
                        trackEvent('github_clicked', { slug: project.slug })
                      }
                      className="text-[#94A3B8] hover:text-[#F1F5F9]"
                    >
                      <Code2 className="h-4 w-4" />
                    </a>
                  )}
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      onClick={() =>
                        trackEvent('live_demo_clicked', { slug: project.slug })
                      }
                      className="text-[#94A3B8] hover:text-[#4ADE80]"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
