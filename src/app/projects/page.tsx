import { getPublishedProjects } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectsGallery } from '@/components/projects/ProjectsGallery';

export const metadata = createPageMetadata({
  title: 'Projects | Nithin Teja — AI, Products & Experiments',
  description:
    'Explore AI platforms, real-time collaborative systems, and product engineering builds by Nithin Teja including X Engine, SyncMusic, and PropAI.',
  path: '/projects',
});

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0C0904] via-[#04080F] to-[#04080F]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-[#F2A944]/12 blur-[140px]"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
          <SectionHeader
            eyebrow="03 / PROJECTS — THINGS I'VE BUILT"
            title="Ideas deserve to become real."
            description="I don't want to stop at imagining what could exist. Each project is an opportunity to experiment, solve problems, learn something new, and push an idea further than it was before."
            accent="amber"
          />

          <ProjectsGallery projects={projects} />

          <p className="text-sm text-[#94A3B8] border-t border-white/10 pt-6">
            Every project has a story — the idea, the problem, the decisions,
            the challenges, and what I learned while building it.
          </p>
        </div>
      </div>
    </>
  );
}
