import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import {
  getPublishedProjectBySlug,
  getPublishedProjects,
} from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import {
  buildBreadcrumbJsonLd,
  buildSoftwareApplicationJsonLd,
} from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import type { Metadata } from 'next';

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) {
    return createPageMetadata({
      title: 'Project Not Found | Nithin Teja',
      description: 'Requested project could not be found.',
      path: `/projects/${slug}`,
      noindex: true,
    });
  }

  return createPageMetadata({
    title: project.seo_title || `${project.title} | Nithin Teja`,
    description: project.seo_description || project.short_description,
    path: `/projects/${project.slug}`,
    canonicalOverride: project.canonical_override,
    ogImageUrl: project.og_image_url,
    noindex: project.noindex,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) notFound();

  const related = allProjects.filter((p) => p.slug !== project.slug).slice(0, 2);

  const storyBlocks = [
    { label: '01 / OVERVIEW', title: 'Overview', body: project.full_description },
    { label: '02 / THE PROBLEM', title: 'Problem Statement', body: project.problem },
    { label: '03 / MOTIVATION', title: 'Why I Built It', body: project.why_built },
    { label: '04 / RESEARCH', title: 'Research', body: project.research_summary },
    { label: '05 / DISCOVERY', title: 'Discovery', body: project.discovery },
    { label: '06 / CONCEPT', title: 'Product Idea', body: project.product_idea },
    { label: '07 / ARCHITECTURE', title: 'System Architecture', body: project.architecture },
    { label: '08 / DESIGN', title: 'Design Approach', body: project.design_summary },
    { label: '09 / ENGINEERING', title: 'Technical Implementation', body: project.technical_implementation },
    { label: '10 / OBSTACLES', title: 'Challenges', body: project.challenges },
    { label: '11 / EVOLUTION', title: 'Iterations', body: project.iterations },
    { label: '12 / OUTCOMES', title: 'Current State & Results', body: project.results },
    { label: '13 / REFLECTION', title: 'Key Learnings', body: project.learnings },
  ].filter((b) => Boolean(b.body));

  return (
    <>
      <JsonLdScript data={buildSoftwareApplicationJsonLd(project)} />
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />
      <article className="mx-auto max-w-5xl px-5 sm:px-8 py-14 sm:py-20 space-y-14">
        <div className="space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#EAE7E1] hover:text-[#DFC8A8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#DFC8A8]/40 bg-[#2B251F] px-3 py-1 font-mono-label text-xs uppercase tracking-[0.16em] text-[#DFC8A8]">
              {project.project_state}
            </span>
            <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F2F0EC]">
              {project.category}
            </span>
            {project.year && (
              <span className="font-mono-label text-xs text-[#EAE7E1]">
                · {project.year}
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-tight text-white">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#EAE7E1] leading-relaxed">
            {project.short_description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#DFC8A8] px-6 py-3 font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#1E1A16]"
              >
                Live Demo <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-[#2B251F] px-6 py-3 font-mono-label text-xs uppercase tracking-[0.16em] text-white hover:border-[#DFC8A8]"
              >
                <Code2 className="h-3.5 w-3.5" /> Source on GitHub
              </a>
            )}
            <Link
              href="/collaboration"
              className="inline-flex items-center gap-2 rounded-full border border-[#DFC8A8]/45 bg-[#2B251F]/80 px-5 py-3 font-mono-label text-xs uppercase tracking-[0.16em] text-white hover:bg-[#3C362F]"
            >
              Discuss or Collaborate
            </Link>
          </div>
        </div>

        {/* Technologies & Key Features */}
        <div className="grid gap-6 md:grid-cols-2 rounded-2xl border border-white/14 bg-[#2B251F]/85 p-6 sm:p-8">
          <div className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
              Technologies &amp; Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/14 bg-[#1E1A16] px-3 py-1 font-mono-label text-xs text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.features.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#F2F0EC]">
                Core Capabilities
              </h2>
              <ul className="space-y-2 text-sm text-[#EAE7E1]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFC8A8]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Structured Story Sections */}
        <div className="space-y-6">
          {storyBlocks.map((block) => (
            <section
              key={block.label}
              className="rounded-2xl border border-white/14 bg-[#2B251F]/70 p-6 sm:p-8 space-y-2.5"
            >
              <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#DFC8A8]">
                {block.label}
              </p>
              <h2 className="font-display text-3xl font-medium text-white">
                {block.title}
              </h2>
              <p className="text-[#EAE7E1] leading-relaxed">{block.body}</p>
            </section>
          ))}
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="space-y-6 border-t border-white/12 pt-10">
            <h2 className="font-display text-3xl font-medium text-white">
              More Built Projects
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl border border-white/14 bg-[#2B251F]/80 p-6 transition-colors hover:border-[#DFC8A8]/60"
                >
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#DFC8A8] mb-2">
                    {item.category}
                  </p>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-medium text-white group-hover:text-[#DFC8A8]">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#EAE7E1] group-hover:text-[#DFC8A8]" />
                  </div>
                  <p className="mt-2 text-sm text-[#EAE7E1]">
                    {item.short_description}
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
