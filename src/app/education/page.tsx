import { ArrowRight, GraduationCap } from 'lucide-react';
import { getPublishedEducation } from '@/lib/data/portfolio';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { AboutOrbitalVisual } from '@/components/sections/AboutOrbitalVisual';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const metadata = createPageMetadata({
  title: 'Education | Nithin Teja – MCA & Computer Science Background',
  description:
    "Explore Nithin Teja's academic background in Computer Applications, Mathematics, Physics and Computer Science.",
  path: '/education',
});

export default async function EducationPage() {
  const educationList = await getPublishedEducation();

  return (
    <>
      <JsonLdScript
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Education', path: '/education' },
        ])}
      />
      {/* Clean Light Studio Contrast Theme */}
      <div className="bg-gradient-to-b from-[#D9DCE1] via-[#E5E7EB] to-[#CBD2DC] text-[#0A0A0A]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="11 / EDUCATION — MY FOUNDATION"
                title="The foundation is only the beginning."
                description="My academic journey gave me a foundation in mathematics, computer science, logical thinking, and problem solving—taking my curiosity beyond the classroom into projects and emerging questions."
                accent="orchid"
                tone="light"
              />
            </div>
            <div className="lg:col-span-5">
              <AboutOrbitalVisual
                mode="orbital"
                accentColor="#D96BFF"
                secondaryColor="#38BDF8"
                label="KNOWLEDGE DIMENSIONS"
              />
            </div>
          </div>

          <div className="relative space-y-8 before:absolute before:left-4 sm:before:left-6 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[#7E22CE] via-black/25 to-transparent">
            {educationList.map((edu) => (
              <ScrollReveal key={edu.id}>
                <article className="relative pl-12 sm:pl-16">
                  <span
                    aria-hidden="true"
                    className="absolute left-2 sm:left-4 top-6 flex h-4 w-4 items-center justify-center rounded-full border border-[#7E22CE] bg-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7E22CE]" />
                  </span>

                  <div className="rounded-2xl border border-black/15 bg-white/95 p-6 sm:p-8 shadow-sm transition-colors duration-100 hover:border-[#7E22CE]">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#7E22CE]">
                          <GraduationCap className="h-4 w-4" />
                          <span>{edu.level}</span>
                          {edu.duration && (
                            <span className="text-[#374151]">
                              · {edu.duration}
                            </span>
                          )}
                        </div>
                        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A]">
                          {edu.degree_title}
                        </h2>
                        <p className="text-sm text-[#374151]">
                          {[edu.institution, edu.university_or_board]
                            .filter(Boolean)
                            .join(' · ') || 'Board Examination'}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#7E22CE]/30 bg-[#7E22CE]/10 px-4 py-2 text-right">
                        <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.2em] text-[#374151]">
                          SCORE
                        </p>
                        <p className="font-display text-lg font-bold text-[#0A0A0A]">
                          {edu.score_label}
                        </p>
                      </div>
                    </div>

                    {edu.notes && (
                      <p className="mt-4 text-sm text-[#374151]">{edu.notes}</p>
                    )}

                    {edu.coursework.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span
                            key={course}
                            className="rounded-md border border-black/15 bg-[#D9DCE1]/70 px-2.5 py-1 font-mono-label text-[11px] font-medium text-[#0A0A0A]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="rounded-2xl border border-black/15 bg-white/95 p-7 sm:p-9 shadow-sm flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#7E22CE]">
                BEYOND THE CLASSROOM
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#0A0A0A]">
                My education sparked my interest in technology, but my curiosity
                has always taken me beyond the classroom.
              </p>
              <p className="text-sm text-[#374151]">
                Into projects, experimentation, emerging technologies, and the
                questions I want to explore next.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton
                href="/experience"
                variant="glass-dark"
                cursorLabel="EXPLORE"
                showDot
              >
                View Experience <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/projects"
                variant="glass-dark"
                cursorLabel="DISCOVER THE PROJECT"
              >
                Explore Projects
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
