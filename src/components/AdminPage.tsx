import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Briefcase,
  Check,
  Database,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FolderKanban,
  Home,
  Inbox,
  Info,
  Layers,
  Mail,
  Menu,
  MessageSquareQuote,
  Palette,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { cloneDefaultSiteConfig } from '../data/defaultSiteConfig';
import type {
  ProjectCategory,
  ProjectPreviewVariant,
  ServiceIconKey,
} from '../data/siteData';
import type { InquiryRecord, SiteConfig } from '../types/siteConfig';
import {
  addCustomPageToConfig,
  deletePageFromConfig,
  moveItemInArray,
  movePageInConfig,
  normalizeImportedConfig,
  restorePageInConfig,
} from '../utils/adminLogic';
import {
  AdminInput,
  AdminItemToolbar,
  AdminNumberInput,
  AdminPanelCard,
  AdminSelect,
  AdminTextarea,
} from './AdminFieldPrimitives';
import { Logo } from './Logo';

type AdminTabId =
  | 'pages'
  | 'brand'
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'why-us'
  | 'team'
  | 'testimonials'
  | 'contact'
  | 'inquiries'
  | 'backup';

const SERVICE_ICON_OPTIONS: { value: ServiceIconKey; label: string }[] = [
  { value: 'globe', label: 'Globe (Web)' },
  { value: 'layers', label: 'Layers (Brand)' },
  { value: 'megaphone', label: 'Megaphone (PR)' },
  { value: 'sparkles', label: 'Sparkles (UX)' },
  { value: 'trending', label: 'Trending (Growth)' },
  { value: 'film', label: 'Film (Motion)' },
];

const PROJECT_CATEGORY_OPTIONS: { value: Exclude<ProjectCategory, 'All'>; label: string }[] = [
  { value: 'Web Platforms', label: 'Web Platforms' },
  { value: 'Brand & PR', label: 'Brand & PR' },
  { value: 'Mobile Apps', label: 'Mobile Apps' },
  { value: 'Growth Campaigns', label: 'Growth Campaigns' },
];

const PREVIEW_VARIANT_OPTIONS: { value: ProjectPreviewVariant; label: string }[] = [
  { value: 'fintech-dashboard', label: 'Fintech Chart Dashboard' },
  { value: 'architectural-launch', label: 'Editorial Brand Showcase' },
  { value: 'mobility-app', label: 'Mobile Companion Frames' },
  { value: 'press-engine', label: 'Press Briefing Stack' },
  { value: 'commerce-flagship', label: 'Hardware Storefront' },
  { value: 'analytics-suite', label: 'Growth Bar Analytics' },
];

interface AdminPageProps {
  config: SiteConfig;
  inquiries: InquiryRecord[];
  onChangeConfig: (next: SiteConfig) => void;
  onChangeInquiries: (next: InquiryRecord[]) => void;
  onExit: () => void;
}

export function AdminPage({
  config,
  inquiries,
  onChangeConfig,
  onChangeInquiries,
  onExit,
}: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<AdminTabId>('pages');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [newPageTitle, setNewPageTitle] = useState('');
  const [editingCustomPageId, setEditingCustomPageId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const statusTimerRef = useRef<number | null>(null);

  const unreadCount = inquiries.filter((i) => !i.read).length;

  useEffect(() => {
    return () => {
      if (statusTimerRef.current !== null) {
        window.clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
      statusTimerRef.current = null;
    }, 3000);
  };

  const tabs: { id: AdminTabId; label: string; keywords: string; Icon: typeof Layers }[] = [
    { id: 'pages', label: 'Pages & Sections', keywords: 'delete restore add custom page order nav menu', Icon: Layers },
    { id: 'brand', label: 'Brand & Footer', keywords: 'logo name copyright footer navigation cta', Icon: Palette },
    { id: 'home', label: 'Hero Section', keywords: 'headline title turn ideas digital experiences cta button stats', Icon: Home },
    { id: 'about', label: 'About Company', keywords: 'mission vision overview pillars stats monograph', Icon: Info },
    { id: 'services', label: 'Services', keywords: 'capabilities deliverables timeline outcome learn more', Icon: Briefcase },
    { id: 'portfolio', label: 'Portfolio', keywords: 'works projects case study metrics categories', Icon: FolderKanban },
    { id: 'why-us', label: 'Why Choose Us', keywords: 'stats counters pillars advantages retention', Icon: Sparkles },
    { id: 'team', label: 'Our Team', keywords: 'members leadership bio socials linkedin', Icon: Users },
    { id: 'testimonials', label: 'Testimonials', keywords: 'reviews quotes ratings clients stars', Icon: MessageSquareQuote },
    { id: 'contact', label: 'Contact & Form', keywords: 'email phone address hours form labels placeholders socials', Icon: Mail },
    { id: 'inquiries', label: `Inquiries${unreadCount ? ` (${unreadCount})` : ''}`, keywords: 'messages leads submissions inbox', Icon: Inbox },
    { id: 'backup', label: 'Backup & Reset', keywords: 'export import json restore defaults', Icon: Database },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleTabs = normalizedQuery
    ? tabs.filter(
        (t) =>
          t.label.toLowerCase().includes(normalizedQuery) ||
          t.keywords.toLowerCase().includes(normalizedQuery)
      )
    : tabs;

  const activePages = config.pages.filter((p) => !p.deleted);
  const deletedPages = config.pages.filter((p) => p.deleted);
  const editingCustomPage = config.pages.find((p) => p.id === editingCustomPageId && p.kind === 'custom');

  const handleAddCustomPage = () => {
    const title = newPageTitle.trim() || 'New Section';
    const next = addCustomPageToConfig(config, title, title);
    onChangeConfig(next);
    const created = next.pages[next.pages.length - 1];
    setNewPageTitle('');
    setEditingCustomPageId(created.id);
    flashStatus(`Added page "${created.title}"`);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fourpr-media-site-config.json';
    a.click();
    URL.revokeObjectURL(url);
    flashStatus('Exported JSON backup');
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const valid = normalizeImportedConfig(parsed, cloneDefaultSiteConfig());
        if (!valid) {
          flashStatus('Invalid backup file structure');
          return;
        }
        onChangeConfig(valid);
        flashStatus('Imported site configuration');
      } catch {
        flashStatus('Could not parse JSON file');
      }
    };
    reader.readAsText(file);
  };

  const selectTab = (id: AdminTabId) => {
    setActiveTab(id);
    setEditingCustomPageId(null);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-pure-black text-white" data-testid="admin-page">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-emerald-brand/25 bg-pure-black/92 backdrop-blur-xl">
        <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label={sidebarOpen ? 'Close admin menu' : 'Open admin menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-obsidian text-white lg:hidden"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Logo size="sm" logoUrl={config.brand.logoUrl} name={config.brand.name} />
            <span className="hidden h-5 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
            <span className="hidden font-display text-xs font-semibold tracking-[0.14em] text-emerald-brand sm:inline">
              ADMIN STUDIO
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className="hidden items-center gap-1.5 text-xs text-emerald-light/85 md:inline-flex"
              role="status"
            >
              <Check className="h-3.5 w-3.5 text-emerald-brand" aria-hidden="true" />
              {statusMessage ?? 'Auto-saved locally'}
            </span>
            <button
              type="button"
              onClick={onExit}
              className="btn-emerald-primary inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-sm px-4 py-2 text-xs font-semibold sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Site
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 top-16 z-20 bg-pure-black/70 backdrop-blur-[2px] lg:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-16 left-0 z-30 w-72 shrink-0 overflow-y-auto border-r border-white/10 bg-obsidian px-4 py-5 transition-transform duration-200 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="relative mb-5">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Jump to any section..."
              aria-label="Search admin sections"
              className="min-h-[40px] w-full rounded-sm border border-white/12 bg-pure-black/85 pl-9 pr-3 text-xs text-white placeholder:text-white/35 focus:border-emerald-brand focus:outline-none"
            />
          </div>

          <nav aria-label="Admin sections" className="space-y-1">
            {visibleTabs.map(({ id, label, Icon }) => {
              const selected = activeTab === id && !editingCustomPageId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectTab(id)}
                  className={`flex min-h-[42px] w-full items-center gap-3 rounded-sm px-3 text-left text-sm font-medium transition-colors ${
                    selected
                      ? 'bg-emerald-brand/15 text-emerald-light border border-emerald-brand/40'
                      : 'border border-transparent text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${selected ? 'text-emerald-brand' : 'text-white/45'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 border-t border-white/10 pt-5 text-[11px] leading-relaxed text-white/45">
            Tip: On the live website, click the <span className="text-emerald-light">FOUR PR Media logo 4 times</span> anytime to reopen this Admin Studio.
          </div>
        </aside>

        {/* Main Editor Area */}
        <main className="min-w-0 flex-1 px-4 py-7 md:px-8 md:py-9">
          {statusMessage && (
            <div className="mb-5 rounded-sm border border-emerald-brand/40 bg-emerald-deep/40 px-4 py-2.5 text-xs font-medium text-emerald-light md:hidden">
              {statusMessage}
            </div>
          )}

          {/* Custom Page Editor */}
          {editingCustomPage && editingCustomPage.custom && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <button
                    type="button"
                    onClick={() => setEditingCustomPageId(null)}
                    className="mb-2 inline-flex items-center gap-1.5 text-xs text-emerald-brand hover:text-emerald-light"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Pages &amp; Sections
                  </button>
                  <h1 className="font-display text-2xl font-semibold text-white">
                    Editing Page: {editingCustomPage.title}
                  </h1>
                </div>
              </div>

              <AdminPanelCard title="Custom Page Content">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Page Title (Internal)"
                    value={editingCustomPage.title}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        pages: config.pages.map((p) =>
                          p.id === editingCustomPage.id ? { ...p, title: v } : p
                        ),
                      })
                    }
                  />
                  <AdminInput
                    label="Navigation Label"
                    value={editingCustomPage.navLabel}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        pages: config.pages.map((p) =>
                          p.id === editingCustomPage.id ? { ...p, navLabel: v } : p
                        ),
                      })
                    }
                  />
                </div>
                <AdminInput
                  label="Eyebrow"
                  value={editingCustomPage.custom.eyebrow}
                  onChange={(v) =>
                    onChangeConfig({
                      ...config,
                      pages: config.pages.map((p) =>
                        p.id === editingCustomPage.id && p.custom
                          ? { ...p, custom: { ...p.custom, eyebrow: v } }
                          : p
                      ),
                    })
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Headline"
                    value={editingCustomPage.custom.headline}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        pages: config.pages.map((p) =>
                          p.id === editingCustomPage.id && p.custom
                            ? { ...p, custom: { ...p.custom, headline: v } }
                            : p
                        ),
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={editingCustomPage.custom.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        pages: config.pages.map((p) =>
                          p.id === editingCustomPage.id && p.custom
                            ? { ...p, custom: { ...p.custom, headlineHighlight: v } }
                            : p
                        ),
                      })
                    }
                  />
                </div>
                <AdminTextarea
                  label="Page Body Copy"
                  rows={5}
                  value={editingCustomPage.custom.body}
                  onChange={(v) =>
                    onChangeConfig({
                      ...config,
                      pages: config.pages.map((p) =>
                        p.id === editingCustomPage.id && p.custom
                          ? { ...p, custom: { ...p.custom, body: v } }
                          : p
                      ),
                    })
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Button Label (Leave blank to hide)"
                    value={editingCustomPage.custom.ctaLabel}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        pages: config.pages.map((p) =>
                          p.id === editingCustomPage.id && p.custom
                            ? { ...p, custom: { ...p.custom, ctaLabel: v } }
                            : p
                        ),
                      })
                    }
                  />
                  <AdminInput
                    label="Button Link"
                    value={editingCustomPage.custom.ctaHref}
                    placeholder="#contact or https://..."
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        pages: config.pages.map((p) =>
                          p.id === editingCustomPage.id && p.custom
                            ? { ...p, custom: { ...p.custom, ctaHref: v } }
                            : p
                        ),
                      })
                    }
                  />
                </div>
              </AdminPanelCard>
            </div>
          )}

          {/* Tab: PAGES & SECTIONS */}
          {!editingCustomPage && activeTab === 'pages' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Pages &amp; Sections
                </h1>
                <p className="mt-1.5 text-sm text-white/62">
                  Reorder, rename, hide from navigation, add new custom pages, or delete any page from your live website.
                </p>
              </div>

              <AdminPanelCard
                title="Active Pages on Live Website"
                subtitle={`${activePages.length} active · Changes apply immediately`}
              >
                <div className="space-y-3">
                  {activePages.length === 0 ? (
                    <p className="rounded-sm border border-dashed border-white/15 py-8 text-center text-sm text-white/55">
                      All pages are currently deleted. Restore any page below or add a new one.
                    </p>
                  ) : (
                    activePages.map((page, idx) => (
                      <div
                        key={page.id}
                        className="flex flex-col gap-3 rounded-sm border border-white/10 bg-pure-black/60 p-4 md:flex-row md:items-center md:justify-between"
                      >
                        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                          <span className="font-display text-xs text-emerald-brand tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display text-sm font-semibold text-white">
                              {page.title}
                            </p>
                            <p className="text-[11px] text-white/45">
                              {page.kind === 'custom' ? 'Custom page' : 'Built-in page'} · Anchor #{page.id}
                            </p>
                          </div>
                          <input
                            type="text"
                            value={page.navLabel}
                            aria-label={`Navigation label for ${page.title}`}
                            onChange={(e) =>
                              onChangeConfig({
                                ...config,
                                pages: config.pages.map((p) =>
                                  p.id === page.id ? { ...p, navLabel: e.target.value } : p
                                ),
                              })
                            }
                            className="w-full rounded-sm border border-white/12 bg-obsidian px-3 py-1.5 text-xs text-white focus:border-emerald-brand focus:outline-none sm:w-36"
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeConfig({
                                ...config,
                                pages: config.pages.map((p) =>
                                  p.id === page.id ? { ...p, showInNav: !p.showInNav } : p
                                ),
                              })
                            }
                            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border px-2.5 text-xs font-medium transition-colors ${
                              page.showInNav
                                ? 'border-emerald-brand/40 bg-emerald-deep/40 text-emerald-light'
                                : 'border-white/12 text-white/55 hover:text-white'
                            }`}
                          >
                            {page.showInNav ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                            {page.showInNav ? 'In Nav' : 'Hidden'}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (page.kind === 'custom') {
                                setEditingCustomPageId(page.id);
                              } else if (page.builtinKey) {
                                setActiveTab(page.builtinKey);
                              }
                            }}
                            className="inline-flex min-h-[34px] items-center rounded-sm border border-white/15 px-3 text-xs font-medium text-white/85 transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                          >
                            Edit Content
                          </button>

                          <button
                            type="button"
                            onClick={() => onChangeConfig(movePageInConfig(config, page.id, 'up'))}
                            disabled={idx === 0}
                            aria-label={`Move ${page.title} up`}
                            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-sm border border-white/12 text-white/70 hover:border-emerald-brand hover:text-emerald-brand disabled:opacity-30"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onChangeConfig(movePageInConfig(config, page.id, 'down'))}
                            disabled={idx === activePages.length - 1}
                            aria-label={`Move ${page.title} down`}
                            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-sm border border-white/12 text-white/70 hover:border-emerald-brand hover:text-emerald-brand disabled:opacity-30"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onChangeConfig(deletePageFromConfig(config, page.id));
                              flashStatus(`Deleted "${page.title}"`);
                            }}
                            aria-label={`Delete page ${page.title}`}
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-rose-400/30 px-2.5 text-xs font-medium text-rose-300 transition-colors hover:border-rose-400 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Add custom page bar */}
                <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
                  <input
                    type="text"
                    value={newPageTitle}
                    onChange={(e) => setNewPageTitle(e.target.value)}
                    placeholder="New custom page title (e.g. Careers, Pricing, FAQ)..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddCustomPage();
                    }}
                    className="min-h-[42px] flex-1 rounded-sm border border-white/12 bg-pure-black/85 px-3.5 text-sm text-white placeholder:text-white/35 focus:border-emerald-brand focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomPage}
                    className="btn-emerald-primary inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm px-5 text-sm font-semibold"
                  >
                    <FilePlus2 className="h-4 w-4" />
                    Add Custom Page
                  </button>
                </div>
              </AdminPanelCard>

              {/* Deleted Pages Restore Section */}
              {deletedPages.length > 0 && (
                <AdminPanelCard
                  title="Deleted Pages"
                  subtitle="Restore any removed page anytime, or permanently delete custom pages"
                >
                  <div className="space-y-2.5">
                    {deletedPages.map((page) => (
                      <div
                        key={page.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-white/10 bg-pure-black/45 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-white/75 line-through">{page.title}</p>
                          <p className="text-[11px] text-white/40">
                            {page.kind === 'custom' ? 'Custom page' : 'Built-in page'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onChangeConfig(restorePageInConfig(config, page.id));
                              flashStatus(`Restored "${page.title}"`);
                            }}
                            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-emerald-brand/40 bg-emerald-deep/35 px-3 text-xs font-medium text-emerald-light hover:bg-emerald-brand hover:text-pure-black"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Restore
                          </button>
                          {page.kind === 'custom' && (
                            <button
                              type="button"
                              onClick={() => {
                                onChangeConfig(deletePageFromConfig(config, page.id, true));
                                flashStatus(`Permanently deleted "${page.title}"`);
                              }}
                              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-rose-400/35 px-3 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                            >
                              Delete Forever
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </AdminPanelCard>
              )}
            </div>
          )}

          {/* Tab: BRAND & FOOTER */}
          {!editingCustomPage && activeTab === 'brand' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Brand &amp; Footer
                </h1>
                <p className="mt-1.5 text-sm text-white/62">
                  Update brand identity, header button text, logo image URL, and every line in the footer.
                </p>
              </div>

              <AdminPanelCard title="Brand Identity & Header">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Company Name"
                    value={config.brand.name}
                    onChange={(v) => onChangeConfig({ ...config, brand: { ...config.brand, name: v } })}
                  />
                  <AdminInput
                    label="Header Button Text"
                    value={config.brand.navCtaLabel}
                    onChange={(v) => onChangeConfig({ ...config, brand: { ...config.brand, navCtaLabel: v } })}
                  />
                </div>
                <AdminInput
                  label="Logo Image Path / URL"
                  value={config.brand.logoUrl}
                  hint="Default uses your uploaded FOUR PR Media logo."
                  onChange={(v) => onChangeConfig({ ...config, brand: { ...config.brand, logoUrl: v } })}
                />
              </AdminPanelCard>

              <AdminPanelCard
                title="Footer Content"
                actions={
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        brand: { ...config.brand, showFooter: !config.brand.showFooter },
                      })
                    }
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border px-3 text-xs font-medium ${
                      config.brand.showFooter
                        ? 'border-emerald-brand/40 bg-emerald-deep/40 text-emerald-light'
                        : 'border-rose-400/35 text-rose-300'
                    }`}
                  >
                    {config.brand.showFooter ? 'Footer Visible' : 'Footer Deleted'}
                  </button>
                }
              >
                <AdminTextarea
                  label="Footer Description"
                  value={config.brand.footerDescription}
                  onChange={(v) =>
                    onChangeConfig({ ...config, brand: { ...config.brand, footerDescription: v } })
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <AdminInput
                    label="Column 1 Heading"
                    value={config.brand.footerNavHeading}
                    onChange={(v) =>
                      onChangeConfig({ ...config, brand: { ...config.brand, footerNavHeading: v } })
                    }
                  />
                  <AdminInput
                    label="Column 2 Heading"
                    value={config.brand.footerServicesHeading}
                    onChange={(v) =>
                      onChangeConfig({ ...config, brand: { ...config.brand, footerServicesHeading: v } })
                    }
                  />
                  <AdminInput
                    label="Column 3 Heading"
                    value={config.brand.footerContactHeading}
                    onChange={(v) =>
                      onChangeConfig({ ...config, brand: { ...config.brand, footerContactHeading: v } })
                    }
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Copyright Line"
                    value={config.brand.copyrightText}
                    onChange={(v) =>
                      onChangeConfig({ ...config, brand: { ...config.brand, copyrightText: v } })
                    }
                  />
                  <AdminInput
                    label="Right Location Tagline"
                    value={config.brand.footerLocationNote}
                    onChange={(v) =>
                      onChangeConfig({ ...config, brand: { ...config.brand, footerLocationNote: v } })
                    }
                  />
                </div>
              </AdminPanelCard>
            </div>
          )}

          {/* Tab: HERO */}
          {!editingCustomPage && activeTab === 'home' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Hero Section
                </h1>
                <p className="mt-1.5 text-sm text-white/62">
                  Edit every word, punctuation mark, button label, and metric in the hero screen.
                </p>
              </div>

              <AdminPanelCard title="Headline & Copy">
                <AdminInput
                  label="Top Kicker Line"
                  value={config.hero.kicker}
                  onChange={(v) => onChangeConfig({ ...config, hero: { ...config.hero, kicker: v } })}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Headline Part 1 (White)"
                    value={config.hero.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({ ...config, hero: { ...config.hero, headlinePrefix: v } })
                    }
                  />
                  <AdminInput
                    label="Headline Part 2 (Emerald Gradient)"
                    value={config.hero.headlineHighlight1}
                    onChange={(v) =>
                      onChangeConfig({ ...config, hero: { ...config.hero, headlineHighlight1: v } })
                    }
                  />
                  <AdminInput
                    label="Headline Part 3 (White)"
                    value={config.hero.headlineMiddle}
                    onChange={(v) =>
                      onChangeConfig({ ...config, hero: { ...config.hero, headlineMiddle: v } })
                    }
                  />
                  <AdminInput
                    label="Headline Part 4 (Emerald Green)"
                    value={config.hero.headlineHighlight2}
                    onChange={(v) =>
                      onChangeConfig({ ...config, hero: { ...config.hero, headlineHighlight2: v } })
                    }
                  />
                </div>
                <AdminTextarea
                  label="Supporting Text"
                  value={config.hero.subtitle}
                  onChange={(v) => onChangeConfig({ ...config, hero: { ...config.hero, subtitle: v } })}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Primary Button Text"
                    value={config.hero.primaryCta}
                    onChange={(v) => onChangeConfig({ ...config, hero: { ...config.hero, primaryCta: v } })}
                  />
                  <AdminInput
                    label="Secondary Button Text"
                    value={config.hero.secondaryCta}
                    onChange={(v) =>
                      onChangeConfig({ ...config, hero: { ...config.hero, secondaryCta: v } })
                    }
                  />
                </div>
              </AdminPanelCard>

              <AdminPanelCard
                title="Hero Metrics Row"
                actions={
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        hero: {
                          ...config.hero,
                          stats: [
                            ...config.hero.stats,
                            { id: `h-${Date.now()}`, value: '100', suffix: '%', label: 'New Metric' },
                          ],
                        },
                      })
                    }
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-emerald-brand/40 px-3 text-xs font-medium text-emerald-light hover:bg-emerald-deep/40"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Stat
                  </button>
                }
              >
                {config.hero.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="grid grid-cols-1 items-end gap-3 rounded-sm border border-white/8 bg-pure-black/50 p-4 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-3">
                      <AdminInput
                        label="Value"
                        value={stat.value}
                        onChange={(v) => {
                          const stats = [...config.hero.stats];
                          stats[idx] = { ...stats[idx], value: v };
                          onChangeConfig({ ...config, hero: { ...config.hero, stats } });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <AdminInput
                        label="Suffix"
                        value={stat.suffix}
                        onChange={(v) => {
                          const stats = [...config.hero.stats];
                          stats[idx] = { ...stats[idx], suffix: v };
                          onChangeConfig({ ...config, hero: { ...config.hero, stats } });
                        }}
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <AdminInput
                        label="Label"
                        value={stat.label}
                        onChange={(v) => {
                          const stats = [...config.hero.stats];
                          stats[idx] = { ...stats[idx], label: v };
                          onChangeConfig({ ...config, hero: { ...config.hero, stats } });
                        }}
                      />
                    </div>
                    <div className="flex justify-end sm:col-span-2">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeConfig({
                            ...config,
                            hero: {
                              ...config.hero,
                              stats: config.hero.stats.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        aria-label={`Delete stat ${stat.label}`}
                        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-sm border border-rose-400/25 text-rose-300 hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </AdminPanelCard>
            </div>
          )}

          {/* Tab: ABOUT */}
          {!editingCustomPage && activeTab === 'about' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  About Company
                </h1>
              </div>

              <AdminPanelCard title="Overview, Mission & Vision">
                <AdminInput
                  label="Eyebrow"
                  value={config.about.eyebrow}
                  onChange={(v) => onChangeConfig({ ...config, about: { ...config.about, eyebrow: v } })}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Headline (White)"
                    value={config.about.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({ ...config, about: { ...config.about, headlinePrefix: v } })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.about.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({ ...config, about: { ...config.about, headlineHighlight: v } })
                    }
                  />
                </div>
                <AdminTextarea
                  label="Company Overview"
                  rows={4}
                  value={config.about.overview}
                  onChange={(v) => onChangeConfig({ ...config, about: { ...config.about, overview: v } })}
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-3">
                    <AdminInput
                      label="Mission Heading"
                      value={config.about.missionTitle}
                      onChange={(v) =>
                        onChangeConfig({ ...config, about: { ...config.about, missionTitle: v } })
                      }
                    />
                    <AdminTextarea
                      label="Mission Text"
                      value={config.about.missionText}
                      onChange={(v) =>
                        onChangeConfig({ ...config, about: { ...config.about, missionText: v } })
                      }
                    />
                  </div>
                  <div className="space-y-3">
                    <AdminInput
                      label="Vision Heading"
                      value={config.about.visionTitle}
                      onChange={(v) =>
                        onChangeConfig({ ...config, about: { ...config.about, visionTitle: v } })
                      }
                    />
                    <AdminTextarea
                      label="Vision Text"
                      value={config.about.visionText}
                      onChange={(v) =>
                        onChangeConfig({ ...config, about: { ...config.about, visionText: v } })
                      }
                    />
                  </div>
                </div>
              </AdminPanelCard>

              <AdminPanelCard title="Monograph Artwork Labels">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Top Left Badge"
                    value={config.about.badge}
                    onChange={(v) => onChangeConfig({ ...config, about: { ...config.about, badge: v } })}
                  />
                  <AdminInput
                    label="Top Right Stamp"
                    value={config.about.stamp}
                    onChange={(v) => onChangeConfig({ ...config, about: { ...config.about, stamp: v } })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[0, 1, 2, 3].map((pIdx) => (
                    <AdminInput
                      key={pIdx}
                      label={`Pillar ${pIdx + 1}`}
                      value={config.about.artworkPillars[pIdx]}
                      onChange={(v) => {
                        const nextPillars = [...config.about.artworkPillars] as [string, string, string, string];
                        nextPillars[pIdx] = v;
                        onChangeConfig({ ...config, about: { ...config.about, artworkPillars: nextPillars } });
                      }}
                    />
                  ))}
                </div>
                <AdminInput
                  label="Artwork Caption Title"
                  value={config.about.artworkTitle}
                  onChange={(v) =>
                    onChangeConfig({ ...config, about: { ...config.about, artworkTitle: v } })
                  }
                />
                <AdminTextarea
                  label="Artwork Caption Subtitle"
                  rows={2}
                  value={config.about.artworkSubtitle}
                  onChange={(v) =>
                    onChangeConfig({ ...config, about: { ...config.about, artworkSubtitle: v } })
                  }
                />
              </AdminPanelCard>

              <AdminPanelCard title="About Statistics">
                {config.about.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="grid grid-cols-1 gap-3 rounded-sm border border-white/8 bg-pure-black/50 p-4 sm:grid-cols-4"
                  >
                    <AdminNumberInput
                      label="Number"
                      value={stat.value}
                      onChange={(v) => {
                        const stats = [...config.about.stats];
                        stats[idx] = { ...stats[idx], value: v };
                        onChangeConfig({ ...config, about: { ...config.about, stats } });
                      }}
                    />
                    <AdminInput
                      label="Suffix"
                      value={stat.suffix}
                      onChange={(v) => {
                        const stats = [...config.about.stats];
                        stats[idx] = { ...stats[idx], suffix: v };
                        onChangeConfig({ ...config, about: { ...config.about, stats } });
                      }}
                    />
                    <AdminInput
                      label="Label"
                      value={stat.label}
                      onChange={(v) => {
                        const stats = [...config.about.stats];
                        stats[idx] = { ...stats[idx], label: v };
                        onChangeConfig({ ...config, about: { ...config.about, stats } });
                      }}
                    />
                    <AdminInput
                      label="Sub-detail"
                      value={stat.detail}
                      onChange={(v) => {
                        const stats = [...config.about.stats];
                        stats[idx] = { ...stats[idx], detail: v };
                        onChangeConfig({ ...config, about: { ...config.about, stats } });
                      }}
                    />
                  </div>
                ))}
              </AdminPanelCard>
            </div>
          )}

          {/* Tab: SERVICES */}
          {!editingCustomPage && activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Services
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    onChangeConfig({
                      ...config,
                      servicesSection: {
                        ...config.servicesSection,
                        items: [
                          ...config.servicesSection.items,
                          {
                            id: `service-${Date.now()}`,
                            index: String(config.servicesSection.items.length + 1).padStart(2, '0'),
                            title: 'New Service',
                            shortDescription: 'Describe what this service delivers for your clients.',
                            fullDescription: 'Add the full service overview shown inside the Learn More modal.',
                            icon: 'sparkles',
                            deliverables: ['Deliverable 1', 'Deliverable 2'],
                            timeline: '4–6 weeks',
                            outcome: 'Measurable business outcome',
                          },
                        ],
                      },
                    })
                  }
                  className="btn-emerald-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-4 text-xs font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  Add Service
                </button>
              </div>

              <AdminPanelCard title="Section Heading">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Eyebrow"
                    value={config.servicesSection.eyebrow}
                    onChange={(v) =>
                      onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, eyebrow: v } })
                    }
                  />
                  <AdminInput
                    label="Link Text (Learn More)"
                    value={config.servicesSection.learnMoreLabel}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        servicesSection: { ...config.servicesSection, learnMoreLabel: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline (White)"
                    value={config.servicesSection.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        servicesSection: { ...config.servicesSection, headlinePrefix: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.servicesSection.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        servicesSection: { ...config.servicesSection, headlineHighlight: v },
                      })
                    }
                  />
                </div>
                <AdminTextarea
                  label="Intro Paragraph"
                  rows={2}
                  value={config.servicesSection.intro}
                  onChange={(v) =>
                    onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, intro: v } })
                  }
                />
              </AdminPanelCard>

              {config.servicesSection.items.map((service, idx) => (
                <AdminPanelCard
                  key={service.id}
                  title={`${service.index}. ${service.title}`}
                  actions={
                    <AdminItemToolbar
                      index={idx}
                      total={config.servicesSection.items.length}
                      itemLabel={service.title}
                      onMoveUp={() =>
                        onChangeConfig({
                          ...config,
                          servicesSection: {
                            ...config.servicesSection,
                            items: moveItemInArray(config.servicesSection.items, idx, 'up'),
                          },
                        })
                      }
                      onMoveDown={() =>
                        onChangeConfig({
                          ...config,
                          servicesSection: {
                            ...config.servicesSection,
                            items: moveItemInArray(config.servicesSection.items, idx, 'down'),
                          },
                        })
                      }
                      onDelete={() =>
                        onChangeConfig({
                          ...config,
                          servicesSection: {
                            ...config.servicesSection,
                            items: config.servicesSection.items.filter((_, i) => i !== idx),
                          },
                        })
                      }
                    />
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <AdminInput
                      label="Index"
                      value={service.index}
                      onChange={(v) => {
                        const items = [...config.servicesSection.items];
                        items[idx] = { ...items[idx], index: v };
                        onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                      }}
                    />
                    <AdminSelect
                      label="Icon"
                      value={service.icon}
                      options={SERVICE_ICON_OPTIONS}
                      onChange={(v) => {
                        const items = [...config.servicesSection.items];
                        items[idx] = { ...items[idx], icon: v as ServiceIconKey };
                        onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                      }}
                    />
                    <AdminInput
                      label="Timeline"
                      value={service.timeline}
                      onChange={(v) => {
                        const items = [...config.servicesSection.items];
                        items[idx] = { ...items[idx], timeline: v };
                        onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                      }}
                    />
                  </div>
                  <AdminInput
                    label="Service Title"
                    value={service.title}
                    onChange={(v) => {
                      const items = [...config.servicesSection.items];
                      items[idx] = { ...items[idx], title: v };
                      onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                    }}
                  />
                  <AdminTextarea
                    label="Card Description"
                    rows={2}
                    value={service.shortDescription}
                    onChange={(v) => {
                      const items = [...config.servicesSection.items];
                      items[idx] = { ...items[idx], shortDescription: v };
                      onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                    }}
                  />
                  <AdminTextarea
                    label="Full Detail Modal Description"
                    rows={3}
                    value={service.fullDescription}
                    onChange={(v) => {
                      const items = [...config.servicesSection.items];
                      items[idx] = { ...items[idx], fullDescription: v };
                      onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                    }}
                  />
                  <AdminTextarea
                    label="Deliverables (one per line)"
                    rows={3}
                    value={service.deliverables.join('\n')}
                    onChange={(v) => {
                      const items = [...config.servicesSection.items];
                      items[idx] = {
                        ...items[idx],
                        deliverables: v.split('\n'),
                      };
                      onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                    }}
                  />
                  <AdminInput
                    label="Outcome Highlight"
                    value={service.outcome}
                    onChange={(v) => {
                      const items = [...config.servicesSection.items];
                      items[idx] = { ...items[idx], outcome: v };
                      onChangeConfig({ ...config, servicesSection: { ...config.servicesSection, items } });
                    }}
                  />
                </AdminPanelCard>
              ))}
            </div>
          )}

          {/* Tab: PORTFOLIO */}
          {!editingCustomPage && activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Portfolio / Our Works
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    onChangeConfig({
                      ...config,
                      portfolioSection: {
                        ...config.portfolioSection,
                        items: [
                          ...config.portfolioSection.items,
                          {
                            id: `project-${Date.now()}`,
                            title: 'New Case Study',
                            client: 'Client Name',
                            category: 'Web Platforms',
                            year: '2026',
                            shortDescription: 'Brief project summary shown on the portfolio card.',
                            challenge: 'What problem needed solving?',
                            solution: 'How FOUR PR Media solved it.',
                            deliverables: ['Strategy', 'Design', 'Launch'],
                            metrics: [
                              { label: 'Result', value: '+100%' },
                              { label: 'Speed', value: '0.7s' },
                              { label: 'Reach', value: '1M+' },
                            ],
                            previewVariant: 'fintech-dashboard',
                          },
                        ],
                      },
                    })
                  }
                  className="btn-emerald-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-4 text-xs font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  Add Project
                </button>
              </div>

              <AdminPanelCard title="Section Heading">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Eyebrow"
                    value={config.portfolioSection.eyebrow}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        portfolioSection: { ...config.portfolioSection, eyebrow: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Button Label (View Project)"
                    value={config.portfolioSection.viewProjectLabel}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        portfolioSection: { ...config.portfolioSection, viewProjectLabel: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline (White)"
                    value={config.portfolioSection.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        portfolioSection: { ...config.portfolioSection, headlinePrefix: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.portfolioSection.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        portfolioSection: { ...config.portfolioSection, headlineHighlight: v },
                      })
                    }
                  />
                </div>
              </AdminPanelCard>

              {config.portfolioSection.items.map((project, idx) => (
                <AdminPanelCard
                  key={project.id}
                  title={project.title}
                  subtitle={`${project.category} · ${project.client}`}
                  actions={
                    <AdminItemToolbar
                      index={idx}
                      total={config.portfolioSection.items.length}
                      itemLabel={project.title}
                      onMoveUp={() =>
                        onChangeConfig({
                          ...config,
                          portfolioSection: {
                            ...config.portfolioSection,
                            items: moveItemInArray(config.portfolioSection.items, idx, 'up'),
                          },
                        })
                      }
                      onMoveDown={() =>
                        onChangeConfig({
                          ...config,
                          portfolioSection: {
                            ...config.portfolioSection,
                            items: moveItemInArray(config.portfolioSection.items, idx, 'down'),
                          },
                        })
                      }
                      onDelete={() =>
                        onChangeConfig({
                          ...config,
                          portfolioSection: {
                            ...config.portfolioSection,
                            items: config.portfolioSection.items.filter((_, i) => i !== idx),
                          },
                        })
                      }
                    />
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <AdminInput
                      label="Project Title"
                      value={project.title}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = { ...items[idx], title: v };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                    <AdminInput
                      label="Client Name"
                      value={project.client}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = { ...items[idx], client: v };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                    <AdminSelect
                      label="Category"
                      value={project.category}
                      options={PROJECT_CATEGORY_OPTIONS}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = {
                          ...items[idx],
                          category: v as Exclude<ProjectCategory, 'All'>,
                        };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                    <AdminSelect
                      label="Preview Style"
                      value={project.previewVariant}
                      options={PREVIEW_VARIANT_OPTIONS}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = {
                          ...items[idx],
                          previewVariant: v as ProjectPreviewVariant,
                        };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                    <AdminInput
                      label="Year"
                      value={project.year}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = { ...items[idx], year: v };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                    <AdminInput
                      label="Deliverables (comma separated)"
                      value={project.deliverables.join(', ')}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = {
                          ...items[idx],
                          deliverables: v.split(',').map((d) => d.trim()).filter(Boolean),
                        };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                  </div>
                  <AdminTextarea
                    label="Short Description"
                    rows={2}
                    value={project.shortDescription}
                    onChange={(v) => {
                      const items = [...config.portfolioSection.items];
                      items[idx] = { ...items[idx], shortDescription: v };
                      onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                    }}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <AdminTextarea
                      label="Challenge"
                      rows={2}
                      value={project.challenge}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = { ...items[idx], challenge: v };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                    <AdminTextarea
                      label="Solution"
                      rows={2}
                      value={project.solution}
                      onChange={(v) => {
                        const items = [...config.portfolioSection.items];
                        items[idx] = { ...items[idx], solution: v };
                        onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="space-y-2 rounded-sm border border-white/8 bg-pure-black/45 p-3">
                        <AdminInput
                          label={`Metric ${mIdx + 1} Value`}
                          value={m.value}
                          onChange={(v) => {
                            const items = [...config.portfolioSection.items];
                            const metrics = [...items[idx].metrics];
                            metrics[mIdx] = { ...metrics[mIdx], value: v };
                            items[idx] = { ...items[idx], metrics };
                            onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                          }}
                        />
                        <AdminInput
                          label={`Metric ${mIdx + 1} Label`}
                          value={m.label}
                          onChange={(v) => {
                            const items = [...config.portfolioSection.items];
                            const metrics = [...items[idx].metrics];
                            metrics[mIdx] = { ...metrics[mIdx], label: v };
                            items[idx] = { ...items[idx], metrics };
                            onChangeConfig({ ...config, portfolioSection: { ...config.portfolioSection, items } });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </AdminPanelCard>
              ))}
            </div>
          )}

          {/* Tab: WHY CHOOSE US */}
          {!editingCustomPage && activeTab === 'why-us' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Why Choose Us
                </h1>
              </div>

              <AdminPanelCard title="Heading">
                <AdminInput
                  label="Eyebrow"
                  value={config.whyUsSection.eyebrow}
                  onChange={(v) =>
                    onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, eyebrow: v } })
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Headline (White)"
                    value={config.whyUsSection.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        whyUsSection: { ...config.whyUsSection, headlinePrefix: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.whyUsSection.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        whyUsSection: { ...config.whyUsSection, headlineHighlight: v },
                      })
                    }
                  />
                </div>
              </AdminPanelCard>

              <AdminPanelCard title="Animated Counters">
                {config.whyUsSection.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="grid grid-cols-1 gap-3 rounded-sm border border-white/8 bg-pure-black/50 p-4 sm:grid-cols-4"
                  >
                    <AdminNumberInput
                      label="Number"
                      value={stat.value}
                      onChange={(v) => {
                        const stats = [...config.whyUsSection.stats];
                        stats[idx] = { ...stats[idx], value: v };
                        onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, stats } });
                      }}
                    />
                    <AdminInput
                      label="Suffix"
                      value={stat.suffix}
                      onChange={(v) => {
                        const stats = [...config.whyUsSection.stats];
                        stats[idx] = { ...stats[idx], suffix: v };
                        onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, stats } });
                      }}
                    />
                    <AdminInput
                      label="Label"
                      value={stat.label}
                      onChange={(v) => {
                        const stats = [...config.whyUsSection.stats];
                        stats[idx] = { ...stats[idx], label: v };
                        onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, stats } });
                      }}
                    />
                    <AdminInput
                      label="Context"
                      value={stat.context}
                      onChange={(v) => {
                        const stats = [...config.whyUsSection.stats];
                        stats[idx] = { ...stats[idx], context: v };
                        onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, stats } });
                      }}
                    />
                  </div>
                ))}
              </AdminPanelCard>

              <AdminPanelCard
                title="Advantage Pillars"
                actions={
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        whyUsSection: {
                          ...config.whyUsSection,
                          pillars: [
                            ...config.whyUsSection.pillars,
                            {
                              index: String(config.whyUsSection.pillars.length + 1).padStart(2, '0'),
                              title: 'New Advantage',
                              description: 'Explain why clients choose your company.',
                            },
                          ],
                        },
                      })
                    }
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-emerald-brand/40 px-3 text-xs font-medium text-emerald-light"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Pillar
                  </button>
                }
              >
                {config.whyUsSection.pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="space-y-3 rounded-sm border border-white/8 bg-pure-black/50 p-4"
                  >
                    <div className="flex items-end justify-between gap-3">
                      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-4">
                        <AdminInput
                          label="Number"
                          value={pillar.index}
                          onChange={(v) => {
                            const pillars = [...config.whyUsSection.pillars];
                            pillars[idx] = { ...pillars[idx], index: v };
                            onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, pillars } });
                          }}
                        />
                        <div className="sm:col-span-3">
                          <AdminInput
                            label="Title"
                            value={pillar.title}
                            onChange={(v) => {
                              const pillars = [...config.whyUsSection.pillars];
                              pillars[idx] = { ...pillars[idx], title: v };
                              onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, pillars } });
                            }}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeConfig({
                            ...config,
                            whyUsSection: {
                              ...config.whyUsSection,
                              pillars: config.whyUsSection.pillars.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        aria-label={`Delete pillar ${pillar.title}`}
                        className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-sm border border-rose-400/25 text-rose-300 hover:bg-rose-500/15"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <AdminTextarea
                      label="Description"
                      rows={2}
                      value={pillar.description}
                      onChange={(v) => {
                        const pillars = [...config.whyUsSection.pillars];
                        pillars[idx] = { ...pillars[idx], description: v };
                        onChangeConfig({ ...config, whyUsSection: { ...config.whyUsSection, pillars } });
                      }}
                    />
                  </div>
                ))}
              </AdminPanelCard>
            </div>
          )}

          {/* Tab: TEAM */}
          {!editingCustomPage && activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Our Team
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    onChangeConfig({
                      ...config,
                      teamSection: {
                        ...config.teamSection,
                        members: [
                          ...config.teamSection.members,
                          {
                            id: `member-${Date.now()}`,
                            name: 'New Team Member',
                            role: 'Designation',
                            initials: 'NT',
                            specialty: 'Specialty · Discipline',
                            accentAngle: 155,
                            bio: 'Short professional bio.',
                            socials: { linkedin: 'https://linkedin.com', x: 'https://x.com' },
                          },
                        ],
                      },
                    })
                  }
                  className="btn-emerald-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-4 text-xs font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  Add Member
                </button>
              </div>

              <AdminPanelCard title="Section Heading">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Eyebrow"
                    value={config.teamSection.eyebrow}
                    onChange={(v) =>
                      onChangeConfig({ ...config, teamSection: { ...config.teamSection, eyebrow: v } })
                    }
                  />
                  <AdminInput
                    label="Headline (White)"
                    value={config.teamSection.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        teamSection: { ...config.teamSection, headlinePrefix: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.teamSection.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        teamSection: { ...config.teamSection, headlineHighlight: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Intro Text"
                    value={config.teamSection.intro}
                    onChange={(v) =>
                      onChangeConfig({ ...config, teamSection: { ...config.teamSection, intro: v } })
                    }
                  />
                </div>
              </AdminPanelCard>

              {config.teamSection.members.map((member, idx) => (
                <AdminPanelCard
                  key={member.id}
                  title={member.name}
                  subtitle={member.role}
                  actions={
                    <AdminItemToolbar
                      index={idx}
                      total={config.teamSection.members.length}
                      itemLabel={member.name}
                      onMoveUp={() =>
                        onChangeConfig({
                          ...config,
                          teamSection: {
                            ...config.teamSection,
                            members: moveItemInArray(config.teamSection.members, idx, 'up'),
                          },
                        })
                      }
                      onMoveDown={() =>
                        onChangeConfig({
                          ...config,
                          teamSection: {
                            ...config.teamSection,
                            members: moveItemInArray(config.teamSection.members, idx, 'down'),
                          },
                        })
                      }
                      onDelete={() =>
                        onChangeConfig({
                          ...config,
                          teamSection: {
                            ...config.teamSection,
                            members: config.teamSection.members.filter((_, i) => i !== idx),
                          },
                        })
                      }
                    />
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <div className="sm:col-span-2">
                      <AdminInput
                        label="Full Name"
                        value={member.name}
                        onChange={(v) => {
                          const members = [...config.teamSection.members];
                          members[idx] = { ...members[idx], name: v };
                          onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                        }}
                      />
                    </div>
                    <AdminInput
                      label="Initials"
                      value={member.initials}
                      onChange={(v) => {
                        const members = [...config.teamSection.members];
                        members[idx] = { ...members[idx], initials: v.slice(0, 3).toUpperCase() };
                        onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                      }}
                    />
                    <AdminNumberInput
                      label="Glow Angle"
                      value={member.accentAngle}
                      onChange={(v) => {
                        const members = [...config.teamSection.members];
                        members[idx] = { ...members[idx], accentAngle: v };
                        onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <AdminInput
                      label="Designation / Role"
                      value={member.role}
                      onChange={(v) => {
                        const members = [...config.teamSection.members];
                        members[idx] = { ...members[idx], role: v };
                        onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                      }}
                    />
                    <AdminInput
                      label="Specialty"
                      value={member.specialty}
                      onChange={(v) => {
                        const members = [...config.teamSection.members];
                        members[idx] = { ...members[idx], specialty: v };
                        onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                      }}
                    />
                  </div>
                  <AdminTextarea
                    label="Bio"
                    rows={2}
                    value={member.bio}
                    onChange={(v) => {
                      const members = [...config.teamSection.members];
                      members[idx] = { ...members[idx], bio: v };
                      onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                    }}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <AdminInput
                      label="LinkedIn URL"
                      value={member.socials.linkedin}
                      onChange={(v) => {
                        const members = [...config.teamSection.members];
                        members[idx] = {
                          ...members[idx],
                          socials: { ...members[idx].socials, linkedin: v },
                        };
                        onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                      }}
                    />
                    <AdminInput
                      label="X URL"
                      value={member.socials.x}
                      onChange={(v) => {
                        const members = [...config.teamSection.members];
                        members[idx] = {
                          ...members[idx],
                          socials: { ...members[idx].socials, x: v },
                        };
                        onChangeConfig({ ...config, teamSection: { ...config.teamSection, members } });
                      }}
                    />
                  </div>
                </AdminPanelCard>
              ))}
            </div>
          )}

          {/* Tab: TESTIMONIALS */}
          {!editingCustomPage && activeTab === 'testimonials' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Testimonials
                </h1>
                <button
                  type="button"
                  onClick={() =>
                    onChangeConfig({
                      ...config,
                      testimonialsSection: {
                        ...config.testimonialsSection,
                        items: [
                          ...config.testimonialsSection.items,
                          {
                            id: `t-${Date.now()}`,
                            name: 'Client Name',
                            role: 'Role',
                            company: 'Company',
                            initials: 'CN',
                            rating: 5,
                            quote: 'Share the client quote here.',
                            impact: 'Key measurable result',
                          },
                        ],
                      },
                    })
                  }
                  className="btn-emerald-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-4 text-xs font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  Add Review
                </button>
              </div>

              <AdminPanelCard title="Section Heading">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <AdminInput
                    label="Eyebrow"
                    value={config.testimonialsSection.eyebrow}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        testimonialsSection: { ...config.testimonialsSection, eyebrow: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline (White)"
                    value={config.testimonialsSection.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        testimonialsSection: { ...config.testimonialsSection, headlinePrefix: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.testimonialsSection.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        testimonialsSection: { ...config.testimonialsSection, headlineHighlight: v },
                      })
                    }
                  />
                </div>
              </AdminPanelCard>

              {config.testimonialsSection.items.map((item, idx) => (
                <AdminPanelCard
                  key={item.id}
                  title={item.name}
                  subtitle={`${item.role}, ${item.company}`}
                  actions={
                    <AdminItemToolbar
                      index={idx}
                      total={config.testimonialsSection.items.length}
                      itemLabel={item.name}
                      onMoveUp={() =>
                        onChangeConfig({
                          ...config,
                          testimonialsSection: {
                            ...config.testimonialsSection,
                            items: moveItemInArray(config.testimonialsSection.items, idx, 'up'),
                          },
                        })
                      }
                      onMoveDown={() =>
                        onChangeConfig({
                          ...config,
                          testimonialsSection: {
                            ...config.testimonialsSection,
                            items: moveItemInArray(config.testimonialsSection.items, idx, 'down'),
                          },
                        })
                      }
                      onDelete={() =>
                        onChangeConfig({
                          ...config,
                          testimonialsSection: {
                            ...config.testimonialsSection,
                            items: config.testimonialsSection.items.filter((_, i) => i !== idx),
                          },
                        })
                      }
                    />
                  }
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <AdminInput
                      label="Name"
                      value={item.name}
                      onChange={(v) => {
                        const items = [...config.testimonialsSection.items];
                        items[idx] = { ...items[idx], name: v };
                        onChangeConfig({
                          ...config,
                          testimonialsSection: { ...config.testimonialsSection, items },
                        });
                      }}
                    />
                    <AdminInput
                      label="Role"
                      value={item.role}
                      onChange={(v) => {
                        const items = [...config.testimonialsSection.items];
                        items[idx] = { ...items[idx], role: v };
                        onChangeConfig({
                          ...config,
                          testimonialsSection: { ...config.testimonialsSection, items },
                        });
                      }}
                    />
                    <AdminInput
                      label="Company"
                      value={item.company}
                      onChange={(v) => {
                        const items = [...config.testimonialsSection.items];
                        items[idx] = { ...items[idx], company: v };
                        onChangeConfig({
                          ...config,
                          testimonialsSection: { ...config.testimonialsSection, items },
                        });
                      }}
                    />
                    <AdminNumberInput
                      label="Stars (1–5)"
                      step="1"
                      value={item.rating}
                      onChange={(v) => {
                        const items = [...config.testimonialsSection.items];
                        items[idx] = { ...items[idx], rating: Math.max(1, Math.min(5, Math.round(v))) };
                        onChangeConfig({
                          ...config,
                          testimonialsSection: { ...config.testimonialsSection, items },
                        });
                      }}
                    />
                  </div>
                  <AdminTextarea
                    label="Quote"
                    rows={3}
                    value={item.quote}
                    onChange={(v) => {
                      const items = [...config.testimonialsSection.items];
                      items[idx] = { ...items[idx], quote: v };
                      onChangeConfig({
                        ...config,
                        testimonialsSection: { ...config.testimonialsSection, items },
                      });
                    }}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <AdminInput
                      label="Outcome Metric Line"
                      value={item.impact}
                      onChange={(v) => {
                        const items = [...config.testimonialsSection.items];
                        items[idx] = { ...items[idx], impact: v };
                        onChangeConfig({
                          ...config,
                          testimonialsSection: { ...config.testimonialsSection, items },
                        });
                      }}
                    />
                    <AdminInput
                      label="Avatar Initials"
                      value={item.initials}
                      onChange={(v) => {
                        const items = [...config.testimonialsSection.items];
                        items[idx] = { ...items[idx], initials: v.slice(0, 3).toUpperCase() };
                        onChangeConfig({
                          ...config,
                          testimonialsSection: { ...config.testimonialsSection, items },
                        });
                      }}
                    />
                  </div>
                </AdminPanelCard>
              ))}
            </div>
          )}

          {/* Tab: CONTACT & FORM */}
          {!editingCustomPage && activeTab === 'contact' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Contact &amp; Form
                </h1>
              </div>

              <AdminPanelCard title="Contact Details">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <AdminInput
                    label="Eyebrow"
                    value={config.contactSection.eyebrow}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, eyebrow: v } })
                    }
                  />
                  <AdminInput
                    label="Headline (White)"
                    value={config.contactSection.headlinePrefix}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        contactSection: { ...config.contactSection, headlinePrefix: v },
                      })
                    }
                  />
                  <AdminInput
                    label="Headline Highlight (Green)"
                    value={config.contactSection.headlineHighlight}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        contactSection: { ...config.contactSection, headlineHighlight: v },
                      })
                    }
                  />
                </div>
                <AdminTextarea
                  label="Intro Text"
                  rows={2}
                  value={config.contactSection.intro}
                  onChange={(v) =>
                    onChangeConfig({ ...config, contactSection: { ...config.contactSection, intro: v } })
                  }
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Email Address"
                    type="email"
                    value={config.contactSection.email}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, email: v } })
                    }
                  />
                  <AdminInput
                    label="Phone Number"
                    value={config.contactSection.phone}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, phone: v } })
                    }
                  />
                  <AdminInput
                    label="Office Address"
                    value={config.contactSection.address}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, address: v } })
                    }
                  />
                  <AdminInput
                    label="Office Hours"
                    value={config.contactSection.hours}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, hours: v } })
                    }
                  />
                </div>
              </AdminPanelCard>

              <AdminPanelCard title="Form Labels & Button Copy">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="Name Field Label"
                    value={config.contactSection.formNameLabel}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, formNameLabel: v } })
                    }
                  />
                  <AdminInput
                    label="Email Field Label"
                    value={config.contactSection.formEmailLabel}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, formEmailLabel: v } })
                    }
                  />
                  <AdminInput
                    label="Phone Field Label"
                    value={config.contactSection.formPhoneLabel}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, formPhoneLabel: v } })
                    }
                  />
                  <AdminInput
                    label="Service Field Label"
                    value={config.contactSection.formServiceLabel}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, formServiceLabel: v } })
                    }
                  />
                  <AdminInput
                    label="Message Field Label"
                    value={config.contactSection.formMessageLabel}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, formMessageLabel: v } })
                    }
                  />
                  <AdminInput
                    label="Submit Button Text"
                    value={config.contactSection.submitButtonLabel}
                    onChange={(v) =>
                      onChangeConfig({ ...config, contactSection: { ...config.contactSection, submitButtonLabel: v } })
                    }
                  />
                </div>
                <AdminInput
                  label="Privacy Note"
                  value={config.contactSection.privacyNote}
                  onChange={(v) =>
                    onChangeConfig({ ...config, contactSection: { ...config.contactSection, privacyNote: v } })
                  }
                />
              </AdminPanelCard>

              <AdminPanelCard title="Social Media Links">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdminInput
                    label="LinkedIn URL"
                    value={config.contactSection.socials.linkedin}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        contactSection: {
                          ...config.contactSection,
                          socials: { ...config.contactSection.socials, linkedin: v },
                        },
                      })
                    }
                  />
                  <AdminInput
                    label="X URL"
                    value={config.contactSection.socials.x}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        contactSection: {
                          ...config.contactSection,
                          socials: { ...config.contactSection.socials, x: v },
                        },
                      })
                    }
                  />
                  <AdminInput
                    label="Instagram URL"
                    value={config.contactSection.socials.instagram}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        contactSection: {
                          ...config.contactSection,
                          socials: { ...config.contactSection.socials, instagram: v },
                        },
                      })
                    }
                  />
                  <AdminInput
                    label="Dribbble URL"
                    value={config.contactSection.socials.dribbble}
                    onChange={(v) =>
                      onChangeConfig({
                        ...config,
                        contactSection: {
                          ...config.contactSection,
                          socials: { ...config.contactSection.socials, dribbble: v },
                        },
                      })
                    }
                  />
                </div>
              </AdminPanelCard>
            </div>
          )}

          {/* Tab: INQUIRIES */}
          {!editingCustomPage && activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Contact Inquiries
                </h1>
                <p className="mt-1.5 text-sm text-white/62">
                  Messages submitted through your live Contact form appear here.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <AdminPanelCard title="No messages yet">
                  <p className="text-sm text-white/55">
                    When visitors submit the Contact form on your site, their inquiries will be saved right here.
                  </p>
                </AdminPanelCard>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <AdminPanelCard
                      key={inq.id}
                      title={`${inq.name} · ${inq.service}`}
                      subtitle={`${inq.reference} · ${inq.email}${inq.phone ? ` · ${inq.phone}` : ''} · ${inq.createdAt}`}
                      actions={
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeInquiries(
                                inquiries.map((x) => (x.id === inq.id ? { ...x, read: !x.read } : x))
                              )
                            }
                            className="inline-flex min-h-[34px] items-center rounded-sm border border-emerald-brand/35 px-3 text-xs text-emerald-light hover:bg-emerald-deep/40"
                          >
                            {inq.read ? 'Mark Unread' : 'Mark Read'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onChangeInquiries(inquiries.filter((x) => x.id !== inq.id))}
                            aria-label={`Delete inquiry from ${inq.name}`}
                            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-sm border border-rose-400/25 text-rose-300 hover:bg-rose-500/15"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      }
                    >
                      <p className="whitespace-pre-line text-sm leading-relaxed text-white/80">
                        {inq.message}
                      </p>
                    </AdminPanelCard>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab: BACKUP & RESET */}
          {!editingCustomPage && activeTab === 'backup' && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-5">
                <h1 className="font-display text-2xl font-semibold text-white md:text-3xl">
                  Backup &amp; Reset
                </h1>
                <p className="mt-1.5 text-sm text-white/62">
                  Export a JSON snapshot of your entire website, import a saved backup, or restore default content.
                </p>
              </div>

              <AdminPanelCard title="Export & Import JSON">
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="btn-emerald-primary inline-flex min-h-[44px] items-center gap-2 rounded-sm px-5 text-sm font-semibold"
                  >
                    <Download className="h-4 w-4" />
                    Export Site Backup (.json)
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/20 px-5 text-sm font-medium text-white hover:border-emerald-brand hover:text-emerald-brand"
                  >
                    <Upload className="h-4 w-4" />
                    Import Backup (.json)
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => {
                      handleImportJson(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                </div>
                <p className="text-xs text-white/48">
                  All edits are stored in this browser automatically so changes stay intact after refreshes. Export JSON to share or back up your configuration.
                </p>
              </AdminPanelCard>

              <AdminPanelCard title="Reset to Original Defaults">
                <p className="text-sm text-white/65">
                  This restores all original FOUR PR Media copy, metrics, projects, team profiles, and brings back any deleted pages.
                </p>
                {confirmReset ? (
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onChangeConfig(cloneDefaultSiteConfig());
                        setConfirmReset(false);
                        flashStatus('All content reset to defaults');
                      }}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-400"
                    >
                      Yes, Reset Everything
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="inline-flex min-h-[42px] items-center rounded-sm border border-white/20 px-4 text-sm text-white/80 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-rose-400/35 px-5 text-sm font-medium text-rose-300 hover:bg-rose-500/15"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset All Content to Defaults
                  </button>
                )}
              </AdminPanelCard>

              <AdminPanelCard title="Quick Access">
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/75">
                  <ExternalLink className="h-4 w-4 text-emerald-brand" />
                  <span>
                    Click the logo <strong className="text-white">4 times rapidly</strong> on the live site (or visit{' '}
                    <code className="text-emerald-light">#admin</code>) to open this editor anytime.
                  </span>
                </div>
              </AdminPanelCard>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
