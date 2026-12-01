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

const NOW = '2026-12-01T00:00:00.000Z';

export const SEED_PROFILE: ProfileData = {
  id: '00000000-0000-0000-0000-000000000001',
  full_name: 'Nithin Teja',
  brand_name: 'NITHIN TEJA®',
  tagline: 'I turn ideas into experiences.',
  hero_headline: 'I TURN IDEAS INTO EXPERIENCES.',
  hero_support_line:
    "I'm a product thinker, builder, and technology explorer who loves turning curiosity into ideas, and ideas into meaningful digital experiences.",
  identity_labels: [
    'PRODUCT THINKER',
    'BUILDER',
    'TECHNOLOGY EXPLORER',
    'AI & CREATIVE SYSTEMS',
  ],
  about_headline: 'Curious by nature. A builder by choice.',
  about_intro:
    "I enjoy understanding how things work, why they matter, and how they can be made better. From exploring AI and emerging technologies to building products and experimenting with new ideas, I believe the best way to learn is to get curious, get hands-on, and create something.",
  about_pillars: [
    {
      key: 'curiosity',
      title: 'Curiosity',
      label: '01 / BEYOND WHAT I KNOW',
      description:
        'I enjoy understanding how things work, why they matter, and asking the questions that lead somewhere unexpected.',
    },
    {
      key: 'product-thinking',
      title: 'Not Limited to One Domain',
      label: '02 / WHERE WORLDS MEET',
      description:
        "I'm interested in connecting ideas across technology, product, business, science, and creativity — because the best solutions happen at intersections.",
    },
    {
      key: 'building',
      title: 'Hands-On Initiative',
      label: '03 / CREATE SOMETHING',
      description:
        "I don't wait for ideas to stay on paper. The best way to learn is to get hands-on, experiment, and bring ideas into the real world.",
    },
    {
      key: 'exploration',
      title: 'Continuous Growth',
      label: '04 / ALWAYS EVOLVING',
      description:
        "I'm here to keep learning, challenge my thinking, and build things that create real value with people who care.",
    },
  ],
  avatar_url: null,
  resume_url: null,
  resume_filename: null,
  status: 'published',
  updated_at: NOW,
};

export const SEED_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-maega-apm',
    company: 'MAEGA Services Pvt. Ltd.',
    company_logo_url: null,
    role: 'Associate Product Manager Intern',
    employment_type: 'Internship (3 Months)',
    location: 'Hyderabad, India',
    start_date: 'Sep 2026',
    end_date: 'Present',
    duration_label: 'Sep 21, 2026 – Dec 21, 2026',
    one_liner:
      'Working with product workflows, application testing, quality assurance, user experiences, identifying issues, validating features, and understanding how a real service product operates.',
    description:
      'My journey is driven by curiosity, experimentation, and a desire to understand how technology and products come together in the real world. At MAEGA Services, I work across live customer and service-provider workflows to make products useful, reliable, and meaningful for the people who use them.',
    responsibilities: [
      'Product workflows & customer/provider application testing',
      'Quality assurance & identifying real user experience issues',
      'Validating features against real service operations',
      'Product improvements, execution & cross-team coordination',
      'Learning from real problems, real users, and real teams',
    ],
    projects_worked: [
      'Customer & Service-Provider Booking Workflows',
      'Live Platform QA & UX Issue Triage',
      'Feature Validation & Growth Coordination',
    ],
    learnings: [
      "Building a product isn't just about making it work — it's about making it useful, reliable, and meaningful for the people who use it.",
      'I value every opportunity that lets me learn from real problems, real users, and real teams.',
    ],
    skills: [
      'Product Workflows',
      'Application Testing & QA',
      'UX Evaluation',
      'Feature Validation',
      'Product Execution',
    ],
    sort_order: 1,
    status: 'published',
    updated_at: NOW,
  },
];

export const SEED_EDUCATION: EducationItem[] = [
  {
    id: 'edu-mca',
    level: 'MCA',
    degree_title: 'Master of Computer Applications (MCA)',
    institution: 'Avanthi PG College',
    university_or_board: 'Osmania University',
    score_label: 'CGPA 8.14',
    duration: 'Postgraduate',
    coursework: [
      'Software Systems',
      'Logical Problem Solving',
      'Database Management',
      'Artificial Intelligence',
    ],
    notes:
      'Deepened my foundation in computer applications, software engineering, and problem solving.',
    sort_order: 1,
    status: 'published',
    updated_at: NOW,
  },
  {
    id: 'edu-bsc',
    level: 'B.Sc. MPCS',
    degree_title:
      'Bachelor of Science — Mathematics, Physics & Computer Science',
    institution: 'RK Degree & PG College',
    university_or_board: 'Telangana University',
    score_label: 'CGPA 8.34',
    duration: 'Undergraduate',
    coursework: ['Mathematics', 'Physics', 'Computer Science', 'Logic'],
    notes:
      'My education sparked my interest in technology, taking my curiosity beyond the classroom into projects and emerging questions.',
    sort_order: 2,
    status: 'published',
    updated_at: NOW,
  },
  {
    id: 'edu-inter',
    level: 'Intermediate',
    degree_title: 'Intermediate (10+2)',
    institution: 'Sri Chaitanya Junior College',
    university_or_board: 'Board of Intermediate Education',
    score_label: '850 / 1000',
    duration: 'Higher Secondary',
    coursework: ['Mathematics', 'Physics', 'Chemistry'],
    notes: null,
    sort_order: 3,
    status: 'published',
    updated_at: NOW,
  },
  {
    id: 'edu-ssc',
    level: 'SSC',
    degree_title: 'Secondary School Certificate (SSC)',
    institution: null,
    university_or_board: 'Board of Secondary Education',
    score_label: '9.5 GPA',
    duration: 'Secondary',
    coursework: ['Mathematics', 'Science'],
    notes: null,
    sort_order: 4,
    status: 'published',
    updated_at: NOW,
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-x-engine',
    title: 'X Engine',
    slug: 'x-engine',
    short_description:
      'Exploring a smarter way to combine multiple AI perspectives into a unified answer.',
    full_description:
      'X Engine explores a smarter way to combine responses from multiple large language models, detect blind spots, and synthesize a unified, more comprehensive answer.',
    category: 'AI / Multi-LLM',
    filter_group: 'AI',
    project_state: 'LIVE',
    year: 2026,
    thumbnail_url: null,
    thumbnail_alt: 'X Engine multi-LLM synthesis platform interface preview',
    hero_image_url: null,
    hero_image_alt: 'X Engine AI orchestration pipeline architecture visual',
    video_url: null,
    technologies: [
      'Next.js',
      'TypeScript',
      'LLMs',
      'Prompt Engineering',
      'AI Workflows',
      'APIs',
    ],
    problem:
      'Single AI models often leave subtle gaps or skewed perspectives depending on how a question is framed.',
    why_built:
      'Built to experiment with multi-perspective AI synthesis instead of manually bouncing between separate tools.',
    research_summary:
      'Explored where different models complement each other across reasoning, depth, and edge cases.',
    discovery:
      'The real opportunity lies in spotting information gaps across outputs and weaving them into one cohesive answer.',
    product_idea:
      'Query → Multi-Model Execution → Response Parsing → Gap Detection → Unified Synthesis.',
    architecture:
      'Parallel LLM dispatch, normalized output parsing, explicit gap analysis, and consolidated synthesis generation.',
    design_summary:
      'Dark frosted-glass interface focused on clarity, reading comfort, and synthesized structure.',
    features: [
      'Parallel multi-LLM prompt orchestration',
      'Cross-model perspective comparison',
      'Information gap detection',
      'Unified answer synthesis',
    ],
    technical_implementation:
      'Modular provider adapters, normalized response schemas, and structured synthesis prompts.',
    challenges:
      'Balancing deeper synthesis quality against waiting time when querying multiple models.',
    iterations:
      'Moved from raw side-by-side cards to unified synthesis backed by gap detection.',
    results:
      'Live multi-LLM synthesis platform built through hands-on experimentation.',
    learnings:
      'Combining multiple perspectives works best when an explicit synthesis step checks what each model missed.',
    live_url: null,
    github_url: null,
    is_featured: true,
    sort_order: 1,
    seo_title: 'X Engine | Multi-LLM AI Synthesis Platform by Nithin Teja',
    seo_description:
      'Explore X Engine, an AI platform that combines multiple large language model responses, detects information gaps and synthesizes a more comprehensive answer.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'proj-syncmusic',
    title: 'SyncMusic',
    slug: 'syncmusic',
    short_description:
      'Bringing people together through synchronized, shared music listening.',
    full_description:
      'SyncMusic is a collaborative music listening experience engineered to keep people listening in tight real-time sync—no matter how far apart they are.',
    category: 'Collaborative Music',
    filter_group: 'Development',
    project_state: 'LIVE',
    year: 2026,
    thumbnail_url: null,
    thumbnail_alt: 'SyncMusic real-time synchronized listening room preview',
    hero_image_url: null,
    hero_image_alt: 'SyncMusic playback synchronization architecture',
    video_url: null,
    technologies: [
      'TypeScript',
      'Real-Time Sync',
      'WebSockets',
      'Drift Correction',
      'Collaborative UX',
    ],
    problem:
      'Listening to music together remotely quickly drifts out of sync because of network latency and device buffering.',
    why_built:
      'Created to make shared listening feel natural—so friends hear the exact same moment together.',
    research_summary:
      'Investigated how round-trip network lag and browser timers cause progressive playback drift.',
    discovery:
      'Continuous drift detection with gentle tolerance thresholds keeps playback aligned without jarring skips.',
    product_idea:
      'Shared rooms with synchronized playback controls and automatic drift correction.',
    architecture:
      'Authoritative room timeline broadcasting playback state paired with latency-adjusted client synchronization.',
    design_summary:
      'Atmospheric listening room UI highlighting shared presence and effortless controls.',
    features: [
      'Shared real-time listening rooms',
      'Synchronized transport controls',
      'Latency-aware drift correction',
      'Collaborative queue experience',
    ],
    technical_implementation:
      'Event-driven room synchronization combined with periodic timestamp drift checks.',
    challenges:
      'Preventing audio micro-stutters on fluctuating connections while keeping rooms aligned.',
    iterations:
      'Tuned sync thresholds so imperceptible offsets stay smooth while noticeable drift snaps cleanly.',
    results:
      'Live collaborative listening platform bringing people together around shared music.',
    learnings:
      'Great real-time products hide complex timing problems behind simple human experiences.',
    live_url: null,
    github_url: null,
    is_featured: true,
    sort_order: 2,
    seo_title: 'SyncMusic | Real-Time Collaborative Music Listening',
    seo_description:
      'Discover SyncMusic, a collaborative music listening application designed to synchronize playback for people listening together remotely.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'proj-propai',
    title: 'PropAI',
    slug: 'propai',
    short_description:
      'Exploring AI-powered real estate intelligence and investment decision-making.',
    full_description:
      'PropAI explores AI-powered real estate intelligence—combining property analytics, spatial context, investment insights, and scenario forecasting to support clearer decisions.',
    category: 'AI / Real Estate',
    filter_group: 'Product',
    project_state: 'LIVE',
    year: 2026,
    thumbnail_url: null,
    thumbnail_alt: 'PropAI real estate intelligence and forecasting dashboard preview',
    hero_image_url: null,
    hero_image_alt: 'PropAI property analytics and scenario modeling view',
    video_url: null,
    technologies: [
      'AI',
      'Data Analysis',
      'Scenario Forecasting',
      'Interactive Maps',
      'TypeScript',
    ],
    problem:
      'Real estate decisions often rely on scattered listings and guesswork rather than clear, comparable analytical scenarios.',
    why_built:
      'Built to explore how AI and clean data visualization can bring structured clarity to property evaluation.',
    research_summary:
      'Explored how buyers and analysts weigh neighborhood context, pricing assumptions, and downside/upside risk.',
    discovery:
      'Presenting optimistic, base, and pessimistic scenarios helps decision-makers reason clearly under uncertainty.',
    product_idea:
      'An AI-supported real estate intelligence workspace uniting property analytics, maps, and scenario modeling.',
    architecture:
      'Structured property analytics pipeline feeding scoring models, scenario projections, and visual dashboards.',
    design_summary:
      'Clean tactical dark analytics workspace emphasizing clarity, hierarchy, and decision confidence.',
    features: [
      'Property analytics & investment scoring',
      'Interactive spatial exploration',
      'Optimistic, base & pessimistic scenario forecasting',
      'AI-assisted decision insights',
    ],
    technical_implementation:
      'Modular analytical models paired with responsive charts and interactive exploration.',
    challenges:
      'Keeping multi-variable property forecasts intuitive rather than overwhelming.',
    iterations:
      'Simplified dense financial tables into clear scenario cards and progressive breakdowns.',
    results:
      'Live AI real-estate intelligence prototype supporting structured investment exploration.',
    learnings:
      'Decision tools build real trust when they make uncertainty visible and assumptions easy to inspect.',
    live_url: null,
    github_url: null,
    is_featured: true,
    sort_order: 3,
    seo_title: 'PropAI | AI Real Estate Intelligence & Analytics Platform',
    seo_description:
      'Explore PropAI, an AI-powered real estate intelligence platform featuring property analytics, scenario forecasting, investment insights and data visualization.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
];

export const SEED_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-x-engine',
    project_id: 'proj-x-engine',
    project_slug: 'x-engine',
    title: 'X Engine — Combining Multiple AI Perspectives Into One Answer',
    slug: 'x-engine-multi-llm-synthesis',
    overview:
      'A finished product tells you what was built. The process tells you why. Here is the product thinking, trade-offs, and experiments behind X Engine.',
    problem:
      'Relying on a single AI perspective often leaves users manually cross-checking outputs to catch missed nuances.',
    research:
      'Tested identical product and technical prompts across multiple models to spot where each excelled or omitted context.',
    discovery:
      'Comparing raw outputs isn’t enough—finding what one model missed and synthesizing the gaps changes everything.',
    user_insights:
      'People want one clear, well-structured answer first, without losing the breadth of multiple perspectives.',
    opportunity:
      'Automate multi-model questioning and gap-focused synthesis inside a single workflow.',
    strategy:
      'Design synthesis as a deliberate reasoning pass—collect, compare, detect gaps, and consolidate.',
    design:
      'Crafted a clean, calm interface where the synthesized answer stays front and center.',
    engineering:
      'Built parallel dispatch, timeout isolation, normalized schemas, and structured synthesis.',
    testing:
      'Evaluated edge cases including conflicting claims, partial provider timeouts, and complex reasoning queries.',
    iterations:
      'Shifted from multi-column comparison toward unified synthesis with clear gap coverage.',
    deployment: 'Shipped live as a responsive web experience.',
    outcomes_and_learnings:
      'Learned that good AI products come from thoughtful problem framing and explicit verification, not just wrapping an API.',
    decisions: [
      {
        title: 'Unified synthesis over multi-column chat',
        tradeoff: 'Extra orchestration step vs. dumping raw columns onto the user',
        outcome: 'Cleaner comprehension and faster insight discovery.',
      },
      {
        title: 'Graceful partial model degradation',
        tradeoff: 'Completing synthesis with available models vs. failing the full query',
        outcome: 'Reliable UX even when one external provider slows down.',
      },
    ],
    cover_image_url: null,
    cover_image_alt: 'X Engine product journey and synthesis breakdown',
    video_url: null,
    sort_order: 1,
    seo_title: 'X Engine Case Study | Product Design & Development – Nithin Teja',
    seo_description:
      'Explore the X Engine product case study covering problem discovery, multi-LLM synthesis strategy, architecture, testing, and learnings.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'cs-syncmusic',
    project_id: 'proj-syncmusic',
    project_slug: 'syncmusic',
    title: 'SyncMusic — Keeping Remote Listeners on the Exact Same Beat',
    slug: 'syncmusic-synchronized-playback',
    overview:
      'Understanding the human experience, network trade-offs, and drift-correction experiments behind synchronized shared music listening.',
    problem:
      'Remote friends trying to listen together fall seconds out of sync within minutes due to buffering and clock differences.',
    research:
      'Examined browser audio timing, network latency spikes, and how users actually react to micro-adjustments.',
    discovery:
      'Chasing zero-millisecond perfection causes audible audio glitches; a smart tolerance window feels seamless.',
    user_insights:
      'People just want to join a room effortlessly and share the moment without tweaking technical settings.',
    opportunity:
      'Build effortless browser rooms with silent, drift-corrected playback alignment.',
    strategy:
      'Combine room event synchronization with bounded threshold correction.',
    design:
      'Kept the listening space minimal, atmospheric, and centered on shared playback.',
    engineering:
      'Implemented room state broadcasting and periodic latency-aware timestamp alignment.',
    testing:
      'Simulated throttled networks, late joiners, and rapid play/pause interactions.',
    iterations:
      'Refined sync thresholds after early tests showed aggressive resyncing interrupted smooth listening.',
    deployment: 'Launched live as a responsive web application.',
    outcomes_and_learnings:
      'Realized that thoughtful trade-offs in UX and timing matter far more than brute-force technical precision.',
    decisions: [
      {
        title: 'Drift tolerance window before resyncing',
        tradeoff: 'Accepting imperceptible micro-offsets vs. audible audio stutters',
        outcome: 'Natural, uninterrupted shared listening.',
      },
    ],
    cover_image_url: null,
    cover_image_alt: 'SyncMusic product case study and playback sync journey',
    video_url: null,
    sort_order: 2,
    seo_title: 'SyncMusic Case Study | Product Design & Development – Nithin Teja',
    seo_description:
      'Explore the SyncMusic product case study documenting real-time sync research, drift-correction engineering, UX decisions, and learnings.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
];

export const SEED_RESEARCH: ResearchItem[] = [
  {
    id: 'res-multi-llm',
    title: 'How Multiple AI Perspectives Can Complement Each Other',
    slug: 'how-multiple-ai-models-complement-each-other',
    topic: 'AI',
    topic_slug: 'artificial-intelligence',
    content_type: 'research_note',
    cover_image_url: null,
    cover_image_alt: 'Multi-model AI synthesis research concept visual',
    summary:
      'Exploring why single-model responses leave blind spots and how combining perspectives leads to stronger answers.',
    research_question:
      'What happens when different AI models tackle the same question, and how can synthesis turn those differences into clarity?',
    exploration:
      'While building X Engine, comparing responses across models revealed that each carries distinct strengths—some structure cleanly while others catch edge cases.',
    evidence:
      'Observed recurring complementary patterns across technical, product, and open-ended exploratory prompts.',
    key_insights: [
      'Model diversity uncovers blind spots when paired with explicit gap detection.',
      'Structured synthesis preserves nuance far better than naive averaging.',
      'Good AI experiences respect speed as much as depth.',
    ],
    personal_thoughts:
      'Curiosity doesn’t have to stay theoretical—asking why models disagree led directly to building X Engine.',
    open_questions: [
      'How can interfaces show confidence and disagreement clearly without overwhelming people?',
    ],
    related_topics: ['Machine Learning', 'Product Research', 'Engineering'],
    sources: [
      {
        id: 'src-1',
        title: 'X Engine Multi-LLM Exploration',
        url: '/projects/x-engine',
        author: 'Nithin Teja',
        year: '2026',
      },
    ],
    reading_time_minutes: 5,
    research_status: 'Active Exploration',
    sort_order: 1,
    seo_title: 'How Multiple AI Perspectives Complement Each Other | Nithin Teja',
    seo_description:
      'Research exploration on multi-LLM complementarity, response comparison, gap detection, and AI product synthesis.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'res-quantum-first-principles',
    title: 'Quantum Computing from First Principles: Beyond Classical Limits',
    slug: 'quantum-computing-from-first-principles',
    topic: 'Quantum Computing',
    topic_slug: 'quantum-computing',
    content_type: 'learning_log',
    cover_image_url: null,
    cover_image_alt: 'Quantum computing state space visualization',
    summary:
      'Exploring qubits, superposition, entanglement, and how quantum computation reshapes what is possible.',
    research_question:
      'Why do quantum computers differ fundamentally from classical bits, and where could quantum thinking lead next?',
    exploration:
      'Classical computers flip deterministic bits. Quantum systems shape probability amplitudes and interference so valid solution paths reinforce each other.',
    evidence:
      'Studying qubit mechanics, interference principles, and the real hardware constraints of noise and error correction.',
    key_insights: [
      'Interference—not simply "trying everything at once"—is what gives quantum algorithms power.',
      'Noise and decoherence remain the defining engineering frontier.',
    ],
    personal_thoughts:
      'Going beneath surface-level explanations in quantum computing sharpens how we think about information itself.',
    open_questions: [
      'Which hybrid classical-quantum problems will unlock practical breakthroughs first?',
    ],
    related_topics: ['Quantum ML', 'Physics', 'AI'],
    sources: [],
    reading_time_minutes: 6,
    research_status: 'Foundational Study',
    sort_order: 2,
    seo_title: 'Quantum Computing from First Principles | Nithin Teja Research',
    seo_description:
      'Exploration of qubits, superposition, entanglement, and computation beyond classical limits.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'res-product-discovery',
    title: 'Why Good Products Start With Questions, Not Just Features',
    slug: 'why-products-fail-even-when-technology-works',
    topic: 'Product Research',
    topic_slug: 'product-research',
    content_type: 'article',
    cover_image_url: null,
    cover_image_alt: 'Product discovery and user problem mapping visual',
    summary:
      'Why understanding people, workflows, and real problems matters more than adding another feature.',
    research_question:
      'Why can a product fail even when the underlying code works cleanly?',
    exploration:
      'Working on real user workflows reveals that friction usually lives in unclear assumptions and mismatched expectations—not missing buttons.',
    evidence:
      'Observations from hands-on product QA, workflow mapping, and user feedback validation.',
    key_insights: [
      'A working feature that solves the wrong problem adds noise instead of value.',
      'Real user observation exposes assumptions that never show up in docs.',
    ],
    personal_thoughts:
      'The best builders combine genuine empathy for users with curiosity for how systems work.',
    open_questions: [
      'How can small teams test big product assumptions quickly without wasting build effort?',
    ],
    related_topics: ['Startups & Innovation', 'Engineering', 'AI'],
    sources: [],
    reading_time_minutes: 4,
    research_status: 'Synthesis',
    sort_order: 3,
    seo_title: 'Why Good Products Start With Questions | Nithin Teja',
    seo_description:
      'Product research notes on understanding people, discovery, and solving real problems.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
  {
    id: 'res-neuroscience-curiosity',
    title: 'Human Intelligence, Consciousness & The Drive of Curiosity',
    slug: 'intelligence-learning-and-science-of-curiosity',
    topic: 'Neuroscience',
    topic_slug: 'neuroscience',
    content_type: 'concept',
    cover_image_url: null,
    cover_image_alt: 'Neural connection and consciousness research visual',
    summary:
      'Investigating intelligence, perception, memory, consciousness, and what keeps humans exploring.',
    research_question:
      'How do human brains turn sparse curiosity into deep understanding—and what does that teach us about intelligence?',
    exploration:
      'Comparing biological memory, perception, and intrinsic curiosity with modern artificial intelligence systems.',
    evidence:
      'Connecting concepts across neuroscience, cognitive exploration, and AI architectures.',
    key_insights: [
      'Curiosity drives learning whenever existing mental models encounter something unexpected.',
      'Understanding consciousness remains one of science’s deepest open frontiers.',
    ],
    personal_thoughts:
      'Exploring human intelligence keeps my work in AI grounded—there is still so much left to discover.',
    open_questions: [
      'What makes human understanding feel qualitatively different from statistical pattern matching?',
    ],
    related_topics: ['Brain & Consciousness', 'AI', 'Space & Astronomy'],
    sources: [],
    reading_time_minutes: 5,
    research_status: 'Open Questions',
    sort_order: 4,
    seo_title: 'Human Intelligence & Consciousness | Nithin Teja Research',
    seo_description:
      'Notes exploring neuroscience, intelligence, perception, memory, and human curiosity.',
    canonical_override: null,
    og_image_url: null,
    noindex: false,
    status: 'published',
    published_at: NOW,
    updated_at: NOW,
  },
];

export const SEED_SERVICES: ServiceItem[] = [
  {
    id: 'srv-product-thinking',
    title: 'Product thinking',
    slug: 'product-thinking',
    checkpoint_label: '01 / DIRECTION',
    summary:
      'Understanding problems, shaping ideas, defining user journeys, and translating needs into product direction.',
    deliverables: [
      'Problem framing & idea shaping',
      'User journeys & product clarity',
      'Early product direction & scoping',
    ],
    sort_order: 1,
    status: 'published',
  },
  {
    id: 'srv-web-app',
    title: 'Web & app development',
    slug: 'web-app-development',
    checkpoint_label: '02 / BUILD',
    summary:
      'Building modern digital experiences that are functional, responsive, and thoughtfully designed.',
    deliverables: [
      'Modern responsive websites & web apps',
      'Full-stack MVPs & interactive builds',
      'Clean APIs & database integrations',
    ],
    sort_order: 2,
    status: 'published',
  },
  {
    id: 'srv-design',
    title: 'UI/UX & product design',
    slug: 'ui-ux-design',
    checkpoint_label: '03 / EXPERIENCE',
    summary:
      'Creating intuitive experiences with a focus on usability, clarity, and detail.',
    deliverables: [
      'Wireframes & interactive prototypes',
      'Usability-first visual interfaces',
      'Clear information hierarchy',
    ],
    sort_order: 3,
    status: 'published',
  },
  {
    id: 'srv-ai',
    title: 'AI & technology exploration',
    slug: 'ai-exploration',
    checkpoint_label: '04 / INTELLIGENCE',
    summary:
      'Experimenting with AI-powered solutions, intelligent workflows, and emerging technology.',
    deliverables: [
      'LLM workflows & prompt architecture',
      'AI-powered product prototypes',
      'Emerging tech feasibility experiments',
    ],
    sort_order: 4,
    status: 'published',
  },
  {
    id: 'srv-execution',
    title: 'Product execution',
    slug: 'product-execution',
    checkpoint_label: '05 / DELIVERY',
    summary:
      'Helping organize ideas, work through priorities, test solutions, and move projects forward.',
    deliverables: [
      'Prioritization & practical roadmaps',
      'Product QA & edge-case testing',
      'Cross-functional momentum',
    ],
    sort_order: 5,
    status: 'published',
  },
  {
    id: 'srv-growth',
    title: 'Growth & digital strategy',
    slug: 'growth-strategy',
    checkpoint_label: '06 / REACH',
    summary:
      'Exploring positioning, discovery, marketing, SEO, and ways to reach the right audience.',
    deliverables: [
      'Clear positioning & storytelling',
      'Technical & content SEO foundations',
      'Launch & audience discovery',
    ],
    sort_order: 6,
    status: 'published',
  },
];

export const SEED_SKILLS: SkillItem[] = [
  // Product & strategy
  {
    id: 'sk-product-thinking',
    name: 'Product thinking & Discovery',
    slug: 'product-thinking',
    category: 'Product',
    description:
      'Product thinking, research, problem solving, product discovery, roadmapping, and business thinking.',
    experience_note:
      'Applied across X Engine, SyncMusic, PropAI, and live workflows at MAEGA Services.',
    related_skills: ['Problem solving', 'Roadmapping', 'Business thinking'],
    project_examples: ['X Engine', 'PropAI', 'MAEGA Services'],
    sort_order: 1,
    status: 'published',
  },
  {
    id: 'sk-roadmapping',
    name: 'Roadmapping & Business thinking',
    slug: 'roadmapping-business',
    category: 'Product',
    description:
      'Connecting user problems with clear priorities, practical roadmaps, and real-world product direction.',
    experience_note:
      'Guides how each project moves from initial curiosity to working software.',
    related_skills: ['Product thinking & Discovery'],
    project_examples: ['PropAI', 'MAEGA Services'],
    sort_order: 2,
    status: 'published',
  },
  // Development
  {
    id: 'sk-ts-react-next',
    name: 'TypeScript, React & Next.js',
    slug: 'typescript-react-nextjs',
    category: 'Technology',
    description:
      'Building fast, responsive, full-stack web experiences with TypeScript, React, Next.js, Node.js, HTML & CSS.',
    experience_note: 'Core engineering foundation across shipped web applications.',
    related_skills: ['Python', 'APIs & Cloud platforms', 'Supabase'],
    project_examples: ['X Engine', 'SyncMusic', 'PropAI'],
    sort_order: 3,
    status: 'published',
  },
  {
    id: 'sk-python-node',
    name: 'Python & Node.js',
    slug: 'python-nodejs',
    category: 'Technology',
    description:
      'Backend logic, scripting, API integration, and analytical experimentation across Python and JavaScript/Node.js.',
    experience_note:
      'Used in AI prototyping, data analysis, and backend product experiments.',
    related_skills: ['TypeScript, React & Next.js', 'AI & Data'],
    project_examples: ['X Engine', 'PropAI'],
    sort_order: 4,
    status: 'published',
  },
  // AI & Data (mapped cleanly under Research & Technology categories)
  {
    id: 'sk-ai-llm',
    name: 'AI, ML, LLMs & Prompt engineering',
    slug: 'ai-ml-llms',
    category: 'Research',
    description:
      'Artificial Intelligence, Machine Learning, LLMs, prompt engineering, AI workflows, and data analysis.',
    experience_note:
      'Applied in multi-LLM synthesis (X Engine) and AI real estate intelligence (PropAI).',
    related_skills: ['AI workflows', 'Data analysis', 'Python'],
    project_examples: ['X Engine', 'PropAI'],
    sort_order: 5,
    status: 'published',
  },
  {
    id: 'sk-ai-workflows',
    name: 'AI workflows & Data analysis',
    slug: 'ai-workflows-data',
    category: 'Research',
    description:
      'Designing structured multi-step AI pipelines and turning raw data into clear analytical insights.',
    experience_note: 'Explored through hands-on product prototypes and research notes.',
    related_skills: ['AI, ML, LLMs & Prompt engineering'],
    project_examples: ['X Engine', 'PropAI'],
    sort_order: 6,
    status: 'published',
  },
  // Design & experience
  {
    id: 'sk-uiux',
    name: 'UI/UX, Prototyping & User journeys',
    slug: 'ui-ux-prototyping',
    category: 'Design',
    description:
      'UI/UX, prototyping, user journeys, visual storytelling, and interaction design.',
    experience_note:
      'Focused on usability, clarity, and meaningful interactive experiences.',
    related_skills: ['Figma', 'Interaction design'],
    project_examples: ['SyncMusic', 'PropAI', 'MAEGA Services'],
    sort_order: 7,
    status: 'published',
  },
  {
    id: 'sk-storytelling',
    name: 'Visual storytelling & Interaction design',
    slug: 'visual-storytelling',
    category: 'Design',
    description:
      'Shaping motion, spatial depth, and clear visual narratives that feel intuitive rather than noisy.',
    experience_note: 'Applied across interactive web builds and case studies.',
    related_skills: ['UI/UX, Prototyping & User journeys'],
    project_examples: ['SyncMusic', 'X Engine'],
    sort_order: 8,
    status: 'published',
  },
  // Tools & technologies (mapped under Execution)
  {
    id: 'sk-tools',
    name: 'Git, GitHub, VS Code, Supabase & Figma',
    slug: 'tools-platforms',
    category: 'Execution',
    description:
      'Git, GitHub, VS Code, Supabase, Figma, APIs, and Cloud platforms — knowing when, why, and how to use each.',
    experience_note:
      'Everyday toolkit for shipping, testing, collaborating, and deploying real products.',
    related_skills: ['TypeScript, React & Next.js', 'Product Execution'],
    project_examples: ['X Engine', 'SyncMusic', 'PropAI'],
    sort_order: 9,
    status: 'published',
  },
  {
    id: 'sk-execution-qa',
    name: 'Testing, QA & Product execution',
    slug: 'testing-qa-execution',
    category: 'Execution',
    description:
      'Validating real workflows, identifying UX edge cases, and coordinating teams to ship reliable software.',
    experience_note:
      'Practiced hands-on during Associate Product Manager internship at MAEGA Services.',
    related_skills: ['Product thinking & Discovery'],
    project_examples: ['MAEGA Services', 'SyncMusic'],
    sort_order: 10,
    status: 'published',
  },
];

export const SEED_INTERESTS: InterestItem[] = [
  {
    id: 'int-ai',
    name: 'Artificial Intelligence',
    slug: 'artificial-intelligence',
    universe_theme: '01 / INTELLIGENT SYSTEMS',
    why_it_interests_me:
      'Building intelligent systems and exploring how AI can augment human potential.',
    current_exploration:
      'Multi-LLM synthesis, prompt architectures, and human-centered AI workflows.',
    open_questions: [
      'How can AI tools expand human curiosity and creativity instead of replacing judgment?',
    ],
    related_project_slugs: ['x-engine', 'propai'],
    related_research_topics: ['artificial-intelligence'],
    accent_color: '#38BDF8',
    sort_order: 1,
    status: 'published',
  },
  {
    id: 'int-quantum',
    name: 'Quantum Computing',
    slug: 'quantum-computing',
    universe_theme: '02 / BEYOND CLASSICAL LIMITS',
    why_it_interests_me:
      'Understanding the possibilities of computation beyond classical limits.',
    current_exploration:
      'First-principles quantum computation, interference, and hybrid quantum-classical ideas.',
    open_questions: [
      'Where will computation beyond binary bits unlock new scientific discoveries first?',
    ],
    related_project_slugs: [],
    related_research_topics: ['quantum-computing'],
    accent_color: '#D96BFF',
    sort_order: 2,
    status: 'published',
  },
  {
    id: 'int-space',
    name: 'Space & Astronomy',
    slug: 'space-astronomy',
    universe_theme: '03 / COSMIC HORIZON',
    why_it_interests_me:
      "Exploring the universe, its mysteries, and humanity's future beyond Earth.",
    current_exploration:
      'Deep-space systems, astronomical discovery, and resilient technology under extreme constraints.',
    open_questions: [
      'What technologies will make long-term human presence beyond Earth practical?',
    ],
    related_project_slugs: [],
    related_research_topics: [],
    accent_color: '#60A5FA',
    sort_order: 3,
    status: 'published',
  },
  {
    id: 'int-brain',
    name: 'Human Brain & Consciousness',
    slug: 'human-brain-consciousness',
    universe_theme: '04 / INTELLIGENCE & PERCEPTION',
    why_it_interests_me:
      'Understanding intelligence, perception, memory, and what makes us human.',
    current_exploration:
      'Biological learning, curiosity signals, memory formation, and consciousness questions.',
    open_questions: [
      'What separates lived human perception from statistical computation?',
    ],
    related_project_slugs: [],
    related_research_topics: ['neuroscience'],
    accent_color: '#F472B6',
    sort_order: 4,
    status: 'published',
  },
  {
    id: 'int-entrepreneurship',
    name: 'Entrepreneurship',
    slug: 'entrepreneurship',
    universe_theme: '05 / VENTURES & VALUE',
    why_it_interests_me:
      'Turning problems into opportunities and ideas into sustainable ventures.',
    current_exploration:
      'Product discovery, early distribution, and building teams across different disciplines.',
    open_questions: [
      'How do small, curious teams turn fragile early hypotheses into enduring products?',
    ],
    related_project_slugs: ['x-engine', 'syncmusic', 'propai'],
    related_research_topics: ['product-research'],
    accent_color: '#F2A944',
    sort_order: 5,
    status: 'published',
  },
  {
    id: 'int-future',
    name: 'Technology & Future',
    slug: 'technology-and-future',
    universe_theme: '06 / WHAT COMES NEXT',
    why_it_interests_me:
      'Exploring what is emerging, what is changing, and what might come next.',
    current_exploration:
      'Spatial interfaces, real-time collaborative tools, and cross-disciplinary breakthroughs.',
    open_questions: [
      'What tools will feel obvious ten years from now that barely exist today?',
    ],
    related_project_slugs: ['syncmusic'],
    related_research_topics: ['artificial-intelligence', 'quantum-computing'],
    accent_color: '#4ADE80',
    sort_order: 6,
    status: 'published',
  },
];

export const SEED_CONTACT_SETTINGS: ContactSettings = {
  id: '00000000-0000-0000-0000-000000000002',
  email: 'iamnithinteja000@gmail.com',
  linkedin_url: 'https://www.linkedin.com/in/ankam-nithin-teja-646116325/',
  github_url: 'https://github.com/Nithinteja000',
  instagram_url: 'https://www.instagram.com/iamnithinteja000/',
  instagram_handle: 'iamnithinteja000',
  location_label: 'Hyderabad, India',
  availability_note:
    "Whether it's an opportunity, a project, a startup idea, a research direction, or just an interesting conversation about technology and the future — my inbox is open.",
  resume_url: null,
  status: 'published',
};

export const SEED_SITE_SETTINGS: SiteSettings = {
  id: '00000000-0000-0000-0000-000000000003',
  site_name: 'NITHIN TEJA®',
  canonical_url: 'https://nithinteja.in',
  default_seo_title:
    'Nithin Teja | Product Builder, AI Explorer & Technology Enthusiast',
  default_seo_description:
    "Explore Nithin Teja's portfolio featuring AI projects, product development, technology experiments, research, product thinking and creative digital experiences.",
  default_og_image_url: null,
  allow_ai_crawlers: true,
  preloader_enabled: true,
  status: 'published',
};
