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
import { EditorialMarquee } from '@/components/motion/EditorialMarquee';
import { EditorialShowcaseSlider } from '@/components/motion/EditorialShowcaseSlider';

export const revalidate = 300;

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

      {/* THEME A — WARM STONE TAUPE & ESPRESSO (Inspired by Uploaded Editorial Reference) */}
      <section className="relative min-h-[82svh] sm:min-h-[90vh] flex items-center overflow-hidden border-b border-white/12 bg-gradient-to-br from-[#4E473F] via-[#38322B] to-[#1E1A16]">
        <div className="absolute inset-0 z-0">
          <HeroVisualShell variant="hero" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2B251F]/92 via-[#2B251F]/72 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1E1A16] to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 py-14 sm:py-28">
          <div className="max-w-3xl space-y-5 sm:space-y-6">
            <div className="hero-stagger-1 flex flex-wrap gap-2">
              {profile.identity_labels.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-white/25 bg-[#2B251F]/70 px-3.5 py-1 font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-sm"
                >
                  {label}
                </span>
              ))}
            </div>

            <h1 className="hero-stagger-2 font-display text-[2.6rem] sm:text-6xl lg:text-[5.25rem] font-medium tracking-tight text-white leading-[0.98]">
              I TURN IDEAS INTO{' '}
              <span className="italic font-normal text-[#F7F4EE]">
                EXPERIENCES.
              </span>
            </h1>

            <p className="hero-stagger-3 max-w-2xl text-base sm:text-xl text-white/95 leading-relaxed">
              {profile.hero_support_line}
            </p>

            <p className="hero-stagger-4 max-w-xl text-sm sm:text-base text-[#EAE7E1] leading-relaxed">
              {SITE_CONFIG.heroSecondaryLine}
            </p>

            <p className="hero-stagger-4 font-mono-label text-xs uppercase tracking-[0.22em] text-white/85">
              {SITE_CONFIG.heroCloserLine}
            </p>

            <div className="hero-stagger-5 flex flex-wrap items-center gap-4 pt-2">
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

      {/* SQUARESPACE-INSPIRED MOVING EDITORIAL MARQUEE */}
      <EditorialMarquee
        items={[
          'PRODUCT THINKING',
          'ARTIFICIAL INTELLIGENCE',
          'QUANTUM COMPUTING',
          'WEB ARCHITECTURE',
          'INTERACTION DESIGN',
          'SPACE & ASTRONOMY',
          'CONSCIOUSNESS RESEARCH',
          'ENTREPRENEURSHIP',
        ]}
      />

      {/* THEME B — SMOKED ESPRESSO (ABOUT) */}
      <ScrollReveal>
        <section className="relative overflow-hidden border-b border-white/12 bg-gradient-to-b from-[#1E1A16] to-[#2B251F] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                02 / ABOUT — WHO I AM
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-white leading-[1.04]">
                Curious by nature.{' '}
                <span className="italic font-normal text-white/90">
                  A builder by choice.
                </span>
              </h2>
              <p className="text-[#EAE7E1] leading-relaxed text-base sm:text-lg">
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
                  className="glass-surface rounded-2xl p-5 space-y-2 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/35"
                >
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#DFC8A8]">
                    {pillar.label}
                  </p>
                  <h3 className="font-display text-xl font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EAE7E1] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* THEME A — WARM STONE TAUPE (PROJECTS WITH MOVING SLIDE DECK) */}
      <ScrollReveal delay={0.05}>
        <section className="relative overflow-hidden border-b border-white/12 bg-gradient-to-b from-[#4E473F] via-[#3F3831] to-[#2B251F] py-20 sm:py-28">
          <svg
            aria-hidden="true"
            role="presentation"
            viewBox="0 0 800 220"
            className="animate-float-slow pointer-events-none absolute left-1/2 top-4 w-[78vw] max-w-4xl -translate-x-1/2 select-none"
          >
            <text
              x="400"
              y="170"
              textAnchor="middle"
              fill="rgba(255, 255, 255, 0.05)"
              fontSize="180"
              fontWeight="600"
              letterSpacing="-6"
            >
              BUILT
            </text>
          </svg>

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                  03 / PROJECTS — THINGS I&apos;VE BUILT
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-medium text-white">
                  Ideas deserve to{' '}
                  <span className="italic font-normal text-white/90">
                    become real.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#EFECE6]">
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

            <EditorialShowcaseSlider projects={featuredProjects} />
          </div>
        </section>
      </ScrollReveal>

      {/* THEME C — WARM CREAM & OATMEAL LINEN (RESEARCH & CASE STUDIES) */}
      <ScrollReveal>
        <section className="border-b border-[#231E19]/12 bg-gradient-to-b from-[#F4EFE6] via-[#EFE7DA] to-[#EAE1D3] py-20 sm:py-28 text-[#231E19]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-8 lg:grid-cols-2">
            {/* 04 Research — Warm Cream Editorial */}
            <div className="relative overflow-hidden rounded-2xl border border-[#231E19]/14 bg-[#FFFDF9] p-7 sm:p-9 shadow-sm space-y-6">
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
                  fill="rgba(110, 83, 56, 0.07)"
                  fontSize="68"
                  fontWeight="700"
                >
                  UNKNOWN
                </text>
              </svg>
              <div className="flex items-center justify-between">
                <p className="font-mono-label text-xs font-medium uppercase tracking-[0.22em] text-[#6E5338]">
                  04 / RESEARCH — WHAT FASCINATES ME
                </p>
                <Sparkles className="h-5 w-5 text-[#6E5338]" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#231E19]">
                Questions that lead to{' '}
                <span className="italic font-normal text-[#6E5338]">
                  new possibilities.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#4D443B] leading-relaxed">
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
                      className="flex items-center justify-between rounded-xl border border-[#231E19]/12 bg-[#F4EFE6]/75 px-4 py-3 text-sm font-medium text-[#231E19] hover:border-[#6E5338] hover:bg-[#EAE1D3]/75 transition-colors"
                    >
                      <span className="truncate pr-3">{note.title}</span>
                      <span className="shrink-0 font-mono-label text-[10px] font-medium uppercase tracking-wider text-[#6E5338]">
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

            {/* 05 Case Studies — Warm Linen Editorial */}
            <div className="relative overflow-hidden rounded-2xl border border-[#231E19]/14 bg-[#FFFDF9] p-7 sm:p-9 shadow-sm space-y-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -bottom-14 h-52 w-52 rounded-full border border-[#231E19]/12"
              />
              <div className="flex items-center justify-between">
                <p className="font-mono-label text-xs font-medium uppercase tracking-[0.22em] text-[#6E473B]">
                  05 / CASE STUDIES — HOW I THINK
                </p>
                <Compass className="h-5 w-5 text-[#6E473B]" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#231E19]">
                Beyond the{' '}
                <span className="italic font-normal text-[#6E473B]">
                  final result.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#4D443B] leading-relaxed">
                A finished product tells you what was built. The process tells
                you why—understanding people, trade-offs, testing assumptions,
                and lessons learned.
              </p>
              <div className="space-y-3">
                {caseStudies.slice(0, 2).map((cs) => (
                  <Link
                    key={cs.id}
                    href={`/case-studies/${cs.slug}`}
                    className="block rounded-xl border border-[#231E19]/12 bg-[#F4EFE6]/75 p-4 hover:border-[#6E473B] hover:bg-[#EAE1D3]/75 transition-colors"
                  >
                    <p className="font-medium text-[#231E19]">{cs.title}</p>
                    <p className="mt-1 text-xs text-[#4D443B] line-clamp-2">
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

      {/* THEME D — WARM STONE OLIVE-DUSK (SERVICES & SKILLS) */}
      <ScrollReveal delay={0.05}>
        <section className="relative overflow-hidden border-b border-white/12 bg-gradient-to-b from-[#2C2A24] via-[#26221D] to-[#1E1A16] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-6 lg:grid-cols-2">
            <div className="glass-surface rounded-2xl border-white/18 p-6 sm:p-8 space-y-4 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/40">
              <div className="flex items-center justify-between">
                <Cpu className="h-6 w-6 text-white" />
                <span className="h-2 w-2 rounded-full bg-[#DFC8A8]" />
              </div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#DFC8A8]">
                06 / SERVICES &amp; 3D SPEED TRACK
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
                Let&apos;s turn your next idea into{' '}
                <span className="italic font-normal text-white/90">
                  something real.
                </span>
              </h2>
              <p className="text-sm text-[#EAE7E1] leading-relaxed">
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

            <div className="glass-surface rounded-2xl border-white/18 p-6 sm:p-8 space-y-4 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/40">
              <Layers className="h-6 w-6 text-white" />
              <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#DFC8A8]">
                07 / SKILLS — MY TOOLKIT
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
                Always learning.{' '}
                <span className="italic font-normal text-white/90">
                  Always evolving.
                </span>
              </h2>
              <p className="text-sm text-[#EAE7E1] leading-relaxed">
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

      {/* 08 — INTERESTS | MY CURIOSITY UNIVERSE */}
      <ScrollReveal delay={0.05}>
        <section className="relative overflow-hidden border-b border-white/12 bg-gradient-to-b from-[#463F37] via-[#342E27] to-[#1E1A16] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                  08 / INTERESTS — MY CURIOSITY UNIVERSE
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-medium text-white">
                  I have never been curious about{' '}
                  <span className="italic font-normal text-white/90">
                    just one thing.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-[#EFECE6]">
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
                  className="group glass-surface rounded-2xl p-6 space-y-3 transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/45"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#DFC8A8]">
                      {interest.universe_theme}
                    </span>
                    <Sparkles className="h-4 w-4 text-white/80 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-white group-hover:text-white transition-colors duration-150">
                    {interest.name}
                  </h3>
                  <p className="text-sm text-[#EAE7E1] leading-relaxed">
                    {interest.why_it_interests_me}
                  </p>
                </Link>
              ))}
            </div>

            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-white/80">
              I may not have all the answers. That&apos;s exactly why I keep
              exploring.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* EXPERIENCE (Espresso), EDUCATION (Warm Oatmeal Linen), PROCESS (Horizontal Track) */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28 border-b border-white/12 space-y-12">
          <div className="grid gap-8 lg:grid-cols-2">
            {primaryExperience && (
              <div className="rounded-2xl border border-white/16 bg-gradient-to-br from-[#2B251F] to-[#1E1A16] p-7 space-y-5 flex flex-col justify-between transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/35">
                <div className="space-y-4">
                  <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                    10 / EXPERIENCE — LEARNING BY DOING
                  </p>
                  <h2 className="font-display text-3xl font-medium text-white">
                    {primaryExperience.role}
                  </h2>
                  <p className="text-sm font-medium text-white/95">
                    {primaryExperience.company} · {primaryExperience.location} (
                    {primaryExperience.start_date} – {primaryExperience.end_date})
                  </p>
                  <p className="text-sm text-[#EAE7E1] leading-relaxed">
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

            <div className="rounded-2xl border border-[#231E19]/15 bg-gradient-to-br from-[#F4EFE6] to-[#EAE1D3] p-7 space-y-5 text-[#231E19] flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="font-mono-label text-xs font-medium uppercase tracking-[0.22em] text-[#6E5338]">
                    11 / EDUCATION — MY FOUNDATION
                  </p>
                  <GraduationCap className="h-5 w-5 text-[#6E5338]" />
                </div>
                <h2 className="font-display text-3xl font-medium text-[#231E19]">
                  The foundation is{' '}
                  <span className="italic font-normal text-[#6E5338]">
                    only the beginning.
                  </span>
                </h2>
                <p className="text-sm text-[#4D443B] leading-relaxed">
                  My academic journey gave me a foundation in mathematics,
                  computer science, logical thinking, and problem solving.
                </p>
                <div className="grid gap-3">
                  {education.slice(0, 2).map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-xl border border-[#231E19]/14 bg-[#FFFDF9] p-4 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-mono-label text-[10px] font-medium uppercase tracking-wider text-[#6E5338]">
                          {edu.degree_title}
                        </p>
                        <p className="font-display text-base font-medium text-[#231E19] mt-0.5">
                          {[edu.institution, edu.university_or_board]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                      <span className="rounded-lg bg-[#6E5338]/12 px-2.5 py-1 font-mono-label text-xs font-semibold text-[#63482E]">
                        {edu.score_label}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#4D443B]">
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
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                  12 / PROCESS — HOW I BUILD
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-white mt-1">
                  From curiosity to{' '}
                  <span className="italic font-normal text-white/90">
                    creation.
                  </span>
                </h2>
              </div>
              <Link
                href="/process"
                className="inline-flex items-center gap-1.5 font-mono-label text-xs uppercase tracking-wider text-white hover:text-[#DFC8A8] transition-colors"
              >
                Explore 6 Stages <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div
              role="region"
              aria-label="Process stages horizontal scroller"
              tabIndex={0}
              data-cursor="DRAG"
              className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              {PROCESS_STAGES.map((stage) => (
                <Link
                  key={stage.number}
                  href="/process"
                  className="min-w-[210px] snap-start lg:min-w-0 rounded-xl border border-white/14 bg-[#1E1A16]/85 p-4 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/45 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <p className="font-mono-label text-[10px] text-[#DFC8A8]">
                    {stage.number}
                  </p>
                  <p className="font-display text-lg font-medium text-white mt-1">
                    {stage.title}
                  </p>
                  <p className="text-xs text-[#EAE7E1] mt-1 line-clamp-2">
                    {stage.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 09 COLLABORATION & 13 CONTACT (Warm Taupe & Espresso Editorial Pair) */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/18 bg-gradient-to-br from-[#3C362F] via-[#2B251F] to-[#1E1A16] p-8 sm:p-10 space-y-5 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/35">
              <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                <Users className="h-4 w-4" />
                <span>09 / {SITE_CONFIG.microcopy.collaboration}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
                Good ideas get better{' '}
                <span className="italic font-normal text-white/90">
                  when shared.
                </span>
              </h2>
              <p className="text-[#EAE7E1] leading-relaxed">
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

            <div className="rounded-2xl border border-white/18 bg-gradient-to-br from-[#2B251F] via-[#251F19] to-[#1E1A16] p-8 sm:p-10 space-y-5 flex flex-col justify-between transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-white/35">
              <div className="space-y-4">
                <p className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#DFC8A8]">
                  13 / {SITE_CONFIG.microcopy.contact}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-white">
                  Something interesting starts with a{' '}
                  <span className="italic font-normal text-white/90">
                    conversation.
                  </span>
                </h2>
                <p className="text-[#EAE7E1] leading-relaxed">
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
