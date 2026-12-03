import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  getPublishedCaseStudies,
  getPublishedCaseStudyBySlug,
} from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import type { Metadata } from 'next';

export const revalidate = 300;

export async function generateStaticParams() {
  const list = await getPublishedCaseStudies();
  return list.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);
  if (!study) {
    return createPageMetadata({
      title: 'Case Study Not Found | Nithin Teja',
      description: 'Requested case study could not be found.',
      path: `/case-studies/${slug}`,
      noindex: true,
    });
  }

  return createPageMetadata({
    title: study.seo_title || `${study.title} | Case Study – Nithin Teja`,
    description: study.seo_description || study.overview,
    path: `/case-studies/${study.slug}`,
    canonicalOverride: study.canonical_override,
    ogImageUrl: study.og_image_url,
    noindex: study.noindex,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);
  if (!study) notFound();

  const stages = [
    { num: '01', label: 'Problem', text: study.problem },
    { num: '02', label: 'Research', text: study.research },
    { num: '03', label: 'Discovery', text: study.discovery },
    { num: '04', label: 'User Insights', text: study.user_insights },
    { num: '05', label: 'Opportunity', text: study.opportunity },
    { num: '06', label: 'Strategy', text: study.strategy },
    { num: '07', label: 'Design', text: study.design },
    { num: '08', label: 'Engineering', text: study.engineering },
    { num: '09', label: 'Testing', text: study.testing },
    { num: '10', label: 'Iteration', text: study.iterations },
    { num: '11', label: 'Deployment', text: study.deployment },
    { num: '12', label: 'Outcomes & Learnings', text: study.outcomes_and_learnings },
  ].filter((s) => Boolean(s.text));

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Case Studies', path: '/case-studies' },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ])}
      />
      <article className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 space-y-12">
        <div className="space-y-5">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#EAE7E1] hover:text-[#DFC8A8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Case Studies
          </Link>

          <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
            TACTICAL PRODUCT JOURNEY
          </p>

          <h1 className="font-display text-4xl sm:text-5xl font-medium text-white leading-[1.08]">
            {study.title}
          </h1>

          <p className="text-lg text-[#EAE7E1] leading-relaxed">
            {study.overview}
          </p>

          {study.project_slug && (
            <Link
              href={`/projects/${study.project_slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#DFC8A8]/45 bg-[#2B251F] px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-[#DFC8A8]"
            >
              View Linked Project Artifact <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* 12-Stage Product Journey */}
        <div className="grid gap-5 md:grid-cols-2">
          {stages.map((stage) => (
            <section
              key={stage.num}
              className="rounded-2xl border border-white/14 bg-[#2B251F]/85 p-6 space-y-2.5"
            >
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                {stage.num} / {stage.label}
              </p>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {stage.text}
              </p>
            </section>
          ))}
        </div>

        {/* Decisions & Tradeoffs */}
        {study.decisions.length > 0 && (
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-medium text-white">
              Key Decisions &amp; Tradeoffs
            </h2>
            <div className="grid gap-5 md:grid-cols-2">
              {study.decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-2xl border border-[#DFC8A8]/30 bg-[#2B251F]/85 p-6 space-y-3"
                >
                  <h3 className="font-display text-xl font-medium text-white">
                    {decision.title}
                  </h3>
                  <p className="text-xs text-[#EAE7E1]">
                    <strong className="text-[#DFC8A8]">Tradeoff:</strong>{' '}
                    {decision.tradeoff}
                  </p>
                  <p className="text-xs text-white/90">
                    <strong className="text-[#C9AD88]">Result:</strong>{' '}
                    {decision.outcome}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
