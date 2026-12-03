import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getPublishedCaseStudies } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const revalidate = 300;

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
      {/* Warm Oatmeal & Linen Editorial */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#EAE1D3] via-[#F4EFE6] to-[#EAE1D3] text-[#231E19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-12 h-96 w-96 rounded-full border border-[#231E19]/12"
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
                className="group flex flex-col justify-between rounded-2xl border border-[#231E19]/15 bg-[#FFFDF9] p-7 shadow-sm transition-colors hover:border-[#6E473B]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#231E19]/10 pb-3">
                    <span className="font-mono-label text-xs font-medium uppercase tracking-[0.2em] text-[#6E473B]">
                      CASE STUDY 0{idx + 1}
                    </span>
                    {cs.project_slug && (
                      <span className="rounded-full border border-[#6E473B]/30 bg-[#EAE1D3] px-3 py-0.5 font-mono-label text-[10px] font-medium uppercase tracking-wider text-[#6E473B]">
                        Linked: {cs.project_slug}
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-3xl font-medium text-[#231E19] group-hover:text-[#6E473B] transition-colors">
                    {cs.title}
                  </h2>
                  <p className="text-sm text-[#4D443B] leading-relaxed">
                    {cs.overview}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#231E19]/10 pt-4 font-mono-label text-xs font-medium uppercase tracking-wider text-[#6E473B]">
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
