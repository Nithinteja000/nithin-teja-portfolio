import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, ExternalLink, FileText, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';
import { getContactSettings, getPublishedProfile } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { ContactForm } from '@/components/forms/ContactForm';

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
      <div className="relative overflow-hidden bg-[#080506] text-white">
        {/* Obsidian & Crimson Atmospheric Glow strictly scoped to /contact */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.24),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(153,27,27,0.18),transparent_52%)]"
        />
        {/* Giant Crimson Backdrop Lettering inspired by reference UI */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-6 sm:top-10 flex justify-center overflow-hidden opacity-[0.16]"
        >
          <span className="font-display text-[4.5rem] sm:text-[8.5rem] lg:text-[11.5rem] font-bold uppercase tracking-[-0.03em] leading-none text-[#DC2626] whitespace-nowrap">
            NITHINTEJA
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20 space-y-14 sm:space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-stagger-1 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#12080A]/85 px-4 py-1.5 backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#EF4444] shadow-[0_0_10px_#EF4444]"
                />
                <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.22em] text-white/90">
                  13 / {SITE_CONFIG.microcopy.contact}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="hero-stagger-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.03] text-white">
                  Something interesting starts with{' '}
                  <span className="text-[#EF4444]">a conversation.</span>
                </h1>
                <p className="hero-stagger-3 text-base sm:text-lg leading-relaxed text-[#E5E0E0] max-w-2xl">
                  I&apos;m always excited to meet people who think differently,
                  explore boldly, and believe in building things that matter.
                  Whether it&apos;s an opportunity, a project, a startup idea, a
                  research direction, or just an interesting conversation — my
                  inbox is open.
                </p>
              </div>

              <div className="hero-stagger-3 flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#EAE7E1]">
                <MapPin className="h-4 w-4 shrink-0 text-[#EF4444]" />
                <span>{SITE_CONFIG.contact.location}</span>
              </div>

              <div className="hero-stagger-4 flex flex-wrap gap-3">
                <Link
                  href="/collaboration"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#F87171]/45 bg-gradient-to-r from-[#DC2626] to-[#B91C1C] px-6 py-3 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(220,38,38,0.35)] transition-[transform,filter] duration-150 hover:brightness-110 active:scale-[0.97]"
                >
                  Let&apos;s Collaborate <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full border border-white/18 bg-[#12090B]/85 px-5 py-3 font-mono-label text-xs uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#EF4444]/65"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#EF4444]" />
                  Email Me Directly
                </a>
                <a
                  href={contact.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full border border-white/18 bg-[#12090B]/85 px-5 py-3 font-mono-label text-xs uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#EF4444]/65"
                >
                  LinkedIn <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#EF4444]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="group relative h-[380px] sm:h-[430px] lg:h-[460px] overflow-hidden rounded-2xl border border-[#EF4444]/35 bg-[#0A0406] shadow-[0_28px_70px_rgba(185,28,28,0.24)]">
                {/* Crimson studio halo behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_38%,rgba(220,38,38,0.32),transparent_65%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-x-0 top-4 z-0 flex justify-center overflow-hidden opacity-35"
                >
                  <span className="font-display text-6xl sm:text-7xl font-bold uppercase tracking-tight text-[#DC2626]">
                    NITHIN
                  </span>
                </div>
                <Image
                  src="/images/nithin-contact-portrait.jpg"
                  alt="Nithin Teja in a white shirt"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="relative z-10 object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#080506] via-transparent to-[#080506]/25"
                />
                <div className="pointer-events-none absolute inset-x-4 bottom-4 z-30 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12080A]/85 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
                    {SITE_CONFIG.fullName}
                  </span>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#FCA5A5]">
                    {SITE_CONFIG.contact.location}
                  </span>
                </div>
              </div>

              {/* Crimson-accented frosted glass highlight cards */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                <div className="min-w-0 rounded-xl border border-white/14 bg-[#12080A]/85 p-3 sm:p-3.5 backdrop-blur-md">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#F87171] leading-tight truncate">
                    Open
                  </p>
                  <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EAE7E1]">
                    Inbox Status
                  </p>
                </div>
                <div className="min-w-0 rounded-xl border border-white/14 bg-[#12080A]/85 p-3 sm:p-3.5 backdrop-blur-md">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#F87171] leading-tight truncate">
                    {resumeHref ? 'Ready' : 'CMS'}
                  </p>
                  <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EAE7E1]">
                    Resume PDF
                  </p>
                </div>
                <div className="min-w-0 rounded-xl border border-white/14 bg-[#12080A]/85 p-3 sm:p-3.5 backdrop-blur-md">
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#F87171] leading-tight truncate">
                    Direct
                  </p>
                  <p className="mt-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#EAE7E1] truncate">
                    {SITE_CONFIG.brandName}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 lg:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm theme="crimson" />
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/14 bg-[#11080A]/90 p-5 sm:p-6 space-y-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#F87171]">
                    RESUME / CV
                  </span>
                  <FileText className="h-4 w-4 text-[#F87171]" />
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
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#EF4444]/45 bg-[#1B0B0E] px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white transition-colors hover:border-[#EF4444] hover:bg-[#DC2626]"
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
                      className="text-[#FCA5A5] underline hover:text-white"
                    >
                      Admin Media CMS
                    </Link>
                    .
                  </p>
                )}
              </div>

              <div className="rounded-2xl border border-white/14 bg-[#11080A]/90 p-5 sm:p-6 space-y-4 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#F87171]">
                  DIRECT CHANNELS
                </p>
                <ul className="space-y-3 text-sm">
                  <li className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 pb-2.5">
                    <span className="text-[#EAE7E1]">Email</span>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-white hover:text-[#FCA5A5] break-all sm:break-normal"
                    >
                      {contact.email}
                    </a>
                  </li>
                  <li className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 pb-2.5">
                    <span className="text-[#EAE7E1]">GitHub</span>
                    <a
                      href={contact.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#FCA5A5]"
                    >
                      github.com/Nithinteja000
                    </a>
                  </li>
                  <li className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 pb-2.5">
                    <span className="text-[#EAE7E1]">LinkedIn</span>
                    <a
                      href={contact.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#FCA5A5]"
                    >
                      ankam-nithin-teja
                    </a>
                  </li>
                  <li className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[#EAE7E1]">Instagram</span>
                    <a
                      href={contact.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#FCA5A5]"
                    >
                      @{contact.instagram_handle}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#EF4444]/30 bg-gradient-to-br from-[#190A0D]/95 to-[#0D0608]/95 p-5 sm:p-6 space-y-2 backdrop-blur-md">
                <p className="font-display text-xl font-medium text-white">
                  Let&apos;s make something worth remembering.
                </p>
                <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#FCA5A5]">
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
