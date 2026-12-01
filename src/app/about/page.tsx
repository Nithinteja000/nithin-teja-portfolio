import Link from 'next/link';
import { ArrowRight, Compass, Cpu, Layers, Sparkles } from 'lucide-react';
import { getPublishedProfile } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { AboutOrbitalVisual } from '@/components/sections/AboutOrbitalVisual';

export const metadata = createPageMetadata({
  title: 'About Nithin Teja | Product Thinking, Technology & Building',
  description:
    "Discover Nithin Teja's journey, interests and approach to product thinking, technology, AI, research, experimentation and building meaningful digital products.",
  path: '/about',
});

const PILLAR_ICONS = {
  curiosity: Sparkles,
  'product-thinking': Compass,
  building: Cpu,
  exploration: Layers,
} as const;

export default async function AboutPage() {
  const profile = await getPublishedProfile();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ])}
      />
      <div className="relative overflow-hidden bg-gradient-to-b from-[#070D18] via-[#04080F] to-[#04080F]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full bg-[#E0A84B]/12 blur-[140px]"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="02 / ABOUT — WHO I AM"
                title="Curious by nature. A builder by choice."
                description="I enjoy understanding how things work, why they matter, and how they can be made better. From exploring AI and emerging technologies to building products and experimenting with new ideas, I believe the best way to learn is to get curious, get hands-on, and create something."
                accent="amber"
              />
              <p className="text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                I&apos;m not limited to one domain. I&apos;m interested in
                connecting ideas across technology, product, business, science,
                and creativity — because some of the most interesting solutions
                happen where different worlds meet.
              </p>
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                I&apos;m here to keep learning, challenge my thinking, and build
                things that create real value.
              </p>
            </div>

            <div className="lg:col-span-5">
              <AboutOrbitalVisual
                mode="dna"
                label="PIN 01 INSPIRED / 3D THOUGHT HELIX"
              />
            </div>
          </div>

          {/* Four Pillars */}
          <ScrollReveal>
            <section aria-labelledby="pillars-heading" className="space-y-8">
              <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <h2
                  id="pillars-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]"
                >
                  Where Curiosity Meets Execution
                </h2>
                <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#E0A84B]">
                  4 CORE PILLARS
                </span>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {profile.about_pillars.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.key] ?? Sparkles;
                  return (
                    <article
                      key={pillar.key}
                      className="glass-surface group rounded-2xl p-6 sm:p-8 transition-colors hover:border-[#E0A84B]/55"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#E0A84B]">
                          {pillar.label}
                        </span>
                        <Icon className="h-5 w-5 text-[#38BDF8] group-hover:text-[#E0A84B] transition-colors" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#F1F5F9] mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-[#94A3B8] leading-relaxed">
                        {pillar.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>

          {/* Cross-links */}
          <ScrollReveal>
            <section className="glass-surface rounded-2xl p-8 sm:p-10">
              <div className="grid gap-8 md:grid-cols-3">
                <div className="space-y-2">
                  <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F2A944]">
                    01 / THINGS I&apos;VE BUILT
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#F1F5F9]">
                    Ideas Deserve to Become Real
                  </h2>
                  <p className="text-sm text-[#94A3B8]">
                    Explore X Engine, SyncMusic, and PropAI.
                  </p>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 pt-2 font-mono-label text-xs uppercase tracking-wider text-[#F2A944] hover:underline"
                  >
                    Explore Projects <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="space-y-2">
                  <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
                    02 / LEARNING BY DOING
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#F1F5F9]">
                    Journey &amp; Foundation
                  </h2>
                  <p className="text-sm text-[#94A3B8]">
                    MAEGA Services APM internship and MCA / B.Sc. MPCS path.
                  </p>
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-1.5 pt-2 font-mono-label text-xs uppercase tracking-wider text-[#38BDF8] hover:underline"
                  >
                    View Experience <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="space-y-2">
                  <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#4ADE80]">
                    03 / BUILD TOGETHER
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#F1F5F9]">
                    Share an Idea
                  </h2>
                  <p className="text-sm text-[#94A3B8]">
                    Good ideas get better when shared across disciplines.
                  </p>
                  <Link
                    href="/collaboration"
                    className="inline-flex items-center gap-1.5 pt-2 font-mono-label text-xs uppercase tracking-wider text-[#4ADE80] hover:underline"
                  >
                    Let&apos;s Collaborate <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
