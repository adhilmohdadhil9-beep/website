export type ServiceIconKey =
  | 'globe'
  | 'sparkles'
  | 'megaphone'
  | 'layers'
  | 'trending'
  | 'film';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: ServiceIconKey;
  deliverables: string[];
  timeline: string;
  outcome: string;
  featured?: boolean;
}

export type ProjectCategory = 'All' | 'Web Platforms' | 'Brand & PR' | 'Mobile Apps' | 'Growth Campaigns';

export type ProjectPreviewVariant =
  | 'fintech-dashboard'
  | 'architectural-launch'
  | 'mobility-app'
  | 'press-engine'
  | 'commerce-flagship'
  | 'analytics-suite';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  shortDescription: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  previewVariant: ProjectPreviewVariant;
}

export interface WhyUsStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface WhyUsPillar {
  index: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  specialty: string;
  accentAngle: number;
  bio: string;
  socials: {
    linkedin: string;
    x: string;
    instagram?: string;
    dribbble?: string;
  };
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
  quote: string;
  impact: string;
}

export const COMPANY_INFO = {
  name: 'FOUR PR Media',
  tagline: 'We turn ideas into digital experiences.',
  description:
    'A creative technology, brand strategy, and public relations company crafting digital products and campaigns built for measurable growth.',
  email: 'hello@fourprmedia.com',
  phone: '+1 (415) 890-4420',
  address: '548 Market Street, Suite 412, San Francisco, CA 94104',
  hours: 'Mon – Fri, 9:00 AM – 6:30 PM PST',
  socials: {
    linkedin: 'https://linkedin.com',
    x: 'https://x.com',
    instagram: 'https://instagram.com',
    dribbble: 'https://dribbble.com',
  },
};

export const ABOUT_STATS = [
  { value: 180, suffix: '+', label: 'Projects Completed', detail: 'Web, mobile & PR launches' },
  { value: 94, suffix: '+', label: 'Clients Served', detail: 'Startups to global brands' },
  { value: 11, suffix: ' yrs', label: 'Years of Experience', detail: 'Founded in 2015' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    title: 'Web Engineering & Platforms',
    shortDescription:
      'High-speed marketing sites, custom web applications, and commerce platforms engineered for conversion and scale.',
    fullDescription:
      'We architect resilient, accessible web systems built with modern frameworks, sub-second rendering performance, and maintainable design systems. From flagship corporate sites to complex client portals, every line is crafted to turn visitors into qualified pipeline.',
    icon: 'globe',
    deliverables: [
      'Responsive Frontend & Backend Architecture',
      'Custom CMS & Content Workflows',
      'Core Web Vitals & SEO Foundation',
      'Analytics & Conversion Tracking',
    ],
    timeline: '6–10 weeks',
    outcome: '+140% average conversion lift post-launch',
    featured: true,
  },
  {
    id: 'brand-identity',
    index: '02',
    title: 'Brand Identity & Design Systems',
    shortDescription:
      'Distinctive visual identities, editorial typography, and reusable UI libraries that command immediate recognition.',
    fullDescription:
      'We shape brands from strategic positioning through tactile visual execution. You leave with a coherent identity system, product-ready component tokens, and practical brand guidelines your internal team can run with immediately.',
    icon: 'layers',
    deliverables: [
      'Positioning & Messaging Framework',
      'Logo Suite, Color & Typography System',
      'UI Design System & Figma Library',
      'Editorial & Launch Asset Templates',
    ],
    timeline: '4–6 weeks',
    outcome: 'Consistent brand recall across 10+ channels',
  },
  {
    id: 'public-relations',
    index: '03',
    title: 'Strategic PR & Media Placement',
    shortDescription:
      'Targeted press outreach, founder positioning, and launch communications that earn high-authority editorial coverage.',
    fullDescription:
      'True to our FOUR PR heritage, we translate product milestones into compelling stories journalists want to cover. We build proactive media calendars, executive thought leadership, and crisis-ready communication playbooks.',
    icon: 'megaphone',
    deliverables: [
      'Media Angle & Press Kit Production',
      'Tier-1 Tech & Business Pitching',
      'Executive Op-Ed & Podcast Placement',
      'Launch Day Newsroom Coordination',
    ],
    timeline: 'Ongoing / 90-day sprint',
    outcome: '38M+ earned media impressions last year',
    featured: true,
  },
  {
    id: 'ui-ux-design',
    index: '04',
    title: 'Product UX & Prototyping',
    shortDescription:
      'Research-driven user flows, interactive prototypes, and refined interfaces for web and mobile software products.',
    fullDescription:
      'Before writing a single line of production code, we map user behavior, validate wireframes, and test high-fidelity clickable prototypes. The result is intuitive software that shortens onboarding and reduces support tickets.',
    icon: 'sparkles',
    deliverables: [
      'User Journey Mapping & IA Audits',
      'Interactive Figma Prototypes',
      'Usability Testing & Iteration',
      'Developer-Ready Interaction Specs',
    ],
    timeline: '3–5 weeks',
    outcome: '42% faster task completion in client apps',
  },
  {
    id: 'performance-growth',
    index: '05',
    title: 'Digital Growth & Performance',
    shortDescription:
      'Paid acquisition funnels, search strategy, and full-funnel attribution focused on real revenue rather than vanity clicks.',
    fullDescription:
      'We connect creative storytelling with disciplined experimentation. By pairing sharp landing pages with structured paid social, search campaigns, and CRM automation, we turn attention into predictable customer acquisition.',
    icon: 'trending',
    deliverables: [
      'Multi-Channel Paid Campaign Ops',
      'Technical & Editorial SEO Programs',
      'Landing Page A/B Testing Sprints',
      'Monthly Pipeline & CAC Reporting',
    ],
    timeline: 'Monthly retainer',
    outcome: '3.6x blended return on ad spend',
  },
  {
    id: 'motion-content',
    index: '06',
    title: 'Creative Content & Motion',
    shortDescription:
      'Product launch films, 3D visual storytelling, and campaign content engineered for social feeds and keynote stages.',
    fullDescription:
      'Modern attention is won in the first two seconds. Our directors and motion designers produce crisp product teasers, interactive hero sequences, and modular social cuts tailored to every screen size.',
    icon: 'film',
    deliverables: [
      'Launch Film Direction & Motion',
      '3D Abstract Product Visuals',
      'Social Campaign Cutdowns',
      'Keynote & Investor Deck Design',
    ],
    timeline: '2–5 weeks',
    outcome: '4.2x higher engagement vs static posts',
  },
];

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Platforms',
  'Brand & PR',
  'Mobile Apps',
  'Growth Campaigns',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kestrel-treasury',
    title: 'Kestrel Treasury Portal',
    client: 'Kestrel Financial',
    category: 'Web Platforms',
    year: '2026',
    shortDescription:
      'Re-architected B2B cash-flow workspace and marketing site for a multi-currency corporate treasury platform.',
    challenge:
      'Enterprise buyers struggled to grasp Kestrel’s automated liquidity features on the legacy site, slowing qualified demo requests.',
    solution:
      'We built an interactive platform tour, real-time yield visualizations, and a modular editorial site tailored to CFO decision-makers.',
    deliverables: ['Brand Refresh', 'Interactive Web Platform', 'Design System', 'Launch PR'],
    metrics: [
      { label: 'Qualified Demos', value: '+168%' },
      { label: 'Load Time', value: '0.6s' },
      { label: 'Series B Coverage', value: '24 outlets' },
    ],
    previewVariant: 'fintech-dashboard',
  },
  {
    id: 'veridian-living',
    title: 'Veridian Architectural Launch',
    client: 'Veridian Modular Homes',
    category: 'Brand & PR',
    year: '2025',
    shortDescription:
      'Global brand identity, press campaign, and showroom launch narrative for sustainable net-zero residences.',
    challenge:
      'Entering a crowded luxury housing market required unmistakable positioning and earned credibility in architecture media.',
    solution:
      'We crafted a minimalist editorial identity, produced an executive media tour, and secured flagship design-week feature stories.',
    deliverables: ['Visual Identity', 'Media Strategy', 'Press Kit', 'Digital Showroom'],
    metrics: [
      { label: 'Earned Impressions', value: '14.2M' },
      { label: 'Waitlist Signups', value: '8,400' },
      { label: 'Press Features', value: '31 stories' },
    ],
    previewVariant: 'architectural-launch',
  },
  {
    id: 'pulseway-mobility',
    title: 'Voltra EV Companion App',
    client: 'Voltra Urban Mobility',
    category: 'Mobile Apps',
    year: '2026',
    shortDescription:
      'End-to-end UX design and connected rider experience for an electric commuter bike fleet across six cities.',
    challenge:
      'Riders abandoned onboarding during verification and struggled to locate reliable fast-swap battery stations at peak hours.',
    solution:
      'We redesigned the booking flow into three clear steps with predictive station routing and instant pass management.',
    deliverables: ['UX Research', 'iOS & Android UI', 'Interactive Prototype', 'Design QA'],
    metrics: [
      { label: 'Onboarding Completion', value: '91%' },
      { label: 'Repeat Weekly Rides', value: '+64%' },
      { label: 'App Store Rating', value: '4.9 / 5' },
    ],
    previewVariant: 'mobility-app',
  },
  {
    id: 'northstar-media-blitz',
    title: 'Northstar Security Summit PR',
    client: 'Northstar Cyber',
    category: 'Brand & PR',
    year: '2025',
    shortDescription:
      'Ninety-day thought-leadership program and flagship summit media room driving enterprise pipeline.',
    challenge:
      'Technical security research stayed buried inside whitepapers instead of shaping industry conversations.',
    solution:
      'We packaged quarterly threat indices into journalist-ready briefings, keynote visuals, and executive broadcast placements.',
    deliverables: ['PR Retainer', 'Research Reports', 'Keynote Identity', 'Social Cutdowns'],
    metrics: [
      { label: 'Tier-1 Mentions', value: '19' },
      { label: 'Share of Voice', value: '+3.1x' },
      { label: 'Inbound Leads', value: '$2.8M' },
    ],
    previewVariant: 'press-engine',
  },
  {
    id: 'monolith-audio',
    title: 'Monolith Audio Flagship Store',
    client: 'Monolith Acoustics',
    category: 'Web Platforms',
    year: '2025',
    shortDescription:
      'Direct-to-consumer product showcase and custom acoustic configurator for studio reference monitors.',
    challenge:
      'Selling precision studio hardware online required translating physical build quality and acoustic science into trust.',
    solution:
      'We designed a dark architectural storefront with room-size pairing guides, spec comparisons, and frictionless checkout.',
    deliverables: ['Commerce UX', 'Custom Web Build', '3D Visual Assets', 'CRO Testing'],
    metrics: [
      { label: 'Online Revenue', value: '+112%' },
      { label: 'Avg. Order Value', value: '+29%' },
      { label: 'Checkout Drop-off', value: '-37%' },
    ],
    previewVariant: 'commerce-flagship',
  },
  {
    id: 'solis-growth-sprint',
    title: 'Solis Cloud Demand Engine',
    client: 'Solis Energy Cloud',
    category: 'Growth Campaigns',
    year: '2026',
    shortDescription:
      'Integrated paid search, LinkedIn creative, and conversion landing system for commercial solar software.',
    challenge:
      'Rising acquisition costs across generic search keywords were eroding marketing ROI for regional sales teams.',
    solution:
      'We rebuilt vertical-specific landing pages, launched crisp motion ad series, and aligned CRM attribution end-to-end.',
    deliverables: ['Campaign Strategy', 'Landing Page System', 'Motion Ad Creative', 'Attribution'],
    metrics: [
      { label: 'Cost Per Lead', value: '-41%' },
      { label: 'Pipeline Velocity', value: '2.3x' },
      { label: 'ROAS', value: '4.1x' },
    ],
    previewVariant: 'analytics-suite',
  },
];

export const WHY_CHOOSE_STATS: WhyUsStat[] = [
  {
    id: 'retention',
    value: 96,
    suffix: '%',
    label: 'Client Retention Rate',
    context: 'Partners who stay beyond their first year',
  },
  {
    id: 'impressions',
    value: 38,
    suffix: 'M+',
    label: 'Annual Media Reach',
    context: 'Earned press & campaign impressions in 2025',
  },
  {
    id: 'lift',
    value: 3.6,
    suffix: 'x',
    label: 'Average Growth Multiple',
    context: 'Measured pipeline & conversion impact',
  },
  {
    id: 'turnaround',
    value: 48,
    suffix: 'h',
    label: 'Sprint Kickoff Speed',
    context: 'From discovery call to dedicated team',
  },
];

export const WHY_CHOOSE_PILLARS: WhyUsPillar[] = [
  {
    index: '01',
    title: 'PR Instinct Meets Engineering Precision',
    description:
      'Most agencies split storytelling from code. Our strategists, designers, engineers, and media directors sit at one table so every launch builds both cultural buzz and durable conversion.',
  },
  {
    index: '02',
    title: 'Senior-Led Execution Every Week',
    description:
      'No bait-and-switch handoffs after the pitch. You collaborate directly with principals who have shipped flagship products and global campaigns for category-defining companies.',
  },
  {
    index: '03',
    title: 'Transparent Metrics, Zero Fluff',
    description:
      'Every milestone ties to measurable outcomes: qualified demos, earned authority links, load speed, and retention—reported in plain language every Monday.',
  },
  {
    index: '04',
    title: 'Built to Scale Beyond Day One',
    description:
      'We deliver clean component libraries, documented codebases, and adaptable press kits so your brand grows effortlessly long after launch night.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'maya-chen',
    name: 'Maya Chen',
    role: 'Founder & Managing Director',
    initials: 'MC',
    specialty: 'Brand Strategy · Executive PR',
    accentAngle: 145,
    bio: 'Former tech-desk communications lead with 13 years guiding global launches across SaaS, climate tech, and consumer hardware.',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'david-okonkwo',
    name: 'David Okonkwo',
    role: 'Head of Creative Technology',
    initials: 'DO',
    specialty: 'Web Architecture · Motion',
    accentAngle: 210,
    bio: 'Full-stack engineer and interactive director specializing in high-performance web platforms and real-time browser experiences.',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
      dribbble: 'https://dribbble.com',
    },
  },
  {
    id: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Creative Director',
    initials: 'ER',
    specialty: 'Design Systems · Identity',
    accentAngle: 115,
    bio: 'Editorial designer obsessed with typographic hierarchy, crisp visual systems, and timeless digital craftsmanship.',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
      dribbble: 'https://dribbble.com',
    },
  },
  {
    id: 'julian-patel',
    name: 'Julian Patel',
    role: 'Director of Growth & Media',
    initials: 'JP',
    specialty: 'Performance · Attribution',
    accentAngle: 175,
    bio: 'Growth strategist turning earned authority and creative testing into repeatable B2B and consumer revenue engines.',
    socials: {
      linkedin: 'https://linkedin.com',
      x: 'https://x.com',
      instagram: 'https://instagram.com',
    },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Claire Henderson',
    role: 'VP of Marketing',
    company: 'Kestrel Financial',
    initials: 'CH',
    rating: 5,
    quote:
      'FOUR PR Media rebuilt our entire digital presence alongside our Series B announcement. Within ninety days, inbound enterprise demos more than doubled and every major trade outlet picked up our story.',
    impact: '+168% qualified demos in 90 days',
  },
  {
    id: 't-2',
    name: 'Marcus Lindholm',
    role: 'Co-Founder & CEO',
    company: 'Monolith Acoustics',
    initials: 'ML',
    rating: 5,
    quote:
      'Rarely do you find a team equally fluent in luxury visual direction and hard-nosed conversion engineering. Our new storefront feels unmistakably flagship and lifted average order value immediately.',
    impact: '+112% direct online revenue',
  },
  {
    id: 't-3',
    name: 'Priya Nair',
    role: 'Chief Product Officer',
    company: 'Voltra Urban Mobility',
    initials: 'PN',
    rating: 5,
    quote:
      'They listened to real riders, cut our onboarding flow in half, and shipped a design system our engineers genuinely love working in. Support tickets dropped from the very first release.',
    impact: '91% onboarding completion rate',
  },
];
