import {
  ArrowRight,
  Film,
  Globe,
  Layers,
  Megaphone,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { ServiceIconKey, ServiceItem } from '../data/siteData';
import type { SiteConfig } from '../types/siteConfig';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  sparkles: Sparkles,
  megaphone: Megaphone,
  layers: Layers,
  trending: TrendingUp,
  film: Film,
};

interface ServicesSectionProps {
  data: SiteConfig['servicesSection'];
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ data, onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-pure-black py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[20%] h-[500px] w-[500px] rounded-full bg-emerald-brand/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="bg-emerald-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_20%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-[0.16em] text-emerald-brand">
                {data.eyebrow}
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white md:text-4xl lg:text-[2.75rem]">
                {data.headlinePrefix}{' '}
                <span className="text-emerald-gradient">{data.headlineHighlight}</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/65 md:text-base">
              {data.intro}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] ?? Globe;
            return (
              <ScrollReveal key={service.id} delayMs={idx * 65} className="h-full">
                <article className="emerald-border-card group flex h-full flex-col justify-between rounded-sm p-7 md:p-8">
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-emerald-brand/30 bg-emerald-deep/45 text-emerald-brand transition-all duration-300 group-hover:border-emerald-brand/70 group-hover:bg-emerald-brand group-hover:text-pure-black">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-medium tracking-[0.16em] text-white/40 tabular-nums transition-colors group-hover:text-emerald-light/80">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="mt-7 font-display text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-emerald-light">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-white/68">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/8 pt-5">
                    <span className="text-xs text-white/45">{service.timeline}</span>
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      aria-label={`Learn more about ${service.title}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-emerald-brand transition-all duration-200 hover:text-emerald-light focus-visible:outline-emerald-brand"
                    >
                      {data.learnMoreLabel}
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-brand/30 to-transparent"
      />
    </section>
  );
}
