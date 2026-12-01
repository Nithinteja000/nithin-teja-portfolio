import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedCaseStudies } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const metadata = createPageMetadata({
  title: 'Product Case Studies | Research, Design & Building – Nithin Teja',
  description:
    'Explore product case studies documenting problems, research, strategy, design, engineering, testing, iteration and lessons learned from real projects.',
  path: '/case-studies',
});

export default async function CaseStudiesPage() {
  const studies = await getPublishedCaseStudies();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
        ])}
      />
      {/* Pin 6 Editorial Light Studio Contrast + Crimson Accent */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#E5E7EB] via-[#D9DCE1] to-[#CBD2DC] text-[#0A0A0A]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-12 h-96 w-96 rounded-full border border-black/15"
        />
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
          <SectionHeader
            eyebrow="05 / CASE STUDIES — HOW I THINK"
            title="Beyond the final result."
            description="A finished product tells you what was built. The process tells you why. Here, I share the thinking, experiments, trade-offs, challenges, and lessons behind the work."
            accent="crimson"
            tone="light"
          />

          <div className="grid gap-7 md:grid-cols-2">
            {studies.map((cs, idx) => (
              <Link
                key={cs.id}
                href={`/case-studies/${cs.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-black/15 bg-white/85 p-7 shadow-sm backdrop-blur-md transition-colors hover:border-[#B91C1C]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-black/10 pb-3">
                    <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#B91C1C]">
                      CASE STUDY 0{idx + 1}
                    </span>
                    {cs.project_slug && (
                      <span className="rounded-full border border-[#B91C1C]/30 bg-[#B91C1C]/10 px-3 py-0.5 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                        Linked: {cs.project_slug}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] group-hover:text-[#B91C1C] transition-colors">
                    {cs.title}
                  </h2>
                  <p className="text-sm text-[#374151] leading-relaxed">
                    {cs.overview}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4 font-mono-label text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                  <span>Inspect 12-Stage Breakdown</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
