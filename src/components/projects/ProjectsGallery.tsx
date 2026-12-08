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
              className={`min-h-[44px] rounded-full px-4 py-2 font-mono-label text-xs uppercase tracking-[0.16em] transition-[background-color,border-color,color,transform] duration-100 active:scale-[0.97] cursor-pointer touch-manipulation ${
                active
                  ? 'border border-[#DFC8A8] bg-[#2B251F] text-white'
                  : 'border border-white/16 bg-[#2B251F]/40 text-[#EAE7E1] hover:border-[#DFC8A8]/55 hover:text-white'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-2xl p-10 text-center space-y-3">
          <p className="font-display text-xl font-medium text-white">
            No projects published under &ldquo;{activeFilter}&rdquo; yet.
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('All')}
            className="font-mono-label text-xs uppercase tracking-wider text-[#DFC8A8] underline underline-offset-4 cursor-pointer"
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
                duration: reducedMotion ? 0 : 0.22,
                delay: reducedMotion ? 0 : index * 0.03,
              }}
              className="group glass-surface relative flex flex-col justify-between rounded-2xl p-6 transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-[#DFC8A8]/65"
            >
              <div>
                {/* Warm Bronze & Stone Showcase Preview Band */}
                <div className="relative mb-5 h-44 overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#4E473F] via-[#342E27] to-[#1E1A16] p-5 flex flex-col justify-between">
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
                      fill="rgba(245, 239, 230, 0.09)"
                      fontSize="54"
                      fontWeight="600"
                    >
                      {project.title.split(' ')[0]}
                    </text>
                  </svg>
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full border border-[#DFC8A8]/45 bg-[#2B251F]/80 px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#EFECE6]">
                      {project.project_state}
                    </span>
                    {project.year && (
                      <span className="font-mono-label text-[11px] text-[#EAE7E1]">
                        {project.year}
                      </span>
                    )}
                  </div>
                  <div className="relative z-10">
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#EAE7E1]">
                      {project.category}
                    </p>
                    <p className="font-display text-2xl font-medium text-white group-hover:text-[#DFC8A8] transition-colors">
                      {project.title}
                    </p>
                  </div>
                </div>

                <h2 className="font-display text-2xl font-medium text-white mb-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    onClick={() =>
                      trackEvent('project_opened', { slug: project.slug })
                    }
                    className="hover:text-[#DFC8A8] transition-colors"
                    data-cursor={SITE_CONFIG.microcopy.projectsHover}
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#EAE7E1] leading-relaxed mb-4">
                  {project.short_description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/12 bg-[#1E1A16]/85 px-2 py-0.5 font-mono-label text-[10px] text-[#E8DFD1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/12 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  onClick={() =>
                    trackEvent('project_opened', { slug: project.slug })
                  }
                  data-cursor={SITE_CONFIG.microcopy.projectsHover}
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-[0.14em] text-[#DFC8A8] hover:underline"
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
                      className="text-[#EAE7E1] hover:text-white"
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
                      className="text-[#EAE7E1] hover:text-[#DFC8A8]"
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
