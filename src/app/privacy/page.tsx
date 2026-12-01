import { SITE_CONFIG } from '@/config/site';
import { createPageMetadata } from '@/lib/seo/metadata';
import { SectionHeader } from '@/components/ui/SectionHeader';

export const metadata = createPageMetadata({
  title: 'Privacy Policy | Nithin Teja',
  description:
    'Privacy policy describing how nithinteja.in handles contact submissions, collaboration inquiries, and cookieless analytics.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
      <SectionHeader
        eyebrow="LEGAL / PRIVACY"
        title="Privacy Policy"
        description="Clear, minimal data collection—only what is needed to respond to your inquiries and keep the site reliable."
      />

      <div className="space-y-8 rounded-2xl border border-white/10 bg-[#17171F]/80 p-6 sm:p-10 text-[#9C9CA8] leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            1. Information You Submit
          </h2>
          <p>
            When you submit the Contact or Collaboration form on{' '}
            <strong className="text-[#E8E8EB]">{SITE_CONFIG.domain}</strong>, we
            collect only the information you enter (such as your name, email
            address, background or subject, and message). These submissions are
            stored securely to respond to your inquiry or evaluate potential
            collaborations.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            2. Abuse Prevention &amp; Rate Limiting
          </h2>
          <p>
            To protect forms from spam and automated abuse, requests may be
            rate-limited using a one-way hashed network identifier. We do not
            sell, rent, or share personal information with third-party data
            brokers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            3. Cookieless Analytics
          </h2>
          <p>
            This portfolio uses privacy-conscious, cookieless event measurement
            (such as page views and CTA clicks) without cross-site tracking
            profiles.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#E8E8EB]">
            4. Data Removal Requests
          </h2>
          <p>
            You may request access to, correction of, or deletion of any message
            you submitted by emailing{' '}
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="text-[#00D9FF] underline underline-offset-4"
            >
              {SITE_CONFIG.contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
