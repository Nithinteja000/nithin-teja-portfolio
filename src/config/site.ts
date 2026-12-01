export const SITE_CONFIG = {
  brandName: 'NITHIN TEJA®',
  fullName: 'Nithin Teja',
  legalName: 'Ankam Nithin Teja',
  domain: 'nithinteja.in',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nithinteja.in',
  tagline: 'I turn ideas into experiences.',
  heroHeadline: 'I TURN IDEAS INTO EXPERIENCES.',
  heroSupportLine:
    "I'm a product thinker, builder, and technology explorer who loves turning curiosity into ideas, and ideas into meaningful digital experiences.",
  heroSecondaryLine:
    'I explore the intersection of technology, creativity, AI, and human problems — always looking for something worth building.',
  heroCloserLine: "Let's build something meaningful.",
  identityLabels: [
    'CURIOSITY',
    'INITIATIVE',
    'PRODUCT THINKING',
    'AI & TECH EXPLORATION',
  ],
  microcopy: {
    preloader: 'PREPARING SOMETHING DIFFERENT...',
    cursorDefault: 'EXPLORE',
    projectsHover: 'DISCOVER THE PROJECT',
    researchHover: 'EXPLORE THE UNKNOWN',
    collaboration: "LET'S BUILD TOGETHER",
    contact: 'START A CONVERSATION',
    footerTagline: 'BUILT WITH CURIOSITY. DRIVEN BY POSSIBILITY.',
    notFound: 'Looks like we entered another universe.',
    loading: 'Connecting ideas...',
    successMessage: "Message received. Let's see where this takes us.",
  },
  seo: {
    homeTitle:
      'Nithin Teja | Product Builder, AI Explorer & Technology Enthusiast',
    homeDescription:
      "Explore Nithin Teja's portfolio featuring AI projects, product development, technology experiments, research, product thinking and creative digital experiences.",
    homeOgTitle: 'Nithin Teja — Exploring. Thinking. Building.',
    homeOgDescription:
      'A curious mind exploring technology, AI, product ideas, research and building digital experiences.',
  },
  contact: {
    email: 'iamnithinteja000@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/ankam-nithin-teja-646116325/',
    githubUrl: 'https://github.com/Nithinteja000',
    instagramUrl: 'https://www.instagram.com/iamnithinteja000/',
    instagramHandle: 'iamnithinteja000',
    location: 'Hyderabad, India',
  },
} as const;

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/projects' },
  { label: 'Research', href: '/research' },
  { label: 'Interests', href: '/interests' },
  { label: 'Education', href: '/education' },
  { label: 'Process', href: '/process' },
  { label: 'Collaboration', href: '/collaboration' },
  { label: 'Contact', href: '/contact' },
] as const;

export const SECONDARY_NAV_ITEMS = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Services', href: '/services' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Interests', href: '/interests' },
  { label: 'Education', href: '/education' },
] as const;

export const MOTION_TOKENS = {
  durations: {
    fast: 0.2,
    base: 0.4,
    slow: 0.8,
    cinematic: 1.2,
  },
  easings: {
    default: 'power2.out',
    cinematic: 'power3.inOut',
    reveal: 'expo.out',
    framerDefault: [0.22, 1, 0.36, 1] as const,
  },
} as const;

export const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Discover',
    cue: 'Curiosity & Context',
    summary:
      'Understand the problem, ask questions, and explore the possibilities.',
    visualState: 'Scanning the problem space for root causes and hidden signals',
  },
  {
    number: '02',
    title: 'Think',
    cue: 'Direction & Synthesis',
    summary:
      'Connect ideas, challenge assumptions, and define the direction.',
    visualState: 'Connecting cross-disciplinary insights into a focused thesis',
  },
  {
    number: '03',
    title: 'Design',
    cue: 'Systems & Blueprints',
    summary:
      'Turn concepts into experiences, systems, and practical plans.',
    visualState: 'Translating direction into user journeys and clear architecture',
  },
  {
    number: '04',
    title: 'Build',
    cue: 'Hands-On Creation',
    summary:
      'Experiment, create, test, and bring the idea to life.',
    visualState: 'Engineering interactive prototypes and real working products',
  },
  {
    number: '05',
    title: 'Refine',
    cue: 'Feedback & Craft',
    summary:
      'Learn from feedback, improve the details, and make it better.',
    visualState: 'Iterating on usability, edge cases, and execution quality',
  },
  {
    number: '06',
    title: 'Launch & Learn',
    cue: 'Reality & Evolution',
    summary:
      'Put it into the world, learn from reality, and keep evolving.',
    visualState: 'Shipping to real users and turning outcomes into new curiosity',
  },
] as const;

export const ANALYTICS_EVENTS = [
  'hero_cta_clicked',
  'navigation_clicked',
  'project_opened',
  'project_filter_changed',
  'github_clicked',
  'live_demo_clicked',
  'resume_downloaded',
  'research_opened',
  'collaboration_form_started',
  'collaboration_form_submitted',
  'contact_clicked',
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];
