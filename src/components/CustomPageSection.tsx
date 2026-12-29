import { ArrowUpRight } from 'lucide-react';
import type { CustomPageData } from '../types/siteConfig';
import { sanitizeHref } from '../utils/adminLogic';
import { ScrollReveal } from './ScrollReveal';

interface CustomPageSectionProps {
  page: CustomPageData;
  alternateSurface?: boolean;
}

export function CustomPageSection({ page, alternateSurface = false }: CustomPageSectionProps) {
  return (
    <section
      id={page.id}
      className={`relative overflow-hidden py-24 md:py-32 ${
        alternateSurface ? 'bg-obsidian' : 'bg-pure-black'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-emerald-brand/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="bg-emerald-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_25%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 md:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-[0.16em] text-emerald-brand">
            {page.eyebrow}
          </p>
          <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-white md:text-5xl">
            {page.headline}{' '}
            {page.headlineHighlight && (
              <span className="text-emerald-gradient">{page.headlineHighlight}</span>
            )}
          </h2>
          <p className="mt-7 max-w-3xl whitespace-pre-line text-base leading-relaxed text-white/75 md:text-lg">
            {page.body}
          </p>
          {page.ctaLabel.trim() && (
            <div className="mt-10">
              <a
                href={sanitizeHref(page.ctaHref, '#contact')}
                className="btn-emerald-primary inline-flex min-h-[50px] items-center justify-center gap-2 whitespace-nowrap rounded-sm px-7 py-3 text-sm font-semibold"
              >
                {page.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </ScrollReveal>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
    </section>
  );
}
