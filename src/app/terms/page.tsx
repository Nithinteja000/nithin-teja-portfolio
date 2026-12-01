import { SITE_CONFIG } from '@/config/site';
import { createPageMetadata } from '@/lib/seo/metadata';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const metadata = createPageMetadata({
  title: 'Terms of Use | Nithin Teja',
  description:
    'Terms of use and content licensing for Nithin Teja’s personal portfolio at nithinteja.in.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
      <SectionHeader
        eyebrow="LEGAL / TERMS"
        title="Terms of Use"
        description="Guidelines covering ownership, project descriptions, research notes, and acceptable use of nithinteja.in."
      />

      <div className="space-y-8 rounded-2xl border border-white/10 bg-[#17171F]/80 p-6 sm:p-10 text-[#9C9CA8] leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            1. Ownership &amp; Intellectual Property
          </h2>
          <p>
            All original writing, case studies, research notes, custom visual
            design, and source presentation on{' '}
            <strong className="text-[#E8E8EB]">{SITE_CONFIG.domain}</strong> are
            owned by {SITE_CONFIG.fullName} unless otherwise credited.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            2. Informational &amp; Research Content
          </h2>
          <p>
            Research notes and product case studies reflect personal exploration,
            experiments, and documented learnings. External links and references
            remain the property of their respective authors.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            3. Acceptable Use
          </h2>
          <p>
            Automated scraping that degrades availability, spam submissions, or
            unauthorized attempts to access private administrative endpoints are
            prohibited.
          </p>
        </section>
      </div>
    </div>
  );
}
