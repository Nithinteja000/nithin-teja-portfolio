import { cache } from 'react';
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
import {
  createSupabasePublicClient,
  isSupabaseServerConfigured,
} from '@/lib/supabase/server';
import type {
  CaseStudyItem,
  ContactSettings,
  EducationItem,
  ExperienceItem,
  InterestItem,
  ProfileData,
  ProjectItem,
  ResearchItem,
  ServiceItem,
  SiteSettings,
  SkillItem,
} from '@/types/database';

function inferFilterGroup(category: string): ProjectItem['filter_group'] {
  const lower = category.toLowerCase();
  if (lower.includes('ai') || lower.includes('llm')) return 'AI';
  if (lower.includes('research')) return 'Research';
  if (lower.includes('experiment')) return 'Experiments';
  if (lower.includes('product')) return 'Product';
  return 'Development';
}

export const getPublishedProfile = cache(async (): Promise<ProfileData> => {
  if (!isSupabaseServerConfigured()) return SEED_PROFILE;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_PROFILE;
    const { data, error } = await supabase
      .from('profile')
      .select('*')
      .eq('status', 'published')
      .limit(1)
      .maybeSingle();
    if (error || !data) return SEED_PROFILE;
    return {
      ...SEED_PROFILE,
      ...data,
      about_pillars: Array.isArray(data.about_pillars)
        ? data.about_pillars
        : SEED_PROFILE.about_pillars,
    };
  } catch {
    return SEED_PROFILE;
  }
});

export const getPublishedProjects = cache(async (): Promise<ProjectItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_PROJECTS;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_PROJECTS;
    const { data, error } = await supabase
      .from('projects')
      .select('*, project_technologies(name, sort_order)')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_PROJECTS;

    return data.map((row) => {
      const techs = Array.isArray(row.project_technologies)
        ? [...row.project_technologies]
            .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            .map((t) => t.name)
        : [];
      return {
        ...row,
        filter_group: inferFilterGroup(row.category || ''),
        technologies: techs,
        features: Array.isArray(row.features) ? row.features : [],
      } as ProjectItem;
    });
  } catch {
    return SEED_PROJECTS;
  }
});

export const getPublishedProjectBySlug = cache(
  async (slug: string): Promise<ProjectItem | null> => {
    const projects = await getPublishedProjects();
    return projects.find((p) => p.slug === slug) ?? null;
  }
);

export const getPublishedResearch = cache(async (): Promise<ResearchItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_RESEARCH;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_RESEARCH;
    const { data, error } = await supabase
      .from('research')
      .select('*, research_sources(*)')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_RESEARCH;

    return data.map((row) => ({
      ...row,
      key_insights: Array.isArray(row.key_insights) ? row.key_insights : [],
      open_questions: Array.isArray(row.open_questions) ? row.open_questions : [],
      related_topics: Array.isArray(row.related_topics) ? row.related_topics : [],
      sources: Array.isArray(row.research_sources) ? row.research_sources : [],
    })) as ResearchItem[];
  } catch {
    return SEED_RESEARCH;
  }
});

export const getPublishedResearchBySlug = cache(
  async (slug: string): Promise<ResearchItem | null> => {
    const items = await getPublishedResearch();
    return items.find((r) => r.slug === slug) ?? null;
  }
);

export const getPublishedCaseStudies = cache(async (): Promise<CaseStudyItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_CASE_STUDIES;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_CASE_STUDIES;
    const { data, error } = await supabase
      .from('case_studies')
      .select('*, projects(slug)')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_CASE_STUDIES;

    return data.map((row) => ({
      ...row,
      project_slug:
        row.projects && typeof row.projects === 'object' && 'slug' in row.projects
          ? String((row.projects as { slug: string }).slug)
          : null,
      decisions: Array.isArray(row.decisions) ? row.decisions : [],
    })) as CaseStudyItem[];
  } catch {
    return SEED_CASE_STUDIES;
  }
});

export const getPublishedCaseStudyBySlug = cache(
  async (slug: string): Promise<CaseStudyItem | null> => {
    const list = await getPublishedCaseStudies();
    return list.find((c) => c.slug === slug) ?? null;
  }
);

export const getPublishedExperience = cache(async (): Promise<ExperienceItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_EXPERIENCE;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_EXPERIENCE;
    const { data, error } = await supabase
      .from('experience')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_EXPERIENCE;
    return data as ExperienceItem[];
  } catch {
    return SEED_EXPERIENCE;
  }
});

export const getPublishedEducation = cache(async (): Promise<EducationItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_EDUCATION;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_EDUCATION;
    const { data, error } = await supabase
      .from('education')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_EDUCATION;
    return data as EducationItem[];
  } catch {
    return SEED_EDUCATION;
  }
});

export const getPublishedSkills = cache(async (): Promise<SkillItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_SKILLS;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_SKILLS;
    const { data, error } = await supabase
      .from('skills')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_SKILLS;
    return data as SkillItem[];
  } catch {
    return SEED_SKILLS;
  }
});

export const getPublishedInterests = cache(async (): Promise<InterestItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_INTERESTS;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_INTERESTS;
    const { data, error } = await supabase
      .from('interests')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_INTERESTS;
    return data as InterestItem[];
  } catch {
    return SEED_INTERESTS;
  }
});

export const getPublishedServices = cache(async (): Promise<ServiceItem[]> => {
  if (!isSupabaseServerConfigured()) return SEED_SERVICES;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_SERVICES;
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .eq('status', 'published')
      .order('sort_order', { ascending: true });
    if (error || !data || data.length === 0) return SEED_SERVICES;
    return data as ServiceItem[];
  } catch {
    return SEED_SERVICES;
  }
});

export const getContactSettings = cache(async (): Promise<ContactSettings> => {
  if (!isSupabaseServerConfigured()) return SEED_CONTACT_SETTINGS;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_CONTACT_SETTINGS;
    const { data, error } = await supabase
      .from('contact_settings')
      .select('*')
      .eq('status', 'published')
      .limit(1)
      .maybeSingle();
    if (error || !data) return SEED_CONTACT_SETTINGS;
    return data as ContactSettings;
  } catch {
    return SEED_CONTACT_SETTINGS;
  }
});

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  if (!isSupabaseServerConfigured()) return SEED_SITE_SETTINGS;
  try {
    const supabase = createSupabasePublicClient();
    if (!supabase) return SEED_SITE_SETTINGS;
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('status', 'published')
      .limit(1)
      .maybeSingle();
    if (error || !data) return SEED_SITE_SETTINGS;
    return data as SiteSettings;
  } catch {
    return SEED_SITE_SETTINGS;
  }
});
