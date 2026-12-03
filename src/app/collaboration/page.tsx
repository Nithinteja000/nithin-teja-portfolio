import { SITE_CONFIG } from '@/config/site';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CollaborationVisual } from '@/components/sections/CollaborationVisual';
import { CollaborationForm } from '@/components/forms/CollaborationForm';

export const metadata = createPageMetadata({
  title: 'Collaborate with Nithin Teja | Builders, Creators & Innovators',
  description:
    'Connect with Nithin Teja to explore startups, AI projects, research, technology experiments, product ideas and collaborations with people from different backgrounds.',
  path: '/collaboration',
});

const WHO_CAN_JOIN = [
  'Founders with early-stage ideas',
  'Developers who love experimenting',
  'Researchers exploring new possibilities',
  'Designers who see things differently',
  'Builders & problem-solvers across domains',
  'Students & curious non-IT minds',
];

const OPPORTUNITIES = [
  'Collaborating on projects',
  'Exploring startup ideas',
  'Experimenting with new technologies',
  'Learning from different perspectives',
  'Creating things not possible alone',
  'Turning one conversation into a build',
];

export default function CollaborationPage() {
  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Collaboration', path: '/collaboration' },
        ])}
      />
      <div className="relative overflow-hidden bg-gradient-to-b from-[#3C362F] via-[#2B251F] to-[#1E1A16]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <SectionHeader
                eyebrow={`09 / ${SITE_CONFIG.microcopy.collaboration}`}
                title="Good ideas get better when shared."
                description="I'm always open to meeting people who are curious, ambitious, creative, and excited about building something meaningful. You don't need a perfect plan to start a conversation."
                accent="emerald"
              />
              <p className="text-sm font-medium text-white/90">
                Bring the idea. Let&apos;s explore what we can make together.
              </p>
            </div>
            <div className="lg:col-span-5">
              <CollaborationVisual />
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CollaborationForm />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="glass-surface rounded-2xl p-6 space-y-4">
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                  WHO I&apos;D LOVE TO CONNECT WITH
                </p>
                <div className="flex flex-wrap gap-2">
                  {WHO_CAN_JOIN.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-white/14 bg-[#1E1A16]/85 px-2.5 py-1 text-xs text-white/90"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-surface rounded-2xl p-6 space-y-4">
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#E6D5BE]">
                  OPEN TO EXPLORING
                </p>
                <ul className="grid gap-2.5 text-xs text-[#EAE7E1]">
                  {OPPORTUNITIES.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#DFC8A8]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
