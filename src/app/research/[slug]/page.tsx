import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Clock } from 'lucide-react';
import {
  getPublishedResearch,
  getPublishedResearchBySlug,
} from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { Metadata } from 'next';

export const revalidate = 300;

export async function generateStaticParams() {
  const items = await getPublishedResearch();
  const slugs = new Set<string>();
  items.forEach((item) => {
    slugs.add(item.slug);
    slugs.add(item.topic_slug);
  });
  return Array.from(slugs).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [article, allItems] = await Promise.all([
    getPublishedResearchBySlug(slug),
    getPublishedResearch(),
  ]);

  if (article) {
    return createPageMetadata({
      title: article.seo_title || `${article.title} | Nithin Teja Research`,
      description: article.seo_description || article.summary,
      path: `/research/${article.slug}`,
      canonicalOverride: article.canonical_override,
      ogImageUrl: article.og_image_url,
      noindex: article.noindex,
      type: 'article',
      publishedTime: article.published_at,
      modifiedTime: article.updated_at,
    });
  }

  const topicMatches = allItems.filter((item) => item.topic_slug === slug);
  if (topicMatches.length > 0) {
    const topicName = topicMatches[0].topic;
    return createPageMetadata({
      title: `${topicName} Research & Notes | Nithin Teja`,
      description: `Explore research notes, first-principles insights, and open questions on ${topicName} by Nithin Teja.`,
      path: `/research/${slug}`,
    });
  }

  return createPageMetadata({
    title: 'Research Not Found | Nithin Teja',
    description: 'Requested research page was not found.',
    path: `/research/${slug}`,
    noindex: true,
  });
}

export default async function ResearchSlugOrTopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allItems] = await Promise.all([
    getPublishedResearchBySlug(slug),
    getPublishedResearch(),
  ]);

  if (article) {
    const related = allItems.filter((i) => i.slug !== article.slug).slice(0, 2);

    return (
      <>
        <JsonLdScript data={buildArticleJsonLd(article)} />
        <JsonLdScript
          data={buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Research', path: '/research' },
            { name: article.title, path: `/research/${article.slug}` },
          ])}
        />
        <article className="mx-auto max-w-4xl px-5 sm:px-8 py-14 sm:py-20 space-y-12">
          <div className="space-y-5">
            <Link
              href="/research"
              className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#EAE7E1] hover:text-[#DFC8A8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Research Hub
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/research/${article.topic_slug}`}
                className="rounded-full border border-[#DFC8A8]/40 bg-[#2B251F] px-3 py-1 font-mono-label text-xs uppercase tracking-[0.16em] text-[#DFC8A8]"
              >
                {article.topic}
              </Link>
              <span className="inline-flex items-center gap-1 font-mono-label text-xs text-[#EAE7E1]">
                <Clock className="h-3.5 w-3.5" />
                {article.reading_time_minutes} min read
              </span>
              <span className="font-mono-label text-xs text-[#F2F0EC]">
                · {article.research_status}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white leading-[1.08]">
              {article.title}
            </h1>

            <p className="text-lg text-[#EAE7E1] leading-relaxed">
              {article.summary}
            </p>
          </div>

          <section className="rounded-2xl border border-[#DFC8A8]/35 bg-[#2B251F]/90 p-6 sm:p-8 space-y-2">
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
              01 / THE QUESTION
            </p>
            <p className="font-display text-2xl sm:text-3xl font-medium text-white">
              {article.research_question}
            </p>
          </section>

          {article.exploration && (
            <section className="rounded-2xl border border-white/14 bg-[#2B251F]/70 p-6 sm:p-8 space-y-3">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#F2F0EC]">
                02 / EXPLORATION
              </p>
              <p className="text-[#EAE7E1] leading-relaxed">
                {article.exploration}
              </p>
            </section>
          )}

          {article.evidence && (
            <section className="rounded-2xl border border-white/14 bg-[#2B251F]/70 p-6 sm:p-8 space-y-3">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                03 / EVIDENCE &amp; OBSERVATIONS
              </p>
              <p className="text-[#EAE7E1] leading-relaxed">
                {article.evidence}
              </p>
            </section>
          )}

          {article.key_insights.length > 0 && (
            <section className="rounded-2xl border border-white/14 bg-[#2B251F]/85 p-6 sm:p-8 space-y-4">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                04 / KEY INSIGHTS
              </p>
              <ul className="space-y-3 text-white/90">
                {article.key_insights.map((insight) => (
                  <li key={insight} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFC8A8]" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {article.personal_thoughts && (
            <section className="rounded-2xl border border-white/14 bg-[#2B251F]/70 p-6 sm:p-8 space-y-3">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#F2F0EC]">
                05 / MY PERSPECTIVE
              </p>
              <p className="text-[#EAE7E1] leading-relaxed">
                {article.personal_thoughts}
              </p>
            </section>
          )}

          {article.open_questions.length > 0 && (
            <section className="rounded-2xl border border-white/14 bg-[#2B251F]/70 p-6 sm:p-8 space-y-3">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                06 / OPEN QUESTIONS &amp; NEXT EXPLORATION
              </p>
              <ul className="space-y-2.5 text-[#EAE7E1]">
                {article.open_questions.map((q) => (
                  <li key={q} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFC8A8]" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {article.sources.length > 0 && (
            <section className="space-y-3 border-t border-white/12 pt-8">
              <h2 className="font-mono-label text-xs uppercase tracking-[0.2em] text-white">
                References
              </h2>
              <ul className="space-y-2 text-sm text-[#EAE7E1]">
                {article.sources.map((src) => (
                  <li key={src.id}>
                    {src.url ? (
                      <Link
                        href={src.url}
                        className="text-[#DFC8A8] hover:underline"
                      >
                        {src.title}
                      </Link>
                    ) : (
                      <span>{src.title}</span>
                    )}
                    {src.author && <span> — {src.author}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section className="space-y-4 border-t border-white/12 pt-8">
              <h2 className="font-display text-3xl font-medium text-white">
                Related Explorations
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/research/${item.slug}`}
                    className="rounded-2xl border border-white/14 bg-[#2B251F]/80 p-5 hover:border-[#DFC8A8]/55"
                  >
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#DFC8A8] mb-1.5">
                      {item.topic}
                    </p>
                    <p className="font-display text-xl font-medium text-white">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </>
    );
  }

  // Otherwise render Topic Hub if matching topic_slug
  const topicItems = allItems.filter((item) => item.topic_slug === slug);
  if (topicItems.length === 0) notFound();

  const topicTitle = topicItems[0].topic;

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Research', path: '/research' },
          { name: topicTitle, path: `/research/${slug}` },
        ])}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        <Link
          href="/research"
          className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#EAE7E1] hover:text-[#DFC8A8]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All Research Topics
        </Link>

        <SectionHeader
          eyebrow="RESEARCH TOPIC HUB"
          title={topicTitle}
          description={`Published notes, experiments, and open questions exploring ${topicTitle}.`}
          accent="cyan"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {topicItems.map((item) => (
            <Link
              key={item.id}
              href={`/research/${item.slug}`}
              className="group rounded-2xl border border-white/14 bg-[#2B251F]/85 p-6 space-y-3 hover:border-[#DFC8A8]/60"
            >
              <div className="flex items-center justify-between font-mono-label text-xs text-[#DFC8A8]">
                <span>{item.research_status}</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-white group-hover:text-[#DFC8A8]">
                {item.title}
              </h2>
              <p className="text-sm text-[#EAE7E1]">{item.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
