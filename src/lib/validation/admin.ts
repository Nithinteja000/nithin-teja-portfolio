import { z } from 'zod';
import { sanitizePlainText } from '@/lib/validation/forms';

export const ADMIN_MANAGED_TABLES = [
  'profile',
  'projects',
  'research',
  'case_studies',
  'experience',
  'education',
  'skills',
  'interests',
  'services',
  'contact_settings',
  'site_settings',
] as const;

export type AdminManagedTable = (typeof ADMIN_MANAGED_TABLES)[number];

const PUBLISH_STATUS = z.enum([
  'draft',
  'published',
  'unpublished',
  'scheduled',
]);

const PROJECT_STATE = z.enum([
  'LIVE',
  'COMPLETED',
  'BUILDING',
  'EXPERIMENT',
  'CONCEPT',
]);

const SKILL_CATEGORY = z.enum([
  'Product',
  'Research',
  'Design',
  'Technology',
  'Execution',
]);

const optionalText = (max = 4000) =>
  z
    .union([z.string(), z.null(), z.undefined()])
    .transform((v) => {
      if (v === null || v === undefined) return null;
      const cleaned = sanitizePlainText(v);
      return cleaned.length > 0 ? cleaned : null;
    })
    .pipe(z.string().max(max).nullable())
    .optional();

const requiredText = (label: string, min = 1, max = 4000) =>
  z
    .string()
    .transform(sanitizePlainText)
    .pipe(
      z
        .string()
        .min(min, `${label} must be at least ${min} characters.`)
        .max(max, `${label} must be under ${max} characters.`)
    );

const slugField = z
  .string()
  .transform((v) =>
    v
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
  )
  .pipe(
    z
      .string()
      .min(2, 'Slug must contain at least 2 characters.')
      .max(120, 'Slug is too long.')
      .regex(/^[a-z0-9-]+$/, 'Slug may only contain lowercase letters, numbers, and hyphens.')
  );

const optionalSafeUrl = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((v) => {
    if (v === null || v === undefined) return null;
    const trimmed = v.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (v) =>
      v === null ||
      v.startsWith('/') ||
      /^https?:\/\/.+/i.test(v),
    'URL must start with https://, http://, or /'
  )
  .optional();

const stringArrayField = z
  .union([z.array(z.string()), z.string(), z.undefined(), z.null()])
  .transform((v) => {
    if (!v) return [] as string[];
    const list = Array.isArray(v) ? v : v.split(',');
    return list.map((item) => sanitizePlainText(item)).filter(Boolean);
  });

const seoFields = {
  seo_title: optionalText(180),
  seo_description: optionalText(400),
  canonical_override: optionalSafeUrl,
  og_image_url: optionalSafeUrl,
  noindex: z.boolean().optional(),
  sort_order: z.coerce.number().int().min(0).max(9999).optional(),
  status: PUBLISH_STATUS.optional(),
};

const CREATE_SCHEMAS: Record<AdminManagedTable, z.ZodType<Record<string, unknown>>> = {
  profile: z.object({
    full_name: requiredText('Full Name', 2, 120),
    brand_name: requiredText('Brand Name', 2, 120),
    tagline: requiredText('Tagline', 3, 240),
    hero_headline: requiredText('Hero Headline', 3, 240),
    hero_support_line: requiredText('Hero Support Line', 5, 500),
    identity_labels: stringArrayField.optional(),
    about_headline: requiredText('About Headline', 3, 240),
    about_intro: requiredText('About Intro', 10, 2000),
    avatar_url: optionalSafeUrl,
    resume_url: optionalSafeUrl,
    resume_filename: optionalText(200),
    status: PUBLISH_STATUS.default('published'),
  }),
  projects: z.object({
    title: requiredText('Project Title', 2, 160),
    slug: slugField,
    short_description: requiredText('One-Liner Summary', 5, 500),
    full_description: requiredText('Full Overview', 10, 4000),
    category: requiredText('Category', 2, 120),
    project_state: PROJECT_STATE.default('LIVE'),
    year: z.coerce.number().int().min(2015).max(2040).nullable().optional(),
    thumbnail_url: optionalSafeUrl,
    thumbnail_alt: optionalText(240),
    hero_image_url: optionalSafeUrl,
    hero_image_alt: optionalText(240),
    video_url: optionalSafeUrl,
    problem: optionalText(4000),
    why_built: optionalText(4000),
    research_summary: optionalText(4000),
    discovery: optionalText(4000),
    product_idea: optionalText(4000),
    architecture: optionalText(4000),
    design_summary: optionalText(4000),
    technical_implementation: optionalText(4000),
    challenges: optionalText(4000),
    iterations: optionalText(4000),
    results: optionalText(4000),
    learnings: optionalText(4000),
    live_url: optionalSafeUrl,
    github_url: optionalSafeUrl,
    is_featured: z.boolean().default(false),
    ...seoFields,
  }),
  research: z.object({
    title: requiredText('Title', 3, 200),
    slug: slugField,
    topic: requiredText('Topic', 2, 120),
    topic_slug: slugField,
    content_type: optionalText(60),
    cover_image_url: optionalSafeUrl,
    cover_image_alt: optionalText(240),
    summary: requiredText('Summary', 10, 2000),
    research_question: requiredText('Core Research Question', 5, 1000),
    exploration: optionalText(8000),
    evidence: optionalText(8000),
    personal_thoughts: optionalText(4000),
    related_topics: stringArrayField.optional(),
    reading_time_minutes: z.coerce.number().int().min(1).max(120).optional(),
    research_status: optionalText(80),
    ...seoFields,
  }),
  case_studies: z.object({
    title: requiredText('Title', 3, 200),
    slug: slugField,
    overview: requiredText('Overview', 10, 4000),
    problem: requiredText('Problem', 10, 4000),
    research: optionalText(6000),
    discovery: optionalText(6000),
    user_insights: optionalText(6000),
    opportunity: optionalText(6000),
    strategy: optionalText(6000),
    design: optionalText(6000),
    engineering: optionalText(6000),
    testing: optionalText(6000),
    iterations: optionalText(6000),
    deployment: optionalText(6000),
    outcomes_and_learnings: optionalText(6000),
    cover_image_url: optionalSafeUrl,
    cover_image_alt: optionalText(240),
    video_url: optionalSafeUrl,
    ...seoFields,
  }),
  experience: z.object({
    company: requiredText('Company', 2, 160),
    role: requiredText('Role', 2, 160),
    employment_type: optionalText(80),
    location: requiredText('Location', 2, 120),
    start_date: requiredText('Start Date', 2, 60),
    end_date: requiredText('End Date', 2, 60),
    duration_label: requiredText('Duration Label', 2, 120),
    one_liner: requiredText('One-liner', 5, 600),
    description: requiredText('Description', 10, 4000),
    skills: stringArrayField.optional(),
    sort_order: z.coerce.number().int().min(0).max(9999).optional(),
    status: PUBLISH_STATUS.default('published'),
  }),
  education: z.object({
    level: requiredText('Level', 2, 80),
    degree_title: requiredText('Degree Title', 2, 200),
    institution: optionalText(200),
    university_or_board: optionalText(200),
    score_label: requiredText('Score', 1, 80),
    duration: optionalText(80),
    notes: optionalText(2000),
    sort_order: z.coerce.number().int().min(0).max(9999).optional(),
    status: PUBLISH_STATUS.default('published'),
  }),
  skills: z.object({
    name: requiredText('Skill Name', 2, 120),
    slug: slugField,
    category: SKILL_CATEGORY.default('Product'),
    description: requiredText('Description', 5, 2000),
    experience_note: requiredText('Experience Note', 3, 1000),
    related_skills: stringArrayField.optional(),
    project_examples: stringArrayField.optional(),
    sort_order: z.coerce.number().int().min(0).max(9999).optional(),
    status: PUBLISH_STATUS.default('published'),
  }),
  interests: z.object({
    name: requiredText('Interest Name', 2, 120),
    slug: slugField,
    universe_theme: requiredText('Universe Theme', 2, 160),
    why_it_interests_me: requiredText('Why It Interests Me', 5, 2000),
    current_exploration: requiredText('Current Exploration', 5, 3000),
    related_project_slugs: stringArrayField.optional(),
    related_research_topics: stringArrayField.optional(),
    accent_color: optionalText(24),
    sort_order: z.coerce.number().int().min(0).max(9999).optional(),
    status: PUBLISH_STATUS.default('published'),
  }),
  services: z.object({
    title: requiredText('Service Title', 2, 160),
    slug: slugField,
    checkpoint_label: requiredText('Checkpoint Label', 2, 120),
    summary: requiredText('Summary', 5, 2000),
    sort_order: z.coerce.number().int().min(0).max(9999).optional(),
    status: PUBLISH_STATUS.default('published'),
  }),
  contact_settings: z.object({
    email: z.string().trim().email('Invalid email address.').max(180),
    linkedin_url: requiredText('LinkedIn URL', 5, 400),
    github_url: requiredText('GitHub URL', 5, 400),
    instagram_url: requiredText('Instagram URL', 5, 400),
    instagram_handle: requiredText('Instagram Handle', 2, 120),
    location_label: requiredText('Location', 2, 160),
    availability_note: requiredText('Availability Note', 5, 600),
    resume_url: optionalSafeUrl,
    status: PUBLISH_STATUS.default('published'),
  }),
  site_settings: z.object({
    site_name: requiredText('Site Name', 2, 120),
    canonical_url: requiredText('Canonical URL', 8, 240),
    default_seo_title: requiredText('Default SEO Title', 5, 180),
    default_seo_description: requiredText('Default SEO Description', 10, 400),
    default_og_image_url: optionalSafeUrl,
    allow_ai_crawlers: z.boolean().default(true),
    preloader_enabled: z.boolean().default(true),
    status: PUBLISH_STATUS.default('published'),
  }),
};

const UPDATE_SCHEMAS: Record<AdminManagedTable, z.ZodType<Record<string, unknown>>> = {
  profile: (CREATE_SCHEMAS.profile as z.ZodObject<z.ZodRawShape>).partial(),
  projects: (CREATE_SCHEMAS.projects as z.ZodObject<z.ZodRawShape>).partial(),
  research: (CREATE_SCHEMAS.research as z.ZodObject<z.ZodRawShape>).partial(),
  case_studies: (CREATE_SCHEMAS.case_studies as z.ZodObject<z.ZodRawShape>).partial(),
  experience: (CREATE_SCHEMAS.experience as z.ZodObject<z.ZodRawShape>).partial(),
  education: (CREATE_SCHEMAS.education as z.ZodObject<z.ZodRawShape>).partial(),
  skills: (CREATE_SCHEMAS.skills as z.ZodObject<z.ZodRawShape>).partial(),
  interests: (CREATE_SCHEMAS.interests as z.ZodObject<z.ZodRawShape>).partial(),
  services: (CREATE_SCHEMAS.services as z.ZodObject<z.ZodRawShape>).partial(),
  contact_settings: (CREATE_SCHEMAS.contact_settings as z.ZodObject<z.ZodRawShape>).partial(),
  site_settings: (CREATE_SCHEMAS.site_settings as z.ZodObject<z.ZodRawShape>).partial(),
};

const READONLY_SYSTEM_KEYS = new Set([
  'id',
  'created_at',
  'updated_at',
  'filter_group',
  'technologies',
  'project_slug',
  'sources',
]);

export function validateAdminContentPayload(
  table: AdminManagedTable,
  rawPayload: Record<string, unknown>,
  mode: 'create' | 'update'
):
  | { success: true; data: Record<string, unknown> }
  | { success: false; error: string } {
  const cleanedInput: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(rawPayload)) {
    if (!READONLY_SYSTEM_KEYS.has(key)) {
      cleanedInput[key] = value;
    }
  }

  const schema = mode === 'create' ? CREATE_SCHEMAS[table] : UPDATE_SCHEMAS[table];
  const parsed = schema.safeParse(cleanedInput);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      success: false,
      error: firstIssue?.message || 'Invalid CMS payload.',
    };
  }

  const sanitized: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(parsed.data)) {
    if (v !== undefined) {
      sanitized[k] = v;
    }
  }

  if (
    sanitized.status === 'published' &&
    (table === 'projects' || table === 'research' || table === 'case_studies') &&
    !rawPayload.published_at
  ) {
    sanitized.published_at = new Date().toISOString();
  }

  return { success: true, data: sanitized };
}
