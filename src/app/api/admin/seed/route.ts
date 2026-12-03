import { NextResponse } from 'next/server';
import { getAuthenticatedAdmin, recordAdminAuditLog } from '@/lib/supabase/auth';
import { createSupabaseAdminClient } from '@/lib/supabase/server';
import { revalidatePortfolioPaths } from '@/lib/cache/revalidate';
import {
  SEED_CASE_STUDIES,
  SEED_CONTACT_SETTINGS,
  SEED_EDUCATION,
  SEED_EXPERIENCE,
  SEED_INTERESTS,
  SEED_PROFILE,
  SEED_PROJECTS,
  SEED_RESEARCH,
  SEED_SERVICES,
  SEED_SITE_SETTINGS,
  SEED_SKILLS,
} from '@/data/seed';

export async function POST() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (admin.role !== 'owner') {
    return NextResponse.json(
      { error: 'Only the site owner can import starter seed data.' },
      { status: 403 }
    );
  }

  const db = createSupabaseAdminClient();
  if (!db) {
    return NextResponse.json(
      { error: 'Supabase service key not configured' },
      { status: 503 }
    );
  }

  const seededCounts: Record<string, number> = {};

  // 1. Singleton settings & profile
  await db.from('site_settings').upsert(
    {
      id: SEED_SITE_SETTINGS.id,
      site_name: SEED_SITE_SETTINGS.site_name,
      canonical_url: SEED_SITE_SETTINGS.canonical_url,
      default_seo_title: SEED_SITE_SETTINGS.default_seo_title,
      default_seo_description: SEED_SITE_SETTINGS.default_seo_description,
      allow_ai_crawlers: SEED_SITE_SETTINGS.allow_ai_crawlers,
      preloader_enabled: SEED_SITE_SETTINGS.preloader_enabled,
      status: SEED_SITE_SETTINGS.status,
    },
    { onConflict: 'id', ignoreDuplicates: true }
  );

  await db.from('contact_settings').upsert(
    {
      id: SEED_CONTACT_SETTINGS.id,
      email: SEED_CONTACT_SETTINGS.email,
      linkedin_url: SEED_CONTACT_SETTINGS.linkedin_url,
      github_url: SEED_CONTACT_SETTINGS.github_url,
      instagram_url: SEED_CONTACT_SETTINGS.instagram_url,
      instagram_handle: SEED_CONTACT_SETTINGS.instagram_handle,
      location_label: SEED_CONTACT_SETTINGS.location_label,
      availability_note: SEED_CONTACT_SETTINGS.availability_note,
      status: SEED_CONTACT_SETTINGS.status,
    },
    { onConflict: 'id', ignoreDuplicates: true }
  );

  await db.from('profile').upsert(
    {
      id: SEED_PROFILE.id,
      full_name: SEED_PROFILE.full_name,
      brand_name: SEED_PROFILE.brand_name,
      tagline: SEED_PROFILE.tagline,
      hero_headline: SEED_PROFILE.hero_headline,
      hero_support_line: SEED_PROFILE.hero_support_line,
      identity_labels: SEED_PROFILE.identity_labels,
      about_headline: SEED_PROFILE.about_headline,
      about_intro: SEED_PROFILE.about_intro,
      about_pillars: SEED_PROFILE.about_pillars,
      status: SEED_PROFILE.status,
    },
    { onConflict: 'id', ignoreDuplicates: true }
  );

  // 2. Projects
  const projRows = SEED_PROJECTS.map((p) => ({
    title: p.title,
    slug: p.slug,
    short_description: p.short_description,
    full_description: p.full_description,
    category: p.category,
    project_state: p.project_state,
    year: p.year,
    problem: p.problem,
    why_built: p.why_built,
    research_summary: p.research_summary,
    discovery: p.discovery,
    product_idea: p.product_idea,
    architecture: p.architecture,
    design_summary: p.design_summary,
    features: p.features,
    technical_implementation: p.technical_implementation,
    challenges: p.challenges,
    iterations: p.iterations,
    results: p.results,
    learnings: p.learnings,
    is_featured: p.is_featured,
    sort_order: p.sort_order,
    seo_title: p.seo_title,
    seo_description: p.seo_description,
    status: p.status,
    published_at: p.published_at,
  }));
  await db.from('projects').upsert(projRows, { onConflict: 'slug', ignoreDuplicates: true });

  // Fetch inserted project IDs by slug so project_technologies & case_studies link cleanly
  const { data: dbProjects } = await db.from('projects').select('id, slug');
  const slugToProjectId = new Map((dbProjects || []).map((p) => [p.slug, p.id]));

  const { count: techCount } = await db
    .from('project_technologies')
    .select('id', { count: 'exact', head: true });
  if (!techCount) {
    const techInserts: Array<{ project_id: string; name: string; sort_order: number }> = [];
    for (const proj of SEED_PROJECTS) {
      const pid = slugToProjectId.get(proj.slug);
      if (!pid) continue;
      proj.technologies.forEach((tech, idx) => {
        techInserts.push({ project_id: pid, name: tech, sort_order: idx + 1 });
      });
    }
    if (techInserts.length > 0) {
      await db.from('project_technologies').insert(techInserts);
      seededCounts.project_technologies = techInserts.length;
    }
  }

  // 3. Research
  const resRows = SEED_RESEARCH.map((r) => ({
    title: r.title,
    slug: r.slug,
    topic: r.topic,
    topic_slug: r.topic_slug,
    content_type: r.content_type,
    summary: r.summary,
    research_question: r.research_question,
    exploration: r.exploration,
    evidence: r.evidence,
    key_insights: r.key_insights,
    personal_thoughts: r.personal_thoughts,
    open_questions: r.open_questions,
    related_topics: r.related_topics,
    reading_time_minutes: r.reading_time_minutes,
    research_status: r.research_status,
    sort_order: r.sort_order,
    seo_title: r.seo_title,
    seo_description: r.seo_description,
    status: r.status,
    published_at: r.published_at,
  }));
  await db.from('research').upsert(resRows, { onConflict: 'slug', ignoreDuplicates: true });
  seededCounts.research = resRows.length;

  // 4. Case Studies
  const csRows = SEED_CASE_STUDIES.map((cs) => ({
    project_id: cs.project_slug ? (slugToProjectId.get(cs.project_slug) ?? null) : null,
    title: cs.title,
    slug: cs.slug,
    overview: cs.overview,
    problem: cs.problem,
    research: cs.research,
    discovery: cs.discovery,
    user_insights: cs.user_insights,
    opportunity: cs.opportunity,
    strategy: cs.strategy,
    design: cs.design,
    engineering: cs.engineering,
    testing: cs.testing,
    iterations: cs.iterations,
    deployment: cs.deployment,
    outcomes_and_learnings: cs.outcomes_and_learnings,
    decisions: cs.decisions,
    sort_order: cs.sort_order,
    seo_title: cs.seo_title,
    seo_description: cs.seo_description,
    status: cs.status,
    published_at: cs.published_at,
  }));
  await db.from('case_studies').upsert(csRows, { onConflict: 'slug', ignoreDuplicates: true });
  seededCounts.case_studies = csRows.length;

  // 5. Skills, Interests, Services
  const skillRows = SEED_SKILLS.map((s) => ({
    name: s.name,
    slug: s.slug,
    category: s.category,
    description: s.description,
    experience_note: s.experience_note,
    related_skills: s.related_skills,
    project_examples: s.project_examples,
    sort_order: s.sort_order,
    status: s.status,
  }));
  await db.from('skills').upsert(skillRows, { onConflict: 'slug', ignoreDuplicates: true });
  seededCounts.skills = skillRows.length;

  const interestRows = SEED_INTERESTS.map((i) => ({
    name: i.name,
    slug: i.slug,
    universe_theme: i.universe_theme,
    why_it_interests_me: i.why_it_interests_me,
    current_exploration: i.current_exploration,
    open_questions: i.open_questions,
    related_project_slugs: i.related_project_slugs,
    related_research_topics: i.related_research_topics,
    accent_color: '#DFC8A8',
    sort_order: i.sort_order,
    status: i.status,
  }));
  await db.from('interests').upsert(interestRows, { onConflict: 'slug', ignoreDuplicates: true });
  seededCounts.interests = interestRows.length;

  const serviceRows = SEED_SERVICES.map((srv) => ({
    title: srv.title,
    slug: srv.slug,
    summary: srv.summary,
    deliverables: srv.deliverables,
    checkpoint_label: srv.checkpoint_label,
    sort_order: srv.sort_order,
    status: srv.status,
  }));
  await db.from('services').upsert(serviceRows, { onConflict: 'slug', ignoreDuplicates: true });
  seededCounts.services = serviceRows.length;

  // 6. Experience & Education (only if empty)
  const { count: expCount } = await db
    .from('experience')
    .select('id', { count: 'exact', head: true });
  if (!expCount) {
    await db.from('experience').insert(
      SEED_EXPERIENCE.map((e) => ({
        company: e.company,
        role: e.role,
        employment_type: e.employment_type,
        location: e.location,
        start_date: e.start_date,
        end_date: e.end_date,
        duration_label: e.duration_label,
        one_liner: e.one_liner,
        description: e.description,
        responsibilities: e.responsibilities,
        projects_worked: e.projects_worked,
        learnings: e.learnings,
        skills: e.skills,
        sort_order: e.sort_order,
        status: e.status,
      }))
    );
    seededCounts.experience = SEED_EXPERIENCE.length;
  }

  const { count: eduCount } = await db
    .from('education')
    .select('id', { count: 'exact', head: true });
  if (!eduCount) {
    await db.from('education').insert(
      SEED_EDUCATION.map((ed) => ({
        level: ed.level,
        degree_title: ed.degree_title,
        institution: ed.institution,
        university_or_board: ed.university_or_board,
        score_label: ed.score_label,
        duration: ed.duration,
        coursework: ed.coursework,
        notes: ed.notes,
        sort_order: ed.sort_order,
        status: ed.status,
      }))
    );
    seededCounts.education = SEED_EDUCATION.length;
  }

  for (const t of [
    'profile',
    'projects',
    'research',
    'case_studies',
    'skills',
    'interests',
    'services',
    'experience',
    'education',
  ]) {
    revalidatePortfolioPaths(t);
  }

  await recordAdminAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: 'seed_starter_data',
    targetTable: 'all_cms_tables',
    summary: `Synced missing starter CMS data (${Object.keys(seededCounts).join(', ')})`,
  });

  return NextResponse.json({ ok: true, seededCounts });
}
