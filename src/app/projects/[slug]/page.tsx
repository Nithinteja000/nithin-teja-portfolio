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
            className="inline-flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#9C9CA8] hover:text-[#00D9FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Projects
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-3 py-1 font-mono-label text-xs uppercase tracking-[0.16em] text-[#00D9FF]">
              {project.project_state}
            </span>
            <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#A88BFF]">
              {project.category}
            </span>
            {project.year && (
              <span className="font-mono-label text-xs text-[#9C9CA8]">
                · {project.year}
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#E8E8EB]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#9C9CA8] leading-relaxed">
            {project.short_description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#D9FF57] px-6 py-3 font-mono-label text-xs font-semibold uppercase tracking-[0.16em] text-[#0A0A0D]"
              >
                Live Demo <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#17171F] px-6 py-3 font-mono-label text-xs uppercase tracking-[0.16em] text-[#E8E8EB] hover:border-[#00D9FF]"
              >
                <Code2 className="h-3.5 w-3.5" /> Source on GitHub
              </a>
            )}
            <Link
              href="/collaboration"
              className="inline-flex items-center gap-2 rounded-full border border-[#754CFF]/60 bg-[#754CFF]/15 px-5 py-3 font-mono-label text-xs uppercase tracking-[0.16em] text-[#E8E8EB] hover:bg-[#754CFF]/30"
            >
              Discuss or Collaborate
            </Link>
          </div>
        </div>

        {/* Technologies & Key Features */}
        <div className="grid gap-6 md:grid-cols-2 rounded-2xl border border-white/10 bg-[#17171F]/80 p-6 sm:p-8">
          <div className="space-y-3">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#00D9FF]">
              Technologies &amp; Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#0A0A0D] px-3 py-1 font-mono-label text-xs text-[#E8E8EB]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.features.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#A88BFF]">
                Core Capabilities
              </h2>
              <ul className="space-y-2 text-sm text-[#9C9CA8]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9FF]" />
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
              className="rounded-2xl border border-white/10 bg-[#17171F]/60 p-6 sm:p-8 space-y-2.5"
            >
              <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#00D9FF]">
                {block.label}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#E8E8EB]">
                {block.title}
              </h2>
              <p className="text-[#9C9CA8] leading-relaxed">{block.body}</p>
            </section>
          ))}
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="space-y-6 border-t border-white/10 pt-10">
            <h2 className="font-display text-2xl font-bold text-[#E8E8EB]">
              More Built Projects
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="group rounded-2xl border border-white/10 bg-[#17171F]/70 p-6 transition-colors hover:border-[#00D9FF]/60"
                >
                  <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#00D9FF] mb-2">
                    {item.category}
                  </p>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-[#E8E8EB] group-hover:text-[#00D9FF]">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#9C9CA8] group-hover:text-[#00D9FF]" />
                  </div>
                  <p className="mt-2 text-sm text-[#9C9CA8]">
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
