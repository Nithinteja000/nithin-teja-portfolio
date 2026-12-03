import { getPublishedProjects } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectsGallery } from '@/components/projects/ProjectsGallery';

export const revalidate = 300;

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
      <div className="relative overflow-hidden bg-gradient-to-b from-[#4E473F] via-[#2B251F] to-[#1E1A16]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
          <SectionHeader
            eyebrow="03 / PROJECTS — THINGS I'VE BUILT"
            title="Ideas deserve to become real."
            description="I don't want to stop at imagining what could exist. Each project is an opportunity to experiment, solve problems, learn something new, and push an idea further than it was before."
            accent="amber"
          />

          <ProjectsGallery projects={projects} />

          <p className="text-sm text-[#EAE7E1] border-t border-white/12 pt-6">
            Every project has a story — the idea, the problem, the decisions,
            the challenges, and what I learned while building it.
          </p>
        </div>
      </div>
    </>
  );
}
