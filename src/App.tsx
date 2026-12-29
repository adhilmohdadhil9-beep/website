import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection, type ServicePreselectRequest } from './components/ContactSection';

const AdminPage = lazy(() =>
  import('./components/AdminPage').then((mod) => ({ default: mod.AdminPage }))
);
import { CustomPageSection } from './components/CustomPageSection';
import { DetailModal } from './components/DetailModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LogoFilterDefs } from './components/Logo';
import { Navbar } from './components/Navbar';
import { PortfolioPreviewArt } from './components/PortfolioPreviewArt';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { cloneDefaultSiteConfig } from './data/defaultSiteConfig';
import type { ProjectItem, ServiceItem } from './data/siteData';
import type { InquiryRecord, PageEntry, SiteConfig } from './types/siteConfig';
import {
  loadInquiries,
  loadSiteConfig,
  registerMultiClick,
  saveInquiries,
  saveSiteConfig,
} from './utils/adminLogic';

function getSafeStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() =>
    loadSiteConfig(getSafeStorage(), cloneDefaultSiteConfig())
  );
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    loadInquiries(getSafeStorage())
  );
  const [adminOpen, setAdminOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const [clickHint, setClickHint] = useState<number | null>(null);
  const clickTimestampsRef = useRef<number[]>([]);
  const hintTimerRef = useRef<number | null>(null);

  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [preselectRequest, setPreselectRequest] = useState<ServicePreselectRequest | null>(null);
  const preselectTokenRef = useRef(0);

  const selectedService: ServiceItem | null =
    selectedServiceId !== null
      ? config.servicesSection.items.find((s) => s.id === selectedServiceId) ?? null
      : null;
  const selectedProject: ProjectItem | null =
    selectedProjectId !== null
      ? config.portfolioSection.items.find((p) => p.id === selectedProjectId) ?? null
      : null;

  // Persist site config automatically on every edit
  useEffect(() => {
    saveSiteConfig(getSafeStorage(), config);
  }, [config]);

  // Persist submitted inquiries automatically
  useEffect(() => {
    saveInquiries(getSafeStorage(), inquiries);
  }, [inquiries]);

  // Clean up click-hint timer on unmount
  useEffect(() => {
    return () => {
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current);
      }
    };
  }, []);

  // Support #admin hash navigation and browser Back/Forward cleanly
  useEffect(() => {
    const onHashChange = () => {
      setAdminOpen(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openAdmin = () => {
    setAdminOpen(true);
    setClickHint(null);
    if (window.location.hash !== '#admin') {
      window.history.pushState(null, '', '#admin');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const closeAdmin = () => {
    setAdminOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', '#home');
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSecretLogoClick = (scrollToTopOnFirstClick = true) => {
    const result = registerMultiClick(clickTimestampsRef.current, Date.now(), 4, 2400);
    clickTimestampsRef.current = result.timestamps;

    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }

    if (result.unlocked) {
      openAdmin();
      return;
    }

    if (result.count >= 2) {
      setClickHint(result.remaining);
      hintTimerRef.current = window.setTimeout(() => {
        setClickHint(null);
        hintTimerRef.current = null;
      }, 1900);
    } else {
      setClickHint(null);
      if (scrollToTopOnFirstClick) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleRequestService = (serviceTitle: string) => {
    preselectTokenRef.current += 1;
    setPreselectRequest({ service: serviceTitle, token: preselectTokenRef.current });
    setSelectedServiceId(null);
    setSelectedProjectId(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activePages = config.pages.filter((p) => !p.deleted);
  const navPages = activePages.filter((p) => p.showInNav);
  const hasContactPage = activePages.some((p) => p.builtinKey === 'contact');
  const hasServicesPage = activePages.some((p) => p.builtinKey === 'services');

  const renderPageSection = (page: PageEntry, index: number) => {
    if (page.kind === 'custom' && page.custom) {
      return (
        <CustomPageSection
          key={page.id}
          page={page.custom}
          alternateSurface={index % 2 === 1}
        />
      );
    }

    switch (page.builtinKey) {
      case 'home':
        return (
          <HeroSection
            key={page.id}
            data={config.hero}
            primaryHref={hasContactPage ? '#contact' : undefined}
            secondaryHref={hasServicesPage ? '#services' : undefined}
          />
        );
      case 'about':
        return <AboutSection key={page.id} data={config.about} />;
      case 'services':
        return (
          <ServicesSection
            key={page.id}
            data={config.servicesSection}
            onSelectService={(service) => setSelectedServiceId(service.id)}
          />
        );
      case 'portfolio':
        return (
          <PortfolioSection
            key={page.id}
            data={config.portfolioSection}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />
        );
      case 'why-us':
        return <WhyChooseUsSection key={page.id} data={config.whyUsSection} />;
      case 'team':
        return <TeamSection key={page.id} data={config.teamSection} />;
      case 'testimonials':
        return <TestimonialsSection key={page.id} data={config.testimonialsSection} />;
      case 'contact':
        return (
          <ContactSection
            key={page.id}
            data={config.contactSection}
            services={config.servicesSection.items}
            preselectRequest={preselectRequest}
            onInquirySubmitted={(record) => setInquiries((prev) => [record, ...prev])}
          />
        );
      default:
        return null;
    }
  };

  if (adminOpen) {
    return (
      <>
        <LogoFilterDefs />
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-pure-black text-sm font-medium text-emerald-light">
              Loading Admin Studio…
            </div>
          }
        >
          <AdminPage
            config={config}
            inquiries={inquiries}
            onChangeConfig={setConfig}
            onChangeInquiries={setInquiries}
            onExit={closeAdmin}
          />
        </Suspense>
      </>
    );
  }

  return (
    <div id="top" className="min-h-screen bg-pure-black text-white">
      <LogoFilterDefs />
      <Navbar
        brandName={config.brand.name}
        logoUrl={config.brand.logoUrl}
        ctaLabel={config.brand.navCtaLabel}
        navPages={navPages}
        hasContactPage={hasContactPage}
        onLogoClick={() => handleSecretLogoClick(true)}
      />

      <main>
        {activePages.length === 0 ? (
          <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 pt-28 text-center">
            <h1 className="font-display text-3xl font-semibold text-white">
              All pages are currently removed
            </h1>
            <p className="mt-3 max-w-md text-sm text-white/60">
              Click the {config.brand.name} logo 4 times quickly to open the Admin Studio and restore or add pages.
            </p>
          </section>
        ) : (
          activePages.map((page, index) => renderPageSection(page, index))
        )}
      </main>

      {config.brand.showFooter && (
        <Footer
          brand={config.brand}
          contact={config.contactSection}
          services={config.servicesSection.items}
          navPages={navPages}
          hasContactPage={hasContactPage}
          onSelectServiceForContact={handleRequestService}
          onOpenServiceDetail={(service) => setSelectedServiceId(service.id)}
          onLogoClick={() => handleSecretLogoClick(false)}
        />
      )}

      {/* Subtle multi-click progress toast (only appears on rapid clicks 2–3) */}
      {clickHint !== null && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-[60] rounded-sm border border-emerald-brand/45 bg-obsidian/95 px-4 py-2.5 text-xs font-medium text-emerald-light shadow-xl backdrop-blur-md"
        >
          Click {clickHint} more {clickHint === 1 ? 'time' : 'times'} to open Admin Studio
        </div>
      )}

      {/* Service Detail Modal */}
      <DetailModal
        open={Boolean(selectedService)}
        onClose={() => setSelectedServiceId(null)}
        eyebrow={selectedService ? `Service ${selectedService.index} · ${selectedService.timeline}` : ''}
        title={selectedService?.title ?? ''}
      >
        {selectedService && (
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-white/78 md:text-base">
              {selectedService.fullDescription}
            </p>

            <div className="border-t border-white/10 pt-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-emerald-light">
                Key Deliverables
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {selectedService.deliverables.filter(Boolean).map((item, idx) => (
                  <li key={`${item}-${idx}`} className="flex items-start gap-2.5 text-sm text-white/80">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs text-white/50">Typical Outcome</p>
                <p className="mt-0.5 font-display text-sm font-semibold text-emerald-brand">
                  {selectedService.outcome}
                </p>
              </div>
              {hasContactPage && (
                <button
                  type="button"
                  onClick={() => handleRequestService(selectedService.title)}
                  className="btn-emerald-primary inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-sm px-6 py-2.5 text-sm font-semibold"
                >
                  Start This Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </DetailModal>

      {/* Portfolio Case Study Modal */}
      <DetailModal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProjectId(null)}
        eyebrow={
          selectedProject
            ? `${selectedProject.category} · ${selectedProject.client} · ${selectedProject.year}`
            : ''
        }
        title={selectedProject?.title ?? ''}
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/12">
              <PortfolioPreviewArt
                variant={selectedProject.previewVariant}
                title={selectedProject.title}
              />
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-5">
              {selectedProject.metrics.map((metric, idx) => (
                <div key={`${metric.label}-${idx}`}>
                  <p className="font-display text-xl font-semibold text-emerald-brand tabular-nums md:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs text-white/58">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h4 className="font-display text-sm font-semibold text-white">The Challenge</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {selectedProject.challenge}
                </p>
              </div>
              <div>
                <h4 className="font-display text-sm font-semibold text-white">Our Approach</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-white/55">
                {selectedProject.deliverables.join(' · ')}
              </p>
              {hasContactPage && (
                <button
                  type="button"
                  onClick={() =>
                    handleRequestService(config.servicesSection.items[0]?.title ?? 'Web Engineering & Platforms')
                  }
                  className="btn-emerald-primary inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-6 py-2.5 text-sm font-semibold"
                >
                  Build Something Similar
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </DetailModal>
    </div>
  );
}
