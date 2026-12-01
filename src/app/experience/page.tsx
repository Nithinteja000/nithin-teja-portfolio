import Link from 'next/link';
import { Briefcase, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import { getPublishedExperience } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ScrollReveal } from '@/components/animation/ScrollReveal';

export const metadata = createPageMetadata({
  title: 'Professional Experience | Nithin Teja – Product Management & Technology',
  description:
    "Explore Nithin Teja's professional experience as an Associate Product Manager intern, including product testing, app workflows, service operations and product execution.",
  path: '/experience',
});

export default async function ExperiencePage() {
  const experiences = await getPublishedExperience();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Experience', path: '/experience' },
        ])}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 space-y-16">
        <SectionHeader
          eyebrow="10 / EXPERIENCE — MY JOURNEY"
          title="Learning by doing."
          description="My journey is driven by curiosity, experimentation, and a desire to understand how technology and products come together in the real world."
          accent="amber"
        />

        <div className="relative space-y-10 before:absolute before:left-4 sm:before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#E0A84B] before:via-[#38BDF8] before:to-transparent">
          {experiences.map((exp) => (
            <ScrollReveal key={exp.id}>
              <article className="relative pl-12 sm:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-2 sm:left-4 top-6 flex h-4 w-4 items-center justify-center rounded-full border border-[#E0A84B] bg-[#04080F] shadow-[0_0_14px_rgba(224,168,75,0.55)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E0A84B]" />
                </span>

                <div className="glass-surface rounded-2xl p-6 sm:p-8 space-y-6 hover:border-[#E0A84B]/55 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <Briefcase className="h-4 w-4 text-[#E0A84B]" />
                        <span className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#E0A84B]">
                          {exp.employment_type}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                        {exp.role}
                      </h2>
                      <p className="text-base font-medium text-[#F1F5F9]/90">
                        {exp.company}
                      </p>
                    </div>

                    <div className="space-y-1.5 text-left sm:text-right font-mono-label text-xs text-[#94A3B8]">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E0A84B]/40 bg-[#E0A84B]/10 px-3 py-1 text-[#E0A84B]">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>
                          {exp.start_date} – {exp.end_date}
                        </span>
                      </div>
                      <p className="text-[11px] uppercase tracking-wider">
                        {exp.duration_label}
                      </p>
                      <p className="inline-flex items-center gap-1 sm:justify-end">
                        <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-[#94A3B8] leading-relaxed">{exp.description}</p>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-3">
                      <h3 className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F1F5F9]">
                        Hands-On Focus
                      </h3>
                      <ul className="space-y-2 text-sm text-[#94A3B8]">
                        {exp.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0A84B]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      {exp.learnings.length > 0 && (
                        <div className="space-y-3">
                          <h3 className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F1F5F9]">
                            What It&apos;s Teaching Me
                          </h3>
                          <ul className="space-y-2 text-sm text-[#94A3B8]">
                            {exp.learnings.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.skills.length > 0 && (
                        <div className="space-y-2 pt-2">
                          <h3 className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#F1F5F9]">
                            Applied Capabilities
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-white/10 bg-[#04080F]/80 px-2.5 py-1 font-mono-label text-[11px] text-[#F1F5F9]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="glass-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6 sm:p-8">
          <div className="space-y-1">
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
              EXPLORE MORE
            </p>
            <p className="text-[#F1F5F9] font-medium">
              Check out my academic foundation, projects, or reach out for a conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/education"
              className="glass-pill rounded-full px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white hover:border-[#38BDF8]"
            >
              Education
            </Link>
            <Link
              href="/contact"
              className="glass-pill inline-flex items-center gap-1.5 rounded-full border-[#38BDF8]/50 bg-[#081526]/80 px-5 py-2.5 font-mono-label text-xs uppercase tracking-wider text-white hover:border-[#38BDF8]"
            >
              Contact &amp; Resume <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
