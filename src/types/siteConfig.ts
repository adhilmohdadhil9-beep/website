import type {
  ProjectItem,
  ServiceItem,
  TeamMember,
  TestimonialItem,
  WhyUsPillar,
  WhyUsStat,
} from '../data/siteData';

export type BuiltInSectionKey =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'why-us'
  | 'team'
  | 'testimonials'
  | 'contact';

export interface CustomPageData {
  id: string;
  eyebrow: string;
  headline: string;
  headlineHighlight: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface PageEntry {
  id: string;
  kind: 'builtin' | 'custom';
  builtinKey?: BuiltInSectionKey;
  title: string;
  navLabel: string;
  showInNav: boolean;
  deleted: boolean;
  custom?: CustomPageData;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface SocialLinks {
  linkedin: string;
  x: string;
  instagram: string;
  dribbble: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    logoUrl: string;
    navCtaLabel: string;
    footerDescription: string;
    footerNavHeading: string;
    footerServicesHeading: string;
    footerContactHeading: string;
    copyrightText: string;
    footerLocationNote: string;
    showFooter: boolean;
  };
  pages: PageEntry[];
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineHighlight1: string;
    headlineMiddle: string;
    headlineHighlight2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { id: string; value: string; suffix: string; label: string }[];
  };
  about: {
    badge: string;
    stamp: string;
    artworkPillars: [string, string, string, string];
    artworkTitle: string;
    artworkSubtitle: string;
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    overview: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    stats: StatItem[];
  };
  servicesSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    intro: string;
    learnMoreLabel: string;
    items: ServiceItem[];
  };
  portfolioSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    allCategoryLabel: string;
    viewProjectLabel: string;
    items: ProjectItem[];
  };
  whyUsSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    stats: WhyUsStat[];
    pillars: WhyUsPillar[];
  };
  teamSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    intro: string;
    members: TeamMember[];
  };
  testimonialsSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    items: TestimonialItem[];
  };
  contactSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    intro: string;
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    addressLabel: string;
    address: string;
    hours: string;
    socialHeading: string;
    socials: SocialLinks;
    formNameLabel: string;
    formNamePlaceholder: string;
    formEmailLabel: string;
    formEmailPlaceholder: string;
    formPhoneLabel: string;
    formPhonePlaceholder: string;
    formServiceLabel: string;
    formServicePlaceholder: string;
    formMessageLabel: string;
    formMessagePlaceholder: string;
    privacyNote: string;
    submitButtonLabel: string;
    confirmHeadingPrefix: string;
    confirmAnotherLabel: string;
  };
}

export interface InquiryRecord {
  id: string;
  reference: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
  read: boolean;
}
