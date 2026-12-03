import Link from 'next/link';
import { Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getContactSettings, getPublishedProfile } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ContactForm } from '@/components/forms/ContactForm';
import { HeroVisualShell } from '@/components/sections/HeroVisualShell';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Contact Nithin Teja | Conversations, Opportunities & Resume',
  description:
    'Connect with Nithin Teja for product roles, ambitious builds, AI projects, collaborations, or download the latest resume.',
  path: '/contact',
});

export default async function ContactPage() {
  const [contact, profile] = await Promise.all([
    getContactSettings(),
    getPublishedProfile(),
  ]);

  const resumeHref = profile.resume_url || contact.resume_url;

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <div className="relative overflow-hidden bg-gradient-to-b from-[#3C362F] via-[#2B251F] to-[#1E1A16]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-24 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow={`13 / ${SITE_CONFIG.microcopy.contact}`}
                title="Something interesting starts with a conversation."
                description="I'm always excited to meet people who think differently, explore boldly, and believe in building things that matter. Whether it's an opportunity, a project, a startup idea, a research direction, or just an interesting conversation — my inbox is open."
                accent="cyan"
              />
              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  href="/collaboration"
                  variant="glass-emerald"
                  cursorLabel={SITE_CONFIG.microcopy.collaboration}
                  showDot
                >
                  Let&apos;s Collaborate
                </MagneticButton>
                <a
                  href={`mailto:${contact.email}`}
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono-label text-xs uppercase tracking-[0.14em] text-white hover:border-[#DFC8A8]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#DFC8A8]" />
                  Email Me Directly
                </a>
                <a
                  href={contact.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono-label text-xs uppercase tracking-[0.14em] text-white hover:border-[#DFC8A8]"
                >
                  LinkedIn <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 h-64 sm:h-72 overflow-hidden rounded-2xl border border-white/16 bg-[#2B251F]/80">
              <HeroVisualShell variant="contact" />
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="glass-surface rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                    RESUME / CV
                  </span>
                  <FileText className="h-4 w-4 text-[#DFC8A8]" />
                </div>
                {resumeHref ? (
                  <div className="space-y-3">
                    <p className="text-sm text-[#EAE7E1]">
                      Latest resume uploaded via CMS is ready to preview or
                      download.
                    </p>
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-pill inline-flex items-center gap-2 rounded-full border-[#DFC8A8]/45 bg-[#2B251F]/90 px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Resume
                    </a>
                  </div>
                ) : (
                  <p className="text-sm text-[#EAE7E1]">
                    Resume PDF will appear here automatically once uploaded from
                    the{' '}
                    <Link
                      href="/admin/media"
                      className="text-[#DFC8A8] underline"
                    >
                      Admin Media CMS
                    </Link>
                    .
                  </p>
                )}
              </div>

              <div className="glass-surface rounded-2xl p-6 space-y-4">
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#DFC8A8]">
                  DIRECT CHANNELS
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-[#EAE7E1]">Email</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-white hover:text-[#DFC8A8]"
                    >
                      {contact.email}
                    </a>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-[#EAE7E1]">GitHub</span>
                    <a
                      href={contact.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#DFC8A8]"
                    >
                      github.com/Nithinteja000
                    </a>
                  </li>
                  <li className="flex items-center justify-between border-b border-white/12 pb-2.5">
                    <span className="text-[#EAE7E1]">LinkedIn</span>
                    <a
                      href={contact.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#DFC8A8]"
                    >
                      ankam-nithin-teja
                    </a>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-[#EAE7E1]">Instagram</span>
                    <a
                      href={contact.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#DFC8A8]"
                    >
                      @{contact.instagram_handle}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="glass-surface rounded-2xl border-[#DFC8A8]/30 p-6 space-y-2">
                <p className="font-display text-xl font-medium text-white">
                  Let&apos;s make something worth remembering.
                </p>
                <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#DFC8A8]">
                  I turn ideas into experiences. Let&apos;s build the next one
                  together.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
