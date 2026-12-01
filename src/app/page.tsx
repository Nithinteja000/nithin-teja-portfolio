import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  getPublishedCaseStudies,
  getPublishedEducation,
  getPublishedExperience,
  getPublishedInterests,
  getPublishedProfile,
  getPublishedProjects,
  getPublishedResearch,
  getPublishedServices,
  getPublishedSkills,
} from '@/lib/data/portfolio';
import { PROCESS_STAGES, SITE_CONFIG } from '@/config/site';
import { createPageMetadata } from '@/lib/seo/metadata';
import { buildPersonJsonLd, buildWebsiteJsonLd } from '@/lib/seo/jsonld';
import { JsonLdScript } from '@/components/seo/JsonLdScript';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { ScrollReveal } from '@/components/animation/ScrollReveal';
import { HeroVisualShell } from '@/components/sections/HeroVisualShell';

export const metadata = createPageMetadata({
  title: SITE_CONFIG.seo.homeTitle,
  description: SITE_CONFIG.seo.homeDescription,
  ogTitle: SITE_CONFIG.seo.homeOgTitle,
  ogDescription: SITE_CONFIG.seo.homeOgDescription,
  path: '/',
  keywords: [
    'Nithin Teja',
    'Nithin Teja portfolio',
    'product builder',
    'AI projects',
    'product development',
    'technology explorer',
  ],
});

export default async function HomePage() {
  const [
    profile,
    projects,
    research,
    caseStudies,
    services,
    skills,
    interests,
    experience,
    education,
  ] = await Promise.all([
    getPublishedProfile(),
    getPublishedProjects(),
    getPublishedResearch(),
    getPublishedCaseStudies(),
    getPublishedServices(),
    getPublishedSkills(),
    getPublishedInterests(),
    getPublishedExperience(),
    getPublishedEducation(),
  ]);

  const featuredProjects = projects.slice(0, 3);
  const primaryExperience = experience[0];

  return (
    <>
      <JsonLdScript data={buildPersonJsonLd()} />
      <JsonLdScript data={buildWebsiteJsonLd()} />

      {/* THEME 1 — DEEP-SPACE FUTURISTIC BLUE (Pin 7 EAR:TH + Swinging Cyber-Acrobat) */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden border-b border-white/10 bg-[#04080F]">
        <div className="absolute inset-0 z-0">
          <HeroVisualShell variant="hero" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04080F] via-[#04080F]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04080F] to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap gap-2">
              {profile.identity_labels.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#BAE6FD] backdrop-blur-md"
                >
                  {label}
                </span>
              ))}
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F1F5F9] leading-[1.03]">
              I TURN IDEAS INTO{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#BAE6FD] to-[#E0A84B] bg-clip-text text-transparent">
                EXPERIENCES.
              </span>
            </h1>

            <p className="max-w-2xl text-base sm:text-xl text-[#F1F5F9]/90 leading-relaxed">
              {profile.hero_support_line}
            </p>

            <p className="max-w-xl text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              {SITE_CONFIG.heroSecondaryLine}
            </p>

            <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#E0A84B]">
              {SITE_CONFIG.heroCloserLine}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                href="/projects"
                variant="glass-cyan"
                cursorLabel={SITE_CONFIG.microcopy.projectsHover}
                showDot
              >
                Explore my work <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="/collaboration"
                variant="glass-emerald"
                cursorLabel={SITE_CONFIG.microcopy.collaboration}
                showDot
              >
                Let&apos;s collaborate
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* THEME 2 — NAVY & AMBER-GOLD TECH (Pin 1 DNA + Gotham Sentinel) */}
      <ScrollReveal>
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#070D18] to-[#0B1220] py-20 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#E0A84B]/12 blur-[120px]"
          />
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#E0A84B]">
                02 / ABOUT — WHO I AM
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F1F5F9]">
                Curious by nature. A builder by choice.
              </h2>
              <p className="text-[#94A3B8] leading-relaxed text-base sm:text-lg">
                I enjoy understanding how things work, why they matter, and how
                they can be made better. From exploring AI and emerging
                technologies to building products and experimenting with new
                ideas, I believe the best way to learn is to get curious, get
                hands-on, and create something.
              </p>
              <div className="pt-2">
                <MagneticButton
                  href="/about"
                  variant="glass-amber"
                  cursorLabel="EXPLORE"
                  showDot
                >
                  Explore 3D DNA &amp; Story <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              {profile.about_pillars.map((pillar) => (
                <div
                  key={pillar.key}
                  className="glass-surface rounded-2xl p-5 space-y-2 transition-colors hover:border-[#E0A84B]/50"
                >
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#E0A84B]">
                    {pillar.label}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#F1F5F9]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* THEME 2B — PROJECTS IN OBSIDIAN & AMBER-GOLD */}
      <ScrollReveal>
        <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0805] py-20 sm:py-28">
          <svg
            aria-hidden="true"
            role="presentation"
            viewBox="0 0 800 220"
            className="pointer-events-none absolute left-1/2 top-4 w-[78vw] max-w-4xl -translate-x-1/2 select-none"
          >
            <text
              x="400"
              y="170"
              textAnchor="middle"
              fill="rgba(242, 169, 68, 0.05)"
              fontSize="180"
              fontWeight="700"
              letterSpacing="-6"
            >
              BUILT
            </text>
          </svg>

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#F2A944]">
                  03 / PROJECTS — THINGS I&apos;VE BUILT
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F1F5F9]">
                  Ideas deserve to become real.
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8]">
                  Each project is an opportunity to experiment, solve problems,
                  learn something new, and push an idea further.
                </p>
              </div>
              <MagneticButton
                href="/projects"
                variant="glass-amber"
                cursorLabel={SITE_CONFIG.microcopy.projectsHover}
                showDot
              >
                Selected Projects <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  data-cursor={SITE_CONFIG.microcopy.projectsHover}
                  className="group glass-surface flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-[#F2A944]/60"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-[#F2A944]/40 bg-[#F2A944]/10 px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#F2A944]">
                        {project.project_state}
                      </span>
                      <span className="font-mono-label text-[11px] uppercase tracking-wider text-[#94A3B8]">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F1F5F9] group-hover:text-[#F2A944] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">
                      {project.short_description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono-label text-xs uppercase tracking-wider text-[#F1F5F9]">
                      Discover the Story
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#F2A944]" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* THEME 4 — CLEAN LIGHT STUDIO CONTRAST (Pin 2 NOOMO LABS + Pin 6 CINE+DAILY) */}
      <ScrollReveal>
        <section className="border-b border-black/10 bg-gradient-to-b from-[#D9DCE1] via-[#E5E7EB] to-[#D9DCE1] py-20 sm:py-28 text-[#0A0A0A]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-8 lg:grid-cols-2">
            {/* 04 Research — Light Studio Orchid */}
            <div className="relative overflow-hidden rounded-2xl border border-black/15 bg-white/95 p-7 sm:p-9 shadow-sm space-y-6">
              <svg
                aria-hidden="true"
                role="presentation"
                viewBox="0 0 420 100"
                className="pointer-events-none absolute -right-4 -top-2 w-72 select-none"
              >
                <text
                  x="210"
                  y="75"
                  textAnchor="middle"
                  fill="rgba(126, 34, 206, 0.08)"
                  fontSize="68"
                  fontWeight="800"
                >
                  UNKNOWN
                </text>
              </svg>
              <div className="flex items-center justify-between">
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.22em] text-[#7E22CE]">
                  04 / RESEARCH — WHAT FASCINATES ME
                </p>
                <Sparkles className="h-5 w-5 text-[#7E22CE]" />
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0A0A0A]">
                Questions that lead to new possibilities.
              </h2>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                Artificial intelligence, quantum computing, human intelligence,
                consciousness, space, scientific discoveries, and emerging
                technologies.
              </p>
              <ul className="space-y-3">
                {research.slice(0, 3).map((note) => (
                  <li key={note.id}>
                    <Link
                      href={`/research/${note.slug}`}
                      data-cursor={SITE_CONFIG.microcopy.researchHover}
                      className="flex items-center justify-between rounded-xl border border-black/10 bg-[#D9DCE1]/60 px-4 py-3 text-sm font-medium text-[#0A0A0A] hover:border-[#7E22CE]"
                    >
                      <span className="truncate pr-3">{note.title}</span>
                      <span className="shrink-0 font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#7E22CE]">
                        {note.topic}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <MagneticButton
                href="/research"
                variant="glass-dark"
                cursorLabel={SITE_CONFIG.microcopy.researchHover}
                showDot
              >
                Explore Research <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            {/* 05 Case Studies — Light Studio Crimson Editorial */}
            <div className="relative overflow-hidden rounded-2xl border border-black/15 bg-white/95 p-7 sm:p-9 shadow-sm space-y-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -bottom-14 h-52 w-52 rounded-full border border-black/15"
              />
              <div className="flex items-center justify-between">
                <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.22em] text-[#B91C1C]">
                  05 / CASE STUDIES — HOW I THINK
                </p>
                <Compass className="h-5 w-5 text-[#B91C1C]" />
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0A0A0A]">
                Beyond the final result.
              </h2>
              <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                A finished product tells you what was built. The process tells
                you why—understanding people, trade-offs, testing assumptions,
                and lessons learned.
              </p>
              <div className="space-y-3">
                {caseStudies.slice(0, 2).map((cs) => (
                  <Link
                    key={cs.id}
                    href={`/case-studies/${cs.slug}`}
                    className="block rounded-xl border border-black/10 bg-[#D9DCE1]/60 p-4 hover:border-[#B91C1C]"
                  >
                    <p className="font-semibold text-[#0A0A0A]">{cs.title}</p>
                    <p className="mt-1 text-xs text-[#374151] line-clamp-2">
                      {cs.overview}
                    </p>
                  </Link>
                ))}
              </div>
              <MagneticButton
                href="/case-studies"
                variant="glass-dark"
                cursorLabel="EXPLORE"
              >
                Read Case Studies <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* THEME 3 — DARK EMERALD CYBER-TECH (Pin 4 DOTDNA + 3D Racing Car Services) */}
      <ScrollReveal>
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#040D07] via-[#06150B] to-[#04080F] py-20 sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-10 top-10 h-64 w-64 rounded-full bg-[#199E49]/15 blur-[90px]"
          />
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-6 lg:grid-cols-2">
            <div className="glass-surface rounded-2xl border-[#4ADE80]/30 p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <Cpu className="h-6 w-6 text-[#4ADE80]" />
                <span className="h-2 w-2 rounded-full bg-[#4ADE80] shadow-[0_0_10px_#4ADE80]" />
              </div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#4ADE80]">
                06 / SERVICES &amp; 3D SPEED TRACK
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                Let&apos;s turn your next idea into something real.
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {services.length} ways I contribute—featuring an interactive 3D
                racing tunnel from product direction to launch.
              </p>
              <MagneticButton
                href="/services"
                variant="glass-emerald"
                cursorLabel="EXPLORE"
                showDot
              >
                Launch 3D Services Track <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <div className="glass-surface rounded-2xl border-[#38BDF8]/25 p-6 sm:p-8 space-y-4">
              <Layers className="h-6 w-6 text-[#38BDF8]" />
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                07 / SKILLS — MY TOOLKIT
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                Always learning. Always evolving.
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {skills.length} connected capabilities—not just collecting tools,
                but learning when, why, and how to use them.
              </p>
              <MagneticButton
                href="/skills"
                variant="glass-cyan"
                cursorLabel="EXPLORE"
                showDot
              >
                Explore Toolkit <ArrowRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 08 — INTERESTS | MY CURIOSITY UNIVERSE (Midnight Navy & Orchid Cosmic Theme) */}
      <ScrollReveal>
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#070D18] via-[#0A111F] to-[#04080F] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#E5B4F5]">
                  08 / INTERESTS — MY CURIOSITY UNIVERSE
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F1F5F9]">
                  I have never been curious about just one thing.
                </h2>
                <p className="text-sm sm:text-base text-[#94A3B8]">
                  My curiosity moves across different worlds.
                </p>
              </div>
              <MagneticButton
                href="/interests"
                variant="glass-orchid"
                cursorLabel="EXPLORE"
                showDot
              >
                Open Curiosity Multiverse <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {interests.map((interest) => (
                <Link
                  key={interest.id}
                  href="/interests"
                  prefetch
                  data-cursor="PORTAL"
                  className="group glass-surface rounded-2xl p-6 space-y-3 transition-[transform,border-color] duration-100 hover:-translate-y-0.5 hover:border-[#E5B4F5]/60"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono-label text-[10px] uppercase tracking-[0.2em]"
                      style={{ color: interest.accent_color }}
                    >
                      {interest.universe_theme}
                    </span>
                    <Sparkles
                      className="h-4 w-4"
                      style={{ color: interest.accent_color }}
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F1F5F9] group-hover:text-[#E5B4F5] transition-colors duration-100">
                    {interest.name}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {interest.why_it_interests_me}
                  </p>
                </Link>
              ))}
            </div>

            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#E0A84B]">
              I may not have all the answers. That&apos;s exactly why I keep
              exploring.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* EXPERIENCE (Navy/Gold), EDUCATION (Light Studio), PROCESS (Space Blue) */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 border-b border-white/10 space-y-12">
          <div className="grid gap-8 lg:grid-cols-2">
            {primaryExperience && (
              <div className="rounded-2xl border border-[#E0A84B]/25 bg-gradient-to-br from-[#070D18] to-[#111622] p-7 space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#E0A84B]">
                    10 / EXPERIENCE — LEARNING BY DOING
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                    {primaryExperience.role}
                  </h2>
                  <p className="text-sm font-medium text-[#F1F5F9]/90">
                    {primaryExperience.company} · {primaryExperience.location} (
                    {primaryExperience.start_date} – {primaryExperience.end_date})
                  </p>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {primaryExperience.one_liner}
                  </p>
                </div>
                <div>
                  <MagneticButton
                    href="/experience"
                    variant="glass-amber"
                    cursorLabel="EXPLORE"
                    showDot
                  >
                    View Journey <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-black/15 bg-gradient-to-br from-[#E4E7EC] to-[#D9DCE1] p-7 space-y-5 text-[#0A0A0A] flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.22em] text-[#7E22CE]">
                    11 / EDUCATION — MY FOUNDATION
                  </p>
                  <GraduationCap className="h-5 w-5 text-[#7E22CE]" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                  The foundation is only the beginning.
                </h2>
                <p className="text-sm text-[#374151] leading-relaxed">
                  My academic journey gave me a foundation in mathematics,
                  computer science, logical thinking, and problem solving.
                </p>
                <div className="grid gap-3">
                  {education.slice(0, 2).map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-black/15 bg-white/90 p-4 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-mono-label text-[10px] font-semibold uppercase tracking-wider text-[#7E22CE]">
                          {edu.degree_title}
                        </p>
                        <p className="font-display text-sm font-bold text-[#0A0A0A] mt-0.5">
                          {[edu.institution, edu.university_or_board]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                      <span className="rounded-lg bg-[#7E22CE]/10 px-2.5 py-1 font-mono-label text-xs font-bold text-[#7E22CE]">
                        {edu.score_label}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#374151]">
                  My curiosity has always taken me beyond the classroom — plus
                  Intermediate &amp; SSC foundations.
                </p>
              </div>
              <div>
                <MagneticButton
                  href="/education"
                  variant="glass-dark"
                  cursorLabel="EXPLORE"
                  showDot
                >
                  View Education Details <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>
          </div>

          <div className="glass-surface rounded-2xl p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
                  12 / PROCESS — HOW I BUILD
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F1F5F9] mt-1">
                  From curiosity to creation.
                </h2>
              </div>
              <Link
                href="/process"
                className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-wider text-[#38BDF8] hover:underline"
              >
                Explore 6 Stages <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.number}
                  className="rounded-xl border border-white/10 bg-[#04080F]/75 p-4"
                >
                  <p className="font-mono-label text-[10px] text-[#E0A84B]">
                    {stage.number}
                  </p>
                  <p className="font-display text-base font-bold text-[#F1F5F9] mt-1">
                    {stage.title}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1 line-clamp-2">
                    {stage.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 09 COLLABORATION (Emerald) & 13 CONTACT (Deep-Space Blue) */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#4ADE80]/30 bg-gradient-to-br from-[#071A0E] via-[#091410] to-[#04080F] p-8 sm:p-10 space-y-5">
              <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.22em] text-[#4ADE80]">
                <Users className="h-4 w-4" />
                <span>09 / {SITE_CONFIG.microcopy.collaboration}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F1F5F9]">
                Good ideas get better when shared.
              </h2>
              <p className="text-[#94A3B8] leading-relaxed">
                You don&apos;t need a perfect plan to start a conversation.
                Bring the idea. Let&apos;s explore what we can make together.
              </p>
              <MagneticButton
                href="/collaboration"
                variant="glass-emerald"
                cursorLabel={SITE_CONFIG.microcopy.collaboration}
                showDot
              >
                Have an idea? Let&apos;s talk →
              </MagneticButton>
            </div>

            <div className="rounded-2xl border border-[#38BDF8]/30 bg-gradient-to-br from-[#081526] via-[#070E1A] to-[#04080F] p-8 sm:p-10 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
                  13 / {SITE_CONFIG.microcopy.contact}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F1F5F9]">
                  Something interesting starts with a conversation.
                </h2>
                <p className="text-[#94A3B8] leading-relaxed">
                  I turn ideas into experiences. Let&apos;s build the next one
                  together.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton
                  href="/contact"
                  variant="glass-cyan"
                  cursorLabel={SITE_CONFIG.microcopy.contact}
                  showDot
                >
                  Start a Conversation
                </MagneticButton>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
