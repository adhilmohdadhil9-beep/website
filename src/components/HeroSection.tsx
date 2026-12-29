import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import type { SiteConfig } from '../types/siteConfig';
import { HeroVisual } from './HeroVisual';

interface HeroSectionProps {
  data: SiteConfig['hero'];
  primaryHref?: string;
  secondaryHref?: string;
}

export function HeroSection({
  data,
  primaryHref,
  secondaryHref,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-pure-black pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div
        aria-hidden="true"
        className="bg-emerald-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_42%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="bg-hero-radial animate-ambient-drift pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-12%] h-[520px] w-[520px] rounded-full bg-emerald-brand/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-10%] h-[420px] w-[420px] rounded-full bg-emerald-deep/45 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          {data.kicker && (
            <p className="mb-6 text-sm font-medium tracking-[0.14em] text-emerald-light/90">
              {data.kicker}
            </p>
          )}

          <h1
            className="text-balance font-display font-semibold leading-[1.05] tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.5rem)' }}
          >
            {data.headlinePrefix}{' '}
            <span className="text-emerald-gradient">{data.headlineHighlight1}</span>{' '}
            {data.headlineMiddle}{' '}
            <span className="text-emerald-brand">{data.headlineHighlight2}</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/72 md:text-lg">
            {data.subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            {data.primaryCta && primaryHref && (
              <a
                href={primaryHref}
                className="btn-emerald-primary inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-sm px-8 py-3.5 text-sm font-semibold tracking-wide"
              >
                {data.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {data.secondaryCta && secondaryHref && (
              <a
                href={secondaryHref}
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-white/18 bg-obsidian/65 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-emerald-brand/60 hover:bg-emerald-deep/30 hover:text-emerald-light"
              >
                {data.secondaryCta}
                <ArrowDownRight
                  className="h-4 w-4 text-emerald-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>

          {data.stats.length > 0 && (
            <div
              className={`mt-14 grid max-w-xl gap-6 border-t border-white/10 pt-7 ${
                data.stats.length === 1
                  ? 'grid-cols-1'
                  : data.stats.length === 2
                    ? 'grid-cols-2'
                    : data.stats.length === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {data.stats.map((stat) => (
                <div key={stat.id}>
                  <p className="font-display text-2xl font-semibold text-white tabular-nums md:text-3xl">
                    {stat.value}
                    <span className="text-emerald-brand">{stat.suffix}</span>
                  </p>
                  <p className="mt-1 text-xs text-white/60 md:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-brand/40 to-transparent"
      />
    </section>
  );
}
