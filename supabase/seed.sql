-- NITHIN TEJA® Portfolio — Locked Real Data Seed (PRD §7)
-- Safe to re-run (uses ON CONFLICT DO NOTHING where unique keys exist).

INSERT INTO site_settings (id, site_name, canonical_url, default_seo_title, default_seo_description, allow_ai_crawlers, preloader_enabled, status)
VALUES (
  '00000000-0000-0000-0000-000000000003',
  'NITHIN TEJA®',
  'https://nithinteja.in',
  'Nithin Teja | Product Builder, AI Explorer & Technology Enthusiast',
  'Explore Nithin Teja''s portfolio featuring AI projects, product development, technology experiments, research, product thinking and creative digital experiences.',
  TRUE,
  TRUE,
  'published'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO contact_settings (id, email, linkedin_url, github_url, instagram_url, instagram_handle, location_label, availability_note, status)
VALUES (
  '00000000-0000-0000-0000-000000000002',
  'iamnithinteja000@gmail.com',
  'https://www.linkedin.com/in/ankam-nithin-teja-646116325/',
  'https://github.com/Nithinteja000',
  'https://www.instagram.com/iamnithinteja000/',
  'iamnithinteja000',
  'Hyderabad, India',
  'Open to interesting ideas, ambitious projects, new opportunities, collaboration, and conversations with people who think differently.',
  'published'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO profile (id, full_name, brand_name, tagline, hero_headline, hero_support_line, identity_labels, about_headline, about_intro, about_pillars, status)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Nithin Teja',
  'NITHIN TEJA®',
  'I turn ideas into experiences.',
  'I TURN IDEAS INTO EXPERIENCES.',
  'Product thinker. Builder. Technology explorer. Curious about complex problems, emerging technologies, and ideas worth bringing to life.',
  ARRAY['PRODUCT THINKER', 'BUILDER', 'AI EXPLORER', 'CREATIVE TECHNOLOGIST'],
  'A CURIOUS MIND. AN ENDLESS BUILD.',
  'I''m Nithin Teja, a product-minded builder exploring artificial intelligence, technology, product development, research, and creative digital experiences.',
  '[
    {"key":"curiosity","title":"Curiosity","label":"01 / QUESTIONING SYSTEMS","description":"Interested in how things work beneath the surface—from neural networks and quantum principles to everyday human bottlenecks."},
    {"key":"product-thinking","title":"Product Thinking","label":"02 / PROBLEM FIRST","description":"Starting with why a problem exists, mapping real user workflows, and turning ambiguity into clear, usable product decisions."},
    {"key":"building","title":"Building","label":"03 / EXECUTION","description":"Turning concepts into working software—multi-LLM orchestration, synchronized real-time apps, and AI decision tools."},
    {"key":"exploration","title":"Exploration","label":"04 / BEYOND ONE BOX","description":"Connecting ideas across AI, product engineering, neuroscience, startups, design, and emerging computing."}
  ]'::jsonb,
  'published'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO projects (title, slug, short_description, full_description, category, project_state, year, problem, product_idea, architecture, is_featured, sort_order, seo_title, seo_description, status, published_at)
VALUES
(
  'X Engine',
  'x-engine',
  'AI synthesis platform combining responses from multiple LLMs into one consolidated answer.',
  'X Engine is an AI synthesis platform that queries multiple large language models in parallel, detects information gaps, and synthesizes a more comprehensive consolidated answer.',
  'AI / Multi-LLM',
  'LIVE',
  2026,
  'Relying on a single large language model often produces incomplete coverage or subtle blind spots.',
  'Query -> Parallel Multi-Model Execution -> Response Parsing -> Gap Detection -> Consolidated Synthesis.',
  'Parallel provider orchestration with normalized outputs and synthesis pass.',
  TRUE,
  1,
  'X Engine | Multi-LLM AI Synthesis Platform by Nithin Teja',
  'Explore X Engine, an AI platform that combines multiple large language model responses, detects information gaps and synthesizes a more comprehensive answer.',
  'published',
  NOW()
),
(
  'SyncMusic',
  'syncmusic',
  'Real-time collaborative listening with drift-corrected synchronized playback.',
  'SyncMusic is a collaborative music listening application designed to synchronize playback for people listening together remotely with drift correction.',
  'Collaborative Music',
  'LIVE',
  2026,
  'Listening to music together remotely quickly drifts out of sync due to network latency and device buffering.',
  'Shared listening rooms with continuous lightweight drift detection and bounded playback correction.',
  'Authoritative room state synchronization with latency-adjusted client playback alignment.',
  TRUE,
  2,
  'SyncMusic | Real-Time Collaborative Music Listening',
  'Discover SyncMusic, a collaborative music listening application designed to synchronize playback for people listening together remotely.',
  'published',
  NOW()
),
(
  'PropAI',
  'propai',
  'AI-powered real-estate intelligence, analytics & decision-support platform.',
  'PropAI is an AI-powered real estate intelligence platform featuring property analytics, interactive exploration, investment scoring, and scenario forecasting.',
  'AI / Real Estate',
  'LIVE',
  2026,
  'Property buyers and analysts lack unified decision-support tools combining spatial context, analytics, and scenario forecasting.',
  'Integrated property intelligence combining investment scoring and optimistic/base/pessimistic scenario forecasting.',
  'Structured property data pipeline feeding scoring models and interactive visualizations.',
  TRUE,
  3,
  'PropAI | AI Real Estate Intelligence & Analytics Platform',
  'Explore PropAI, an AI-powered real estate intelligence platform featuring property analytics, scenario forecasting, investment insights and data visualization.',
  'published',
  NOW()
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO experience (company, role, employment_type, location, start_date, end_date, duration_label, one_liner, description, responsibilities, skills, sort_order, status)
VALUES (
  'MAEGA Services Pvt. Ltd.',
  'Associate Product Manager Intern',
  'Internship (3 Months)',
  'Hyderabad, India',
  'Sep 2026',
  'Present',
  'Sep 21, 2026 – Dec 21, 2026',
  'Product testing, UX improvement, workflow analysis, and cross-functional product execution on a live customer and service-provider platform.',
  'Working as an Associate Product Manager Intern at MAEGA Services Pvt. Ltd. in Hyderabad across live customer and service-provider applications.',
  '["Product testing & QA on a live customer + service-provider platform","Customer/provider app workflows, booking flows, service operations","UX issue identification & product improvements","User feedback & feature validation","Product execution, coordination, marketing & growth initiatives"]'::jsonb,
  ARRAY['Product Thinking', 'Product Testing & QA', 'Workflow Mapping', 'UX Evaluation', 'Feature Validation'],
  1,
  'published'
);

INSERT INTO education (level, degree_title, institution, university_or_board, score_label, duration, sort_order, status)
VALUES
  ('MCA', 'Master of Computer Applications (MCA)', 'Avanthi PG College', 'Osmania University', 'CGPA 8.14', 'Postgraduate', 1, 'published'),
  ('B.Sc. MPCS', 'Bachelor of Science (Mathematics, Physics & Computer Science)', 'RK Degree & PG College', 'Telangana University', 'CGPA 8.34', 'Undergraduate', 2, 'published'),
  ('Intermediate', 'Intermediate (10+2)', 'Sri Chaitanya Junior College', 'Board of Intermediate Education', '850 / 1000', 'Higher Secondary', 3, 'published'),
  ('SSC', 'Secondary School Certificate (SSC)', NULL, 'Board of Secondary Education', '9.5 GPA', 'Secondary', 4, 'published');
