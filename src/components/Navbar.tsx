import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { PageEntry } from '../types/siteConfig';
import { Logo } from './Logo';

interface NavbarProps {
  brandName: string;
  logoUrl: string;
  ctaLabel: string;
  navPages: PageEntry[];
  hasContactPage: boolean;
  onLogoClick: () => void;
}

export function Navbar({
  brandName,
  logoUrl,
  ctaLabel,
  navPages,
  hasContactPage,
  onLogoClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState(navPages[0]?.id ?? 'home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navPages.map((p) => p.id);
    if (sectionIds.length === 0) {
      setActiveId('');
      return;
    }

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [navPages]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const ctaHref = hasContactPage ? '#contact' : navPages[0] ? `#${navPages[0].id}` : '#top';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-pure-black/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-pure-black/35 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:gap-8 md:px-8">
        {/* Zone 1: Brand logo (click 4 times rapidly to open Admin Studio) */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onLogoClick();
          }}
          aria-label={`${brandName} Home`}
          data-testid="navbar-logo-trigger"
          className="inline-flex shrink-0 cursor-pointer items-center py-1 transition-opacity hover:opacity-90"
        >
          <Logo size="sm" logoUrl={logoUrl} name={brandName} className="md:h-9" />
        </button>

        {/* Zone 2: Clean single-line dynamic navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navPages.map((page) => {
            const isActive = activeId === page.id;
            return (
              <a
                key={page.id}
                href={`#${page.id}`}
                className={`group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-emerald-brand' : 'text-white/75 hover:text-white'
                }`}
              >
                {page.navLabel}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-emerald-brand transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex shrink-0 items-center gap-3">
          {ctaLabel.trim() && (
            <a
              href={ctaHref}
              className="btn-emerald-primary hidden items-center gap-1.5 whitespace-nowrap rounded-sm px-5 py-2.5 text-sm font-semibold lg:inline-flex"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-obsidian/80 text-white transition-colors hover:border-emerald-brand/60 hover:text-emerald-brand lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-b border-white/10 bg-pure-black/95 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-[480px] opacity-100' : 'pointer-events-none max-h-0 opacity-0 border-transparent'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5">
          {navPages.map((page) => {
            const isActive = activeId === page.id;
            return (
              <a
                key={page.id}
                href={`#${page.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between border-b border-white/5 px-1 text-base font-medium transition-colors ${
                  isActive ? 'text-emerald-brand' : 'text-white/80 hover:text-white'
                }`}
              >
                <span>{page.navLabel}</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-brand" aria-hidden="true" />}
              </a>
            );
          })}
          {ctaLabel.trim() && (
            <a
              href={ctaHref}
              onClick={() => setMenuOpen(false)}
              className="btn-emerald-primary mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
