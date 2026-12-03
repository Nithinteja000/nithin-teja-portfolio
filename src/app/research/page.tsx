import Link from 'next/link';
import { Rss } from 'lucide-react';
import { getPublishedResearch } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ResearchVisualBanner } from '@/components/sections/ResearchVisualBanner';
import { ResearchExplorer } from '@/components/research/ResearchExplorer';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Technology, AI & Science Research | Nithin Teja',
  description:
    'Explore research notes, ideas, experiments and insights on AI, quantum computing, science, neuroscience, technology, startups and emerging innovations.',
  path: '/research',
});

export default async function ResearchPage() {
  const items = await getPublishedResearch();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Research', path: '/research' },
        ])}
      />
      {/* Warm Cream Linen Light Editorial Theme */}
      <div className="bg-gradient-to-b from-[#F4EFE6] via-[#EFE7DA] to-[#EAE1D3] text-[#231E19]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader
              eyebrow="04 / RESEARCH — WHAT FASCINATES ME"
              title="Questions that lead to new possibilities."
              description="I'm curious about artificial intelligence, quantum computing, human intelligence, consciousness, space, scientific discoveries, and emerging technologies—turning explorations into experiments and meaningful contributions."
              accent="orchid"
              tone="light"
            />
            <Link
              href="/feed.xml"
              className="inline-flex items-center gap-2 rounded-full border border-[#231E19]/20 bg-[#231E19] px-4 py-2 font-mono-label text-xs uppercase tracking-wider text-white hover:bg-[#383028] transition-colors"
            >
              <Rss className="h-3.5 w-3.5 text-[#DFC8A8]" /> Research RSS Feed
            </Link>
          </div>

          <ResearchVisualBanner />

          <ResearchExplorer items={items} />
        </div>
      </div>
    </>
  );
}
