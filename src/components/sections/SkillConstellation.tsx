'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { SkillCategory, SkillItem } from '@/types/database';
import { useDeviceTier } from '@/hooks/useDeviceTier';

const CATEGORIES: Array<{ id: 'All' | SkillCategory; label: string }> = [
  { id: 'All', label: 'All' },
  { id: 'Product', label: 'Product & Strategy' },
  { id: 'Technology', label: 'Development' },
  { id: 'Research', label: 'AI & Data' },
  { id: 'Design', label: 'Design & Experience' },
  { id: 'Execution', label: 'Tools & Execution' },
];

const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Product: '#E0A84B',
  Research: '#D96BFF',
  Design: '#FB7185',
  Technology: '#38BDF8',
  Execution: '#4ADE80',
};

export function SkillConstellation({ skills }: { skills: SkillItem[] }) {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(skills[0]);
  const { reducedMotion } = useDeviceTier();

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  const nodes = useMemo(() => {
    return visibleSkills.map((skill, idx) => {
      const total = Math.max(1, visibleSkills.length);
      const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
      const radius = idx % 2 === 0 ? 155 : 112;
      return {
        skill,
        x: 250 + Math.cos(angle) * radius,
        y: 220 + Math.sin(angle) * radius,
      };
    });
  }, [visibleSkills]);

  return (
    <div className="space-y-10">
      <div
        role="tablist"
        aria-label="Filter skills by capability module"
        className="flex flex-wrap gap-2.5"
      >
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(cat.id);
                const firstInCat =
                  cat.id === 'All'
                    ? skills[0]
                    : skills.find((s) => s.category === cat.id);
                if (firstInCat) setSelectedSkill(firstInCat);
              }}
              className={`rounded-full px-4 py-2 font-mono-label text-xs uppercase tracking-[0.16em] backdrop-blur-xl transition-all ${
                active
                  ? 'border border-[#38BDF8] bg-[#081526]/85 text-white shadow-[0_0_20px_rgba(56,189,248,0.32)]'
                  : 'border border-white/15 bg-white/[0.05] text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-[#F1F5F9]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 glass-surface rounded-2xl p-4 sm:p-6">
          <div className="relative mx-auto max-w-[520px]">
            <svg
              viewBox="0 0 500 440"
              className="w-full h-auto"
              role="group"
              aria-label="Interactive skill constellation showing connected capabilities around a central thinking core"
            >
              <circle
                cx="250"
                cy="220"
                r="112"
                fill="none"
                stroke="rgba(241,245,249,0.1)"
                strokeDasharray="4 6"
              />
              <circle
                cx="250"
                cy="220"
                r="155"
                fill="none"
                stroke="rgba(56,189,248,0.22)"
              />

              {nodes.map(({ skill, x, y }) => {
                const isSelected = selectedSkill?.id === skill.id;
                const color = CATEGORY_COLORS[skill.category];
                return (
                  <line
                    key={`line-${skill.id}`}
                    x1="250"
                    y1="220"
                    x2={x}
                    y2={y}
                    stroke={isSelected ? color : 'rgba(241,245,249,0.15)'}
                    strokeWidth={isSelected ? 2 : 1}
                  />
                );
              })}

              <circle
                cx="250"
                cy="220"
                r="34"
                fill="#04080F"
                stroke="#38BDF8"
                strokeWidth="2"
              />
              <text
                x="250"
                y="216"
                textAnchor="middle"
                fill="#F1F5F9"
                fontSize="10"
                fontWeight="700"
                letterSpacing="1.8"
              >
                THINKING
              </text>
              <text
                x="250"
                y="231"
                textAnchor="middle"
                fill="#38BDF8"
                fontSize="9"
                letterSpacing="1.4"
              >
                CORE
              </text>

              {nodes.map(({ skill, x, y }) => {
                const isSelected = selectedSkill?.id === skill.id;
                const color = CATEGORY_COLORS[skill.category];
                return (
                  <g
                    key={skill.id}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect ${skill.name}`}
                    onClick={() => setSelectedSkill(skill)}
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSkill(skill);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 15 : 10}
                      fill={isSelected ? color : '#04080F'}
                      stroke={color}
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y > 220 ? y + 26 : y - 18}
                      textAnchor="middle"
                      fill={isSelected ? '#F1F5F9' : '#94A3B8'}
                      fontSize="10"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {skill.name.length > 20
                        ? `${skill.name.slice(0, 18)}…`
                        : skill.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5">
          {selectedSkill && (
            <motion.div
              key={selectedSkill.id}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-surface rounded-2xl border-[#38BDF8]/40 p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#F1F5F9]">
                  {selectedSkill.category}
                </span>
                <span className="font-mono-label text-[11px] text-[#38BDF8]">
                  NODE ACTIVE
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                {selectedSkill.name}
              </h2>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {selectedSkill.description}
              </p>

              <div className="rounded-xl border border-white/10 bg-[#04080F]/75 p-4 space-y-1.5">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#E0A84B]">
                  HOW I APPLY IT
                </p>
                <p className="text-sm text-[#F1F5F9]">
                  {selectedSkill.experience_note}
                </p>
              </div>

              {selectedSkill.project_examples.length > 0 && (
                <div className="space-y-2">
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                    Applied In
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkill.project_examples.map((ex) => (
                      <span
                        key={ex}
                        className="rounded-md border border-white/10 bg-[#04080F]/80 px-2.5 py-1 font-mono-label text-xs text-[#38BDF8]"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 pt-4">
        {visibleSkills.map((skill) => (
          <button
            key={`card-${skill.id}`}
            type="button"
            onClick={() => setSelectedSkill(skill)}
            className={`rounded-xl border p-4 text-left transition-colors ${
              selectedSkill?.id === skill.id
                ? 'border-[#38BDF8] bg-[#081526]/80'
                : 'border-white/10 bg-white/[0.03] hover:border-white/25'
            }`}
          >
            <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#38BDF8]">
              {skill.category}
            </p>
            <p className="mt-1 font-display text-base font-bold text-[#F1F5F9]">
              {skill.name}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8] line-clamp-2">
              {skill.experience_note}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
