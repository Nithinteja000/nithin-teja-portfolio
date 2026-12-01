import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';

export const metadata = createPageMetadata({
  title:
    'My Process | Nithin Teja — Discover, Think, Design, Build, Refine, Launch & Learn',
  description:
    'Discover how Nithin Teja builds from curiosity to creation — discovering, thinking, designing, building, refining, launching and learning.',
  path: '/process',
});

export default function ProcessPage() {
  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Process', path: '/process' },
        ])}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
        <SectionHeader
          eyebrow="12 / PROCESS — HOW I BUILD"
          title="From curiosity to creation."
          description="I believe meaningful things are built through a process of exploration, clarity, experimentation, and iteration."
          accent="cyan"
        />

        <ProcessTimeline />
      </div>
    </>
  );
}
