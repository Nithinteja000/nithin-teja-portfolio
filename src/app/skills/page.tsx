import { getPublishedSkills } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SkillConstellation } from '@/components/sections/SkillConstellation';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Skills & Capabilities | Nithin Teja — Product, Design, Technology',
  description:
    "Explore Nithin Teja's capabilities across product thinking, research, design, technology and execution.",
  path: '/skills',
});

export default async function SkillsPage() {
  const skills = await getPublishedSkills();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Skills', path: '/skills' },
        ])}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-14">
        <SectionHeader
          eyebrow="07 / SKILLS — MY TOOLKIT"
          title="Always learning. Always evolving."
          description="My toolkit is constantly growing as I explore new challenges and build new things. Not just collecting tools — learning when, why, and how to use them to solve the right problems."
          accent="cyan"
        />

        <SkillConstellation skills={skills} />
      </div>
    </>
  );
}
