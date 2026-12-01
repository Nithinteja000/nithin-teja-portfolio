'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, Search } from 'lucide-react';
import type { ResearchItem } from '@/types/database';
import { SITE_CONFIG } from '@/config/site';
import { trackEvent } from '@/lib/analytics/track';

const TOPIC_NODES = [
  { id: 'AI', slug: 'artificial-intelligence', x: 140, y: 90 },
  { id: 'Quantum Computing', slug: 'quantum-computing', x: 340, y: 65 },
  { id: 'Neuroscience', slug: 'neuroscience', x: 245, y: 175 },
  { id: 'Product Research', slug: 'product-research', x: 95, y: 205 },
  { id: 'Engineering', slug: 'engineering', x: 390, y: 195 },
] as const;

const TOPIC_EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 2],
  [3, 4],
];

export function ResearchExplorer({ items }: { items: ResearchItem[] }) {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [query, setQuery] = useState('');

  const topics = useMemo(() => {
    const set = new Set(items.map((i) => i.topic));
    return ['All', ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const topicMatch =
        selectedTopic === 'All' ||
        item.topic.toLowerCase() === selectedTopic.toLowerCase();
      const queryMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.research_question.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q);
      return topicMatch && queryMatch;
    });
  }, [items, selectedTopic, query]);

  return (
    <div className="space-y-12">
      {/* Pin 2 Light Studio Editorial Graph + Search */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center rounded-2xl border border-black/15 bg-white/75 p-6 sm:p-8 shadow-sm backdrop-blur-md">
        <div className="lg:col-span-6 space-y-4">
          <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#7E22CE]">
            CONNECTED TOPIC GRAPH
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0A0A0A]">
            Where Curiosity Connects Concepts
          </h2>
          <p className="text-sm text-[#374151] leading-relaxed">
            Click any topic node to filter explorations across AI, Quantum
            Computing, Neuroscience, Product Research, and Engineering.
          </p>

          <div className="relative pt-2">
            <Search className="pointer-events-none absolute left-3.5 top-5.5 h-4 w-4 text-[#374151]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search research notes, questions, or topics..."
              aria-label="Search research notes"
              className="w-full rounded-xl border border-black/20 bg-white px-4 py-3 pl-10 text-sm text-[#0A0A0A] placeholder:text-[#4B5563] focus:border-[#7E22CE] focus:outline-none"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
            <svg
              viewBox="0 0 480 260"
              className="w-full h-auto rounded-xl border border-black/15 bg-[#0A0A0A]"
              role="group"
              aria-label="Interactive research topic connection graph"
            >
            {TOPIC_EDGES.map(([a, b], idx) => {
              const nA = TOPIC_NODES[a];
              const nB = TOPIC_NODES[b];
              return (
                <line
                  key={idx}
                  x1={nA.x}
                  y1={nA.y}
                  x2={nB.x}
                  y2={nB.y}
                  stroke="rgba(229,180,245,0.28)"
                  strokeWidth="1.5"
                />
              );
            })}
            {TOPIC_NODES.map((node) => {
              const active = selectedTopic === node.id;
              return (
                <g
                  key={node.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`Filter by ${node.id}`}
                  onClick={() =>
                    setSelectedTopic(active ? 'All' : node.id)
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedTopic(active ? 'All' : node.id);
                    }
                  }}
                  className="cursor-pointer"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={active ? 16 : 12}
                    fill={active ? '#D96BFF' : '#17171F'}
                    stroke={active ? '#FFFFFF' : '#E5B4F5'}
                    strokeWidth="2"
                  />
                  <text
                    x={node.x}
                    y={node.y + 30}
                    textAnchor="middle"
                    fill={active ? '#E5B4F5' : '#F1F5F9'}
                    fontSize="10"
                    fontWeight="600"
                  >
                    {node.id}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Frosted Dark-Glass Topic Pills on Light Studio */}
      <div className="flex flex-wrap gap-2.5">
        {topics.map((topic) => {
          const active = selectedTopic === topic;
          return (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`rounded-full px-4 py-2 font-mono-label text-xs font-semibold uppercase tracking-[0.16em] backdrop-blur-xl transition-all ${
                active
                  ? 'border border-[#7E22CE] bg-[#0A0A0A] text-white shadow-[0_8px_24px_rgba(126,34,206,0.28)]'
                  : 'border border-black/15 bg-white/70 text-[#1F2937] hover:border-black/40 hover:bg-white'
              }`}
            >
              {topic}
            </button>
          );
        })}
      </div>

      {/* Articles List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-black/15 bg-white/75 p-10 text-center space-y-3">
          <p className="font-display text-xl font-bold text-[#0A0A0A]">
            No published research notes matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopic('All');
              setQuery('');
            }}
            className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[#7E22CE] underline"
          >
            Show All Research Notes
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-black/15 bg-white/80 p-6 sm:p-8 shadow-sm backdrop-blur-md hover:border-[#7E22CE]/60 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/research/${item.topic_slug}`}
                    className="rounded-full border border-[#7E22CE]/35 bg-[#7E22CE]/10 px-3 py-0.5 font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7E22CE] hover:bg-[#7E22CE]/20"
                  >
                    {item.topic}
                  </Link>
                  <span className="inline-flex items-center gap-1 font-mono-label text-[11px] text-[#374151]">
                    <Clock className="h-3 w-3 text-[#7E22CE]" />
                    {item.reading_time_minutes} min read
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-[#0A0A0A] group-hover:text-[#7E22CE] transition-colors">
                  <Link
                    href={`/research/${item.slug}`}
                    data-cursor={SITE_CONFIG.microcopy.researchHover}
                    onClick={() =>
                      trackEvent('research_opened', { slug: item.slug })
                    }
                  >
                    {item.title}
                  </Link>
                </h2>

                <p className="text-sm text-[#374151] leading-relaxed">
                  {item.summary}
                </p>

                <div className="rounded-xl border border-black/10 bg-[#D9DCE1]/60 p-3.5">
                  <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7E22CE] mb-1">
                    CORE QUESTION
                  </p>
                  <p className="text-xs text-[#0A0A0A] leading-relaxed">
                    {item.research_question}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#374151]">
                  {item.research_status}
                </span>
                <Link
                  href={`/research/${item.slug}`}
                  data-cursor={SITE_CONFIG.microcopy.researchHover}
                  onClick={() =>
                    trackEvent('research_opened', { slug: item.slug })
                  }
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#7E22CE] hover:underline"
                >
                  Read Exploration <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
