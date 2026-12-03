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
    <div className="bg-[#1E1A16] text-white">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-24 space-y-12">
        <SectionHeader
          eyebrow="LEGAL / PRIVACY"
          title="Privacy Policy"
          description="Clear, minimal data collectionâ€”only what is needed to respond to your inquiries and keep the site reliable."
        />

        <div className="space-y-8 rounded-2xl border border-white/15 bg-[#2B251F]/90 p-6 sm:p-10 text-[#EAE7E1] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-white">
              1. Information You Submit
            </h2>
            <p>
              When you submit the Contact or Collaboration form on{' '}
              <strong className="text-white">{SITE_CONFIG.domain}</strong>, we
              collect only the information you enter (such as your name, email
              address, background or subject, and message). These submissions are
              stored securely to respond to your inquiry or evaluate potential
              collaborations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-white">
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
            <h2 className="font-display text-2xl font-medium text-white">
              3. Cookieless Analytics
            </h2>
            <p>
              This portfolio uses privacy-conscious, cookieless event measurement
              (such as page views and CTA clicks) without cross-site tracking
              profiles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-medium text-white">
              4. Data Removal Requests
            </h2>
            <p>
              You may request access to, correction of, or deletion of any message
              you submitted by emailing{' '}
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-[#DFC8A8] underline underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
