export type PublishStatus = 'draft' | 'published' | 'unpublished' | 'scheduled';
export type SubmissionStatus = 'new' | 'reviewed' | 'contacted' | 'closed';
export type ProjectState = 'LIVE' | 'COMPLETED' | 'BUILDING' | 'EXPERIMENT' | 'CONCEPT';
export type SkillCategory = 'Product' | 'Research' | 'Design' | 'Technology' | 'Execution';

export interface AboutPillar {
  key: 'curiosity' | 'product-thinking' | 'building' | 'exploration';
  title: string;
  label: string;
  description: string;
}

export interface ProfileData {
  id: string;
  full_name: string;
  brand_name: string;
  tagline: string;
  hero_headline: string;
  hero_support_line: string;
  identity_labels: string[];
  about_headline: string;
  about_intro: string;
  about_pillars: AboutPillar[];
  avatar_url: string | null;
  resume_url: string | null;
  resume_filename: string | null;
  status: PublishStatus;
  updated_at: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string;
  filter_group: 'AI' | 'Development' | 'Product' | 'Research' | 'Experiments';
  project_state: ProjectState;
  year: number | null;
  thumbnail_url: string | null;
  thumbnail_alt: string | null;
  hero_image_url: string | null;
  hero_image_alt: string | null;
  video_url: string | null;
  technologies: string[];
  problem: string | null;
  why_built: string | null;
  research_summary: string | null;
  discovery: string | null;
  product_idea: string | null;
  architecture: string | null;
  design_summary: string | null;
  features: string[];
  technical_implementation: string | null;
  challenges: string | null;
  iterations: string | null;
  results: string | null;
  learnings: string | null;
  live_url: string | null;
  github_url: string | null;
  is_featured: boolean;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  canonical_override: string | null;
  og_image_url: string | null;
  noindex: boolean;
  status: PublishStatus;
  published_at: string | null;
  updated_at: string;
}

export interface CaseStudyDecision {
  title: string;
  tradeoff: string;
  outcome: string;
}

export interface CaseStudyItem {
  id: string;
  project_id: string | null;
  project_slug: string | null;
  title: string;
  slug: string;
  overview: string;
  problem: string;
  research: string | null;
  discovery: string | null;
  user_insights: string | null;
  opportunity: string | null;
  strategy: string | null;
  design: string | null;
  engineering: string | null;
  testing: string | null;
  iterations: string | null;
  deployment: string | null;
  outcomes_and_learnings: string | null;
  decisions: CaseStudyDecision[];
  cover_image_url: string | null;
  cover_image_alt: string | null;
  video_url: string | null;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  canonical_override: string | null;
  og_image_url: string | null;
  noindex: boolean;
  status: PublishStatus;
  published_at: string | null;
  updated_at: string;
}

export interface ResearchSource {
  id: string;
  title: string;
  url: string | null;
  author: string | null;
  year: string | null;
}

export interface ResearchItem {
  id: string;
  title: string;
  slug: string;
  topic: string;
  topic_slug: string;
  content_type: string;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  summary: string;
  research_question: string;
  exploration: string | null;
  evidence: string | null;
  key_insights: string[];
  personal_thoughts: string | null;
  open_questions: string[];
  related_topics: string[];
  sources: ResearchSource[];
  reading_time_minutes: number;
  research_status: string;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  canonical_override: string | null;
  og_image_url: string | null;
  noindex: boolean;
  status: PublishStatus;
  published_at: string | null;
  updated_at: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  company_logo_url: string | null;
  role: string;
  employment_type: string;
  location: string;
  start_date: string;
  end_date: string;
  duration_label: string;
  one_liner: string;
  description: string;
  responsibilities: string[];
  projects_worked: string[];
  learnings: string[];
  skills: string[];
  sort_order: number;
  status: PublishStatus;
  updated_at: string;
}

export interface EducationItem {
  id: string;
  level: string;
  degree_title: string;
  institution: string | null;
  university_or_board: string | null;
  score_label: string;
  duration: string | null;
  coursework: string[];
  notes: string | null;
  sort_order: number;
  status: PublishStatus;
  updated_at: string;
}

export interface SkillItem {
  id: string;
  name: string;
  slug: string;
  category: SkillCategory;
  description: string;
  experience_note: string;
  related_skills: string[];
  project_examples: string[];
  sort_order: number;
  status: PublishStatus;
}

export interface InterestItem {
  id: string;
  name: string;
  slug: string;
  universe_theme: string;
  why_it_interests_me: string;
  current_exploration: string;
  open_questions: string[];
  related_project_slugs: string[];
  related_research_topics: string[];
  accent_color: string;
  sort_order: number;
  status: PublishStatus;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  deliverables: string[];
  checkpoint_label: string;
  sort_order: number;
  status: PublishStatus;
}

export interface ContactSettings {
  id: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  instagram_url: string;
  instagram_handle: string;
  location_label: string;
  availability_note: string;
  resume_url: string | null;
  status: PublishStatus;
}

export interface SiteSettings {
  id: string;
  site_name: string;
  canonical_url: string;
  default_seo_title: string;
  default_seo_description: string;
  default_og_image_url: string | null;
  allow_ai_crawlers: boolean;
  preloader_enabled: boolean;
  status: PublishStatus;
}

export interface CollaborationSubmission {
  id: string;
  name: string;
  email: string;
  profession_background: string;
  building_interest: string;
  message: string | null;
  submission_status: SubmissionStatus;
  admin_notes: string | null;
  created_at: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  inquiry_type: string | null;
  submission_status: SubmissionStatus;
  admin_notes: string | null;
  created_at: string;
}

export interface AdminAuditLog {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  target_table: string;
  target_id: string | null;
  summary: string;
  created_at: string;
}

export interface EmailDeliveryLog {
  id: string;
  submission_type: 'contact' | 'collaboration';
  submission_id: string;
  provider: string;
  provider_message_id: string | null;
  recipient: string;
  delivery_status: 'queued' | 'sent' | 'delivered' | 'failed';
  retry_count: number;
  last_error: string | null;
  created_at: string;
  updated_at: string;
}
