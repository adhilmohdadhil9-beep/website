import type { CustomPageData, InquiryRecord, PageEntry, SiteConfig } from '../types/siteConfig';

export const SITE_CONFIG_STORAGE_KEY = 'fourpr_site_config_v1';
export const INQUIRIES_STORAGE_KEY = 'fourpr_inquiries_v1';

export interface MultiClickResult {
  timestamps: number[];
  unlocked: boolean;
  remaining: number;
  count: number;
}

/**
 * Tracks rapid clicks within a rolling window. When `requiredClicks` occur
 * inside `windowMs`, `unlocked` returns true and resets the click buffer.
 */
export function registerMultiClick(
  existingTimestamps: number[],
  now: number,
  requiredClicks = 4,
  windowMs = 2400
): MultiClickResult {
  const recent = existingTimestamps.filter((t) => now - t <= windowMs);
  const next = [...recent, now];
  if (next.length >= requiredClicks) {
    return {
      timestamps: [],
      unlocked: true,
      remaining: 0,
      count: requiredClicks,
    };
  }
  return {
    timestamps: next,
    unlocked: false,
    remaining: requiredClicks - next.length,
    count: next.length,
  };
}

export function moveItemInArray<T>(
  items: T[],
  index: number,
  direction: 'up' | 'down'
): T[] {
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (index < 0 || index >= items.length || targetIndex < 0 || targetIndex >= items.length) {
    return items;
  }
  const copy = [...items];
  const [moved] = copy.splice(index, 1);
  copy.splice(targetIndex, 0, moved);
  return copy;
}

export function deletePageFromConfig(
  config: SiteConfig,
  pageId: string,
  permanent = false
): SiteConfig {
  if (permanent) {
    return {
      ...config,
      pages: config.pages.filter((page) => page.id !== pageId),
    };
  }
  return {
    ...config,
    pages: config.pages.map((page) =>
      page.id === pageId ? { ...page, deleted: true } : page
    ),
  };
}

export function restorePageInConfig(config: SiteConfig, pageId: string): SiteConfig {
  return {
    ...config,
    pages: config.pages.map((page) =>
      page.id === pageId ? { ...page, deleted: false } : page
    ),
  };
}

export function movePageInConfig(
  config: SiteConfig,
  pageId: string,
  direction: 'up' | 'down'
): SiteConfig {
  const activeIndices = config.pages
    .map((p, idx) => (!p.deleted ? idx : -1))
    .filter((idx) => idx >= 0);
  const activePos = activeIndices.findIndex((idx) => config.pages[idx].id === pageId);
  if (activePos === -1) return config;

  const swapActivePos = direction === 'up' ? activePos - 1 : activePos + 1;
  if (swapActivePos < 0 || swapActivePos >= activeIndices.length) return config;

  const idxA = activeIndices[activePos];
  const idxB = activeIndices[swapActivePos];
  const nextPages = [...config.pages];
  const temp = nextPages[idxA];
  nextPages[idxA] = nextPages[idxB];
  nextPages[idxB] = temp;

  return {
    ...config,
    pages: nextPages,
  };
}

export function slugifyPageId(title: string, existingIds: string[]): string {
  const base =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'custom-page';
  let candidate = base;
  let suffix = 2;
  while (existingIds.includes(candidate)) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
}

export function addCustomPageToConfig(
  config: SiteConfig,
  title: string,
  navLabel?: string
): SiteConfig {
  const cleanTitle = title.trim() || 'New Page';
  const id = slugifyPageId(
    cleanTitle,
    config.pages.map((p) => p.id)
  );
  const custom: CustomPageData = {
    id,
    eyebrow: cleanTitle,
    headline: cleanTitle,
    headlineHighlight: 'built around your story.',
    body: 'Edit this page directly from the Admin Studio. You can update every word, add a call-to-action button, reorder its position, or delete it whenever you like.',
    ctaLabel: 'Get in Touch',
    ctaHref: '#contact',
  };
  const newEntry: PageEntry = {
    id,
    kind: 'custom',
    title: cleanTitle,
    navLabel: (navLabel ?? cleanTitle).trim() || cleanTitle,
    showInNav: true,
    deleted: false,
    custom,
  };
  return {
    ...config,
    pages: [...config.pages, newEntry],
  };
}

export function normalizeImportedConfig(
  raw: unknown,
  fallback: SiteConfig
): SiteConfig | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const candidate = raw as Partial<SiteConfig>;
  if (
    !candidate.brand ||
    !Array.isArray(candidate.pages) ||
    !candidate.hero ||
    !candidate.about ||
    !candidate.servicesSection ||
    !candidate.portfolioSection ||
    !candidate.whyUsSection ||
    !candidate.teamSection ||
    !candidate.testimonialsSection ||
    !candidate.contactSection
  ) {
    return null;
  }
  return {
    ...fallback,
    ...candidate,
    brand: { ...fallback.brand, ...candidate.brand },
    hero: { ...fallback.hero, ...candidate.hero },
    about: { ...fallback.about, ...candidate.about },
    servicesSection: { ...fallback.servicesSection, ...candidate.servicesSection },
    portfolioSection: { ...fallback.portfolioSection, ...candidate.portfolioSection },
    whyUsSection: { ...fallback.whyUsSection, ...candidate.whyUsSection },
    teamSection: { ...fallback.teamSection, ...candidate.teamSection },
    testimonialsSection: { ...fallback.testimonialsSection, ...candidate.testimonialsSection },
    contactSection: {
      ...fallback.contactSection,
      ...candidate.contactSection,
      socials: {
        ...fallback.contactSection.socials,
        ...(candidate.contactSection.socials ?? {}),
      },
    },
  };
}

export function loadSiteConfig(
  storage: Pick<Storage, 'getItem'> | null,
  fallback: SiteConfig
): SiteConfig {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(SITE_CONFIG_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return normalizeImportedConfig(parsed, fallback) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveSiteConfig(
  storage: Pick<Storage, 'setItem'> | null,
  config: SiteConfig
): void {
  if (!storage) return;
  try {
    storage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadInquiries(storage: Pick<Storage, 'getItem'> | null): InquiryRecord[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiries(
  storage: Pick<Storage, 'setItem'> | null,
  inquiries: InquiryRecord[]
): void {
  if (!storage) return;
  try {
    storage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
