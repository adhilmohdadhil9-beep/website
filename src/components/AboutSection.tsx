import { Compass, Target } from 'lucide-react';
import type { SiteConfig } from '../types/siteConfig';
import { AnimatedCounter } from './AnimatedCounter';
import { ScrollReveal } from './ScrollReveal';

interface AboutSectionProps {
  data: SiteConfig['about'];
}

export function AboutSection({ data }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-obsidian py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-emerald-deep/35 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5">
            <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-sm border border-emerald-brand/20 bg-emerald-linear-deep p-8 md:p-10">
              <div
                aria-hidden="true"
                className="bg-emerald-grid pointer-events-none absolute inset-0 opacity-45"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-brand/20 blur-[90px]"
              />

              <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-5">
                <span className="font-display text-xs font-medium tracking-[0.2em] text-emerald-light">
                  {data.badge}
                </span>
                <span className="text-xs text-white/60 tabular-nums">{data.stamp}</span>
              </div>

              <div className="relative z-10 my-10 flex flex-1 items-center justify-center">
                <svg
                  viewBox="0 0 360 280"
                  className="h-auto w-full max-w-[340px]"
                  role="img"
                  aria-label="Abstract architectural monolith artwork representing the four pillars"
                >
                  <defs>
                    <linearGradient id="pillarGradA" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#05C18B" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#063D2E" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="pillarGradB" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#063D2E" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#A6F5D9" stopOpacity="0.5" />
                    </linearGradient>
                  </defs>

                  <polygon
                    points="24,230 180,170 336,230 180,270"
                    fill="rgba(5,193,139,0.06)"
                    stroke="rgba(166,245,217,0.22)"
                    strokeWidth="1"
                  />
                  <line x1="102" y1="200" x2="258" y2="250" stroke="rgba(5,193,139,0.2)" strokeWidth="1" />
                  <line x1="258" y1="200" x2="102" y2="250" stroke="rgba(5,193,139,0.2)" strokeWidth="1" />

                  <g>
                    <rect x="78" y="102" width="38" height="122" fill="url(#pillarGradA)" opacity="0.72" />
                    <polygon points="78,102 97,90 135,90 116,102" fill="rgba(166,245,217,0.35)" />
                    <rect x="116" y="102" width="19" height="122" fill="#041913" opacity="0.92" />

                    <rect x="138" y="54" width="42" height="176" fill="url(#pillarGradB)" opacity="0.88" />
                    <polygon points="138,54 159,40 201,40 180,54" fill="rgba(5,193,139,0.75)" />
                    <rect x="180" y="54" width="21" height="176" fill="#03120E" opacity="0.94" />

                    <rect x="204" y="84" width="40" height="148" fill="url(#pillarGradA)" opacity="0.82" />
                    <polygon points="204,84 224,72 264,72 244,84" fill="rgba(166,245,217,0.48)" />
                    <rect x="244" y="84" width="20" height="148" fill="#041913" opacity="0.92" />

                    <rect x="266" y="132" width="34" height="94" fill="url(#pillarGradB)" opacity="0.65" />
                    <polygon points="266,132 283,122 317,122 300,132" fill="rgba(5,193,139,0.55)" />
                  </g>

                  <line x1="44" y1="148" x2="324" y2="112" stroke="#A6F5D9" strokeWidth="2" strokeDasharray="6 6" />
                  <circle cx="159" cy="133" r="5" fill="#05C18B" />
                  <circle cx="224" cy="125" r="4" fill="#A6F5D9" />
                  <circle cx="283" cy="117" r="3.5" fill="#05C18B" />

                  <text x="97" y="250" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="Manrope">
                    {data.artworkPillars[0]}
                  </text>
                  <text x="159" y="256" textAnchor="middle" fill="#A6F5D9" fontSize="9" fontFamily="Manrope">
                    {data.artworkPillars[1]}
                  </text>
                  <text x="224" y="250" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="Manrope">
                    {data.artworkPillars[2]}
                  </text>
                  <text x="283" y="242" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="9" fontFamily="Manrope">
                    {data.artworkPillars[3]}
                  </text>
                </svg>
              </div>

              <div className="relative z-10 border-t border-white/12 pt-5">
                <p className="font-display text-lg font-medium text-white">{data.artworkTitle}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{data.artworkSubtitle}</p>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col justify-center lg:col-span-7">
            <ScrollReveal>
              <p className="text-sm font-medium tracking-[0.16em] text-emerald-brand">
                {data.eyebrow}
              </p>
              <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white md:text-4xl lg:text-[2.75rem]">
                {data.headlinePrefix}{' '}
                <span className="text-emerald-gradient">{data.headlineHighlight}</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {data.overview}
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={100}>
              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/10 pt-9 sm:grid-cols-2">
                <div>
                  <div className="mb-3 flex items-center gap-2.5 text-emerald-brand">
                    <Target className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-white">
                      {data.missionTitle}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-white/68">{data.missionText}</p>
                </div>
                <div>
                  <div className="mb-3 flex items-center gap-2.5 text-emerald-brand">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-white">
                      {data.visionTitle}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-white/68">{data.visionText}</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={180}>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-9 sm:grid-cols-3">
                {data.stats.map((stat) => (
                  <div key={stat.id}>
                    <div className="font-display text-3xl font-semibold tracking-tight text-emerald-brand md:text-4xl">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-white">{stat.label}</p>
                    <p className="mt-0.5 text-xs text-white/55">{stat.detail}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
    </section>
  );
}
