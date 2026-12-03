import { SITE_CONFIG } from '@/config/site';
import { createPageMetadata } from '@/lib/seo/metadata';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const metadata = createPageMetadata({
  title: 'Terms of Use | Nithin Teja',
  description:
    'Terms of use and content licensing for Nithin Tejaâ€™s personal portfolio at nithinteja.in.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="bg-[#1E1A16] text-white">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        <SectionHeader
          eyebrow="LEGAL / TERMS"
          title="Terms of Use"
          description="Guidelines covering ownership, project descriptions, research notes, and acceptable use of nithinteja.in."
        />

        <div className="space-y-8 rounded-2xl border border-white/15 bg-[#2B251F]/90 p-6 sm:p-10 text-[#EAE7E1] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-white">
              1. Ownership &amp; Intellectual Property
            </h2>
            <p>
              All original writing, case studies, research notes, custom visual
              design, and source presentation on{' '}
              <strong className="text-white">{SITE_CONFIG.domain}</strong> are
              owned by {SITE_CONFIG.fullName} unless otherwise credited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-white">
              2. Informational &amp; Research Content
            </h2>
            <p>
              Research notes and product case studies reflect personal exploration,
              experiments, and documented learnings. External links and references
              remain the property of their respective authors.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-white">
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
    </div>
  );
}
