import type { SiteConfig } from '../types/siteConfig';
import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';

interface WhyChooseUsSectionProps {
  data: SiteConfig['whyUsSection'];
}

export function WhyChooseUsSection({ data }: WhyChooseUsSectionProps) {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-emerald-linear-deep py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[960px] -translate-x-1/2 rounded-full bg-emerald-brand/14 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="bg-emerald-grid pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-[0.16em] text-emerald-light">
            {data.eyebrow}
          </p>
          <h2
            className="mt-4 max-w-4xl text-balance font-display font-semibold leading-[1.08] tracking-[-0.03em] text-white"
            style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.85rem)' }}
          >
            {data.headlinePrefix}{' '}
            <span className="text-emerald-gradient">{data.headlineHighlight}</span>
          </h2>
        </ScrollReveal>

        {data.stats.length > 0 && (
          <ScrollReveal delayMs={100}>
            <div className="mt-16 grid grid-cols-1 gap-8 border-y border-emerald-light/18 py-12 sm:grid-cols-2 lg:grid-cols-4">
              {data.stats.map((stat) => (
                <div key={stat.id} className="flex flex-col">
                  <div className="font-display text-5xl font-semibold tracking-tight text-emerald-brand md:text-6xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} durationMs={1600} />
                  </div>
                  <p className="mt-3 font-display text-base font-semibold text-white">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-sm text-white/62">{stat.context}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
          {data.pillars.map((pillar, idx) => (
            <ScrollReveal key={`${pillar.index}-${idx}`} delayMs={idx * 70}>
              <div className="flex items-start gap-6 border-b border-white/10 pb-8">
                <span className="font-display text-3xl font-semibold leading-none text-emerald-brand/80 tabular-nums md:text-4xl">
                  {pillar.index}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-brand/40 to-transparent"
      />
    </section>
  );
}
