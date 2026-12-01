import { getPublishedServices } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ServicesTrack } from '@/components/sections/ServicesTrack';

export const metadata = createPageMetadata({
  title: 'Website Development, Product Design & Engineering | Nithin Teja',
  description:
    'Explore digital product development, website development, app development, product engineering, UI/UX design, product management and marketing support by Nithin Teja.',
  path: '/services',
});

export default async function ServicesPage() {
  const services = await getPublishedServices();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <div className="relative overflow-hidden bg-gradient-to-b from-[#040D07] via-[#04080F] to-[#04080F]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 top-10 h-80 w-80 rounded-full bg-[#199E49]/15 blur-[130px]"
        />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-16">
          <SectionHeader
            eyebrow="06 / SERVICES — HOW I CAN CONTRIBUTE"
            title="Let's turn your next idea into something real."
            description="I enjoy working across the journey — from an early idea and product direction to design, development, launch, and growth."
            accent="emerald"
          />

          <ServicesTrack services={services} />

          <section className="glass-surface rounded-2xl border-[#4ADE80]/30 bg-gradient-to-r from-[#071A0E]/80 via-[#04080F] to-[#0B1B32]/60 p-8 sm:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#4ADE80]">
                FROM IDEA TO LAUNCH
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F1F5F9]">
                Have an idea worth shaping, designing, or building?
              </h2>
            </div>
            <MagneticButton
              href="/collaboration"
              variant="glass-emerald"
              cursorLabel="LET'S BUILD TOGETHER"
              showDot
            >
              Have an idea? Let&apos;s talk →
            </MagneticButton>
          </section>
        </div>
      </div>
    </>
  );
}
