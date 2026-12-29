import { Quote, Star } from 'lucide-react';
import type { SiteConfig } from '../types/siteConfig';
import { ScrollReveal } from './ScrollReveal';

interface TestimonialsSectionProps {
  data: SiteConfig['testimonialsSection'];
}

export function TestimonialsSection({ data }: TestimonialsSectionProps) {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-obsidian py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-deep/35 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.16em] text-emerald-brand">
              {data.eyebrow}
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white md:text-4xl lg:text-[2.75rem]">
              {data.headlinePrefix}{' '}
              <span className="text-emerald-gradient">{data.headlineHighlight}</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {data.items.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 80} className="h-full">
              <article className="emerald-border-card flex h-full flex-col justify-between rounded-sm p-7 md:p-8">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-emerald-brand"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: Math.max(1, Math.min(5, item.rating)) }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-4 w-4 fill-emerald-brand text-emerald-brand"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-emerald-brand/35" aria-hidden="true" />
                  </div>

                  <blockquote className="mt-6 text-sm leading-relaxed text-white/82 md:text-[15px]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="mb-4 text-xs font-medium text-emerald-light/90">{item.impact}</p>
                  <div className="flex items-center gap-3.5">
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-brand/40 bg-gradient-to-br from-emerald-deep to-pure-black font-display text-sm font-semibold text-emerald-light"
                    >
                      {item.initials}
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-xs text-white/58">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-brand/35 to-transparent"
      />
    </section>
  );
}
