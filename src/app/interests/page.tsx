import { ArrowRight } from 'lucide-react';
import { getPublishedInterests } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MultiversePortals } from '@/components/sections/MultiversePortals';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title:
    'Interests & Multiverse | Nithin Teja — AI, Quantum, Space & Beyond',
  description:
    'Explore the ideas and fields Nithin Teja is curious about — AI, quantum computing, space, entrepreneurship, human brain & consciousness, and emerging technologies.',
  path: '/interests',
});

export default async function InterestsPage() {
  const interests = await getPublishedInterests();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Interests', path: '/interests' },
        ])}
      />
      <div className="min-h-screen bg-gradient-to-b from-[#463F37] via-[#2B251F] to-[#1E1A16]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
          <SectionHeader
            eyebrow="08 / INTERESTS — MY CURIOSITY UNIVERSE"
            title="I have never been curious about just one thing."
            description="My curiosity moves across different worlds — from Artificial Intelligence and Quantum Computing to Space, Human Consciousness, Entrepreneurship, and what comes next."
            accent="orchid"
          />

          <MultiversePortals interests={interests} />

          <div className="glass-surface rounded-2xl p-7 sm:p-9 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                ALWAYS EXPLORING
              </p>
              <p className="font-display text-2xl sm:text-3xl font-medium text-white">
                I may not have all the answers. That&apos;s exactly why I keep
                exploring.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton
                href="/research"
                variant="glass-cyan"
                cursorLabel="EXPLORE THE UNKNOWN"
                showDot
              >
                Explore Research <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/collaboration"
                variant="glass-emerald"
                cursorLabel="LET'S BUILD TOGETHER"
              >
                Let&apos;s Collaborate
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
