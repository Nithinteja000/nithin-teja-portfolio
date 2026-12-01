-- NITHIN TEJA® Portfolio — Master Database Schema (PRD §16, §17, §20, §38)
-- Version: 001_initial_schema
-- Safe, tracked migration with Row-Level Security on every table.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Shared publish status enum
DO $$ BEGIN
  CREATE TYPE publish_status AS ENUM ('draft', 'published', 'unpublished', 'scheduled');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE submission_status AS ENUM ('new', 'reviewed', 'contacted', 'closed');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE project_status AS ENUM ('LIVE', 'COMPLETED', 'BUILDING', 'EXPERIMENT', 'CONCEPT');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- Timestamp auto-update trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 1. Admin profiles (links Supabase Auth users to CMS permissions)
CREATE TABLE IF NOT EXISTS admin_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT 'Nithin Teja',
  role TEXT NOT NULL DEFAULT 'owner' CHECK (role IN ('owner', 'editor')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Security helper for RLS
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM admin_profiles
    WHERE id = auth.uid() AND is_active = TRUE
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- 2. Profile (About & Hero bio)
CREATE TABLE IF NOT EXISTS profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL DEFAULT 'Nithin Teja',
  brand_name TEXT NOT NULL DEFAULT 'NITHIN TEJA®',
  tagline TEXT NOT NULL DEFAULT 'I turn ideas into experiences.',
  hero_headline TEXT NOT NULL DEFAULT 'I TURN IDEAS INTO EXPERIENCES.',
  hero_support_line TEXT NOT NULL,
  identity_labels TEXT[] NOT NULL DEFAULT ARRAY['PRODUCT THINKER', 'BUILDER', 'AI EXPLORER', 'CREATIVE TECHNOLOGIST'],
  about_headline TEXT NOT NULL DEFAULT 'A CURIOUS MIND. AN ENDLESS BUILD.',
  about_intro TEXT NOT NULL,
  about_pillars JSONB NOT NULL DEFAULT '[]'::jsonb,
  avatar_url TEXT,
  resume_url TEXT,
  resume_filename TEXT,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Projects
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  category TEXT NOT NULL,
  project_state project_status NOT NULL DEFAULT 'LIVE',
  year INTEGER,
  thumbnail_url TEXT,
  thumbnail_alt TEXT,
  hero_image_url TEXT,
  hero_image_alt TEXT,
  video_url TEXT,
  problem TEXT,
  why_built TEXT,
  research_summary TEXT,
  discovery TEXT,
  product_idea TEXT,
  architecture TEXT,
  design_summary TEXT,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  technical_implementation TEXT,
  challenges TEXT,
  iterations TEXT,
  results TEXT,
  learnings TEXT,
  live_url TEXT,
  github_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT,
  canonical_override TEXT,
  og_image_url TEXT,
  noindex BOOLEAN NOT NULL DEFAULT FALSE,
  status publish_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Project media
CREATE TABLE IF NOT EXISTS project_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'diagram')),
  url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  caption TEXT,
  width INTEGER,
  height INTEGER,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Project technologies
CREATE TABLE IF NOT EXISTS project_technologies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Case studies (12-stage product journey narratives)
CREATE TABLE IF NOT EXISTS case_studies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  overview TEXT NOT NULL,
  problem TEXT NOT NULL,
  research TEXT,
  discovery TEXT,
  user_insights TEXT,
  opportunity TEXT,
  strategy TEXT,
  design TEXT,
  engineering TEXT,
  testing TEXT,
  iterations TEXT,
  deployment TEXT,
  outcomes_and_learnings TEXT,
  decisions JSONB NOT NULL DEFAULT '[]'::jsonb,
  cover_image_url TEXT,
  cover_image_alt TEXT,
  video_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT,
  canonical_override TEXT,
  og_image_url TEXT,
  noindex BOOLEAN NOT NULL DEFAULT FALSE,
  status publish_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Research & Exploration
CREATE TABLE IF NOT EXISTS research (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  topic TEXT NOT NULL,
  topic_slug TEXT NOT NULL,
  content_type TEXT NOT NULL DEFAULT 'research_note',
  cover_image_url TEXT,
  cover_image_alt TEXT,
  summary TEXT NOT NULL,
  research_question TEXT NOT NULL,
  exploration TEXT,
  evidence TEXT,
  key_insights JSONB NOT NULL DEFAULT '[]'::jsonb,
  personal_thoughts TEXT,
  open_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_topics TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  reading_time_minutes INTEGER NOT NULL DEFAULT 5,
  research_status TEXT NOT NULL DEFAULT 'Active Exploration',
  sort_order INTEGER NOT NULL DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT,
  canonical_override TEXT,
  og_image_url TEXT,
  noindex BOOLEAN NOT NULL DEFAULT FALSE,
  status publish_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Research sources
CREATE TABLE IF NOT EXISTS research_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  research_id UUID NOT NULL REFERENCES research(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT,
  author TEXT,
  year TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Experience
CREATE TABLE IF NOT EXISTS experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company TEXT NOT NULL,
  company_logo_url TEXT,
  role TEXT NOT NULL,
  employment_type TEXT NOT NULL DEFAULT 'Internship',
  location TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL DEFAULT 'Present',
  duration_label TEXT NOT NULL,
  one_liner TEXT NOT NULL,
  description TEXT NOT NULL,
  responsibilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  projects_worked JSONB NOT NULL DEFAULT '[]'::jsonb,
  learnings JSONB NOT NULL DEFAULT '[]'::jsonb,
  skills TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Education
CREATE TABLE IF NOT EXISTS education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level TEXT NOT NULL,
  degree_title TEXT NOT NULL,
  institution TEXT,
  university_or_board TEXT,
  score_label TEXT NOT NULL,
  duration TEXT,
  coursework TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  notes TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Skills
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN ('Product', 'Research', 'Design', 'Technology', 'Execution')),
  description TEXT NOT NULL,
  experience_note TEXT NOT NULL,
  related_skills TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  project_examples TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Interests & Multiverse
CREATE TABLE IF NOT EXISTS interests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  universe_theme TEXT NOT NULL,
  why_it_interests_me TEXT NOT NULL,
  current_exploration TEXT NOT NULL,
  open_questions JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_project_slugs TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  related_research_topics TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  accent_color TEXT NOT NULL DEFAULT '#00D9FF',
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Services
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  checkpoint_label TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 14. Collaboration submissions
CREATE TABLE IF NOT EXISTS collaboration_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  profession_background TEXT NOT NULL,
  building_interest TEXT NOT NULL,
  message TEXT,
  submission_status submission_status NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Contact submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  inquiry_type TEXT,
  submission_status submission_status NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 16. Contact settings
CREATE TABLE IF NOT EXISTS contact_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL DEFAULT 'iamnithinteja000@gmail.com',
  linkedin_url TEXT NOT NULL DEFAULT 'https://www.linkedin.com/in/ankam-nithin-teja-646116325/',
  github_url TEXT NOT NULL DEFAULT 'https://github.com/Nithinteja000',
  instagram_url TEXT NOT NULL DEFAULT 'https://www.instagram.com/iamnithinteja000/',
  instagram_handle TEXT NOT NULL DEFAULT 'iamnithinteja000',
  location_label TEXT NOT NULL DEFAULT 'Hyderabad, India',
  availability_note TEXT NOT NULL DEFAULT 'Open to interesting ideas, ambitious projects, new opportunities, and collaborations.',
  resume_url TEXT,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 17. Site settings
CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_name TEXT NOT NULL DEFAULT 'NITHIN TEJA®',
  canonical_url TEXT NOT NULL DEFAULT 'https://nithinteja.in',
  default_seo_title TEXT NOT NULL DEFAULT 'Nithin Teja | Product Builder, AI Explorer & Technology Enthusiast',
  default_seo_description TEXT NOT NULL DEFAULT 'Explore Nithin Teja''s portfolio featuring AI projects, product development, technology experiments, research, product thinking and creative digital experiences.',
  default_og_image_url TEXT,
  allow_ai_crawlers BOOLEAN NOT NULL DEFAULT TRUE,
  preloader_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 18. Media assets (Media CMS + Resume PDF metadata)
CREATE TABLE IF NOT EXISTS media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  bucket TEXT NOT NULL DEFAULT 'portfolio-media',
  file_path TEXT NOT NULL UNIQUE,
  public_url TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  asset_kind TEXT NOT NULL DEFAULT 'image' CHECK (asset_kind IN ('image', 'video', 'document', 'resume')),
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Admin Audit Log (Part F §38.3 — read-only to ordinary admins)
CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  actor_email TEXT,
  action TEXT NOT NULL,
  target_table TEXT NOT NULL,
  target_id TEXT,
  summary TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 20. Email Delivery Monitoring (Part F §38.4)
CREATE TABLE IF NOT EXISTS email_delivery_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_type TEXT NOT NULL CHECK (submission_type IN ('contact', 'collaboration')),
  submission_id UUID NOT NULL,
  provider TEXT NOT NULL DEFAULT 'resend',
  provider_message_id TEXT,
  recipient TEXT NOT NULL,
  delivery_status TEXT NOT NULL DEFAULT 'queued' CHECK (delivery_status IN ('queued', 'sent', 'delivered', 'failed')),
  retry_count INTEGER NOT NULL DEFAULT 0,
  last_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance indexes
CREATE INDEX IF NOT EXISTS idx_projects_status_sort ON projects(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_case_studies_status_sort ON case_studies(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_research_status_topic ON research(status, topic_slug, sort_order);
CREATE INDEX IF NOT EXISTS idx_experience_status_sort ON experience(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_education_status_sort ON education(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_skills_status_cat ON skills(status, category, sort_order);
CREATE INDEX IF NOT EXISTS idx_interests_status_sort ON interests(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_services_status_sort ON services(status, sort_order);
CREATE INDEX IF NOT EXISTS idx_collab_status_created ON collaboration_submissions(submission_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_status_created ON contact_submissions(submission_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON admin_audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_email_logs_submission ON email_delivery_logs(submission_type, submission_id);

-- Updated_at triggers
DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'admin_profiles', 'profile', 'projects', 'project_media', 'project_technologies',
    'case_studies', 'research', 'research_sources', 'experience', 'education',
    'skills', 'interests', 'services', 'collaboration_submissions', 'contact_submissions',
    'contact_settings', 'site_settings', 'media_assets', 'email_delivery_logs'
  ] LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON %I;', t, t);
    EXECUTE format('CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION set_updated_at();', t, t);
  END LOOP;
END $$;

-- Enable Row-Level Security on EVERY table
ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_technologies ENABLE ROW LEVEL SECURITY;
ALTER TABLE case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE research ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE interests ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE collaboration_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_delivery_logs ENABLE ROW LEVEL SECURITY;

-- Public read policies (published content only)
CREATE POLICY "Public read published profile" ON profile FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published projects" ON projects FOR SELECT USING (status = 'published');
CREATE POLICY "Public read media for published projects" ON project_media FOR SELECT
  USING (EXISTS (SELECT 1 FROM projects WHERE projects.id = project_media.project_id AND projects.status = 'published'));
CREATE POLICY "Public read techs for published projects" ON project_technologies FOR SELECT
  USING (EXISTS (SELECT 1 FROM projects WHERE projects.id = project_technologies.project_id AND projects.status = 'published'));
CREATE POLICY "Public read published case studies" ON case_studies FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published research" ON research FOR SELECT USING (status = 'published');
CREATE POLICY "Public read sources for published research" ON research_sources FOR SELECT
  USING (EXISTS (SELECT 1 FROM research WHERE research.id = research_sources.research_id AND research.status = 'published'));
CREATE POLICY "Public read published experience" ON experience FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published education" ON education FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published skills" ON skills FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published interests" ON interests FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published services" ON services FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published contact settings" ON contact_settings FOR SELECT USING (status = 'published');
CREATE POLICY "Public read published site settings" ON site_settings FOR SELECT USING (status = 'published');

-- Admin full-access policies for CMS content
CREATE POLICY "Admins read own profile" ON admin_profiles FOR SELECT USING (auth.uid() = id OR is_admin());
CREATE POLICY "Admins manage profile" ON profile FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage projects" ON projects FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage project_media" ON project_media FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage project_technologies" ON project_technologies FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage case_studies" ON case_studies FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage research" ON research FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage research_sources" ON research_sources FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage experience" ON experience FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage education" ON education FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage skills" ON skills FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage interests" ON interests FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage services" ON services FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage contact_settings" ON contact_settings FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage site_settings" ON site_settings FOR ALL USING (is_admin()) WITH CHECK (is_admin());
CREATE POLICY "Admins manage media_assets" ON media_assets FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Private submissions & logs: inserts come via validated server routes (service role), admins can read/update status
CREATE POLICY "Admins read/update collaboration submissions" ON collaboration_submissions
  FOR SELECT USING (is_admin());
CREATE POLICY "Admins update collaboration submissions" ON collaboration_submissions
  FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Admins read/update contact submissions" ON contact_submissions
  FOR SELECT USING (is_admin());
CREATE POLICY "Admins update contact submissions" ON contact_submissions
  FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

-- Audit logs: read-only for admins (no update/delete by ordinary admins)
CREATE POLICY "Admins read audit logs" ON admin_audit_logs FOR SELECT USING (is_admin());
CREATE POLICY "Admins read email logs" ON email_delivery_logs FOR SELECT USING (is_admin());
