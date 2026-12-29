import type { SiteConfig } from '../types/siteConfig';
import { sanitizeHref } from '../utils/adminLogic';
import { ScrollReveal } from './ScrollReveal';
import { DribbbleIcon, InstagramIcon, LinkedInIcon, XSocialIcon } from './SocialIcons';

interface TeamSectionProps {
  data: SiteConfig['teamSection'];
}

export function TeamSection({ data }: TeamSectionProps) {
  return (
    <section
      id="team"
      className="relative overflow-hidden bg-pure-black py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[30%] h-[480px] w-[480px] rounded-full bg-emerald-brand/10 blur-[140px]"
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

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.members.map((member, idx) => (
            <ScrollReveal key={member.id} delayMs={idx * 75} className="h-full">
              <article className="emerald-border-card group flex h-full flex-col overflow-hidden rounded-sm">
                <div
                  className="relative aspect-[4/4.2] w-full overflow-hidden border-b border-white/10"
                  style={{
                    background: `linear-gradient(${member.accentAngle}deg, #063D2E 0%, #0A1411 52%, #000000 100%)`,
                  }}
                >
                  <div aria-hidden="true" className="bg-emerald-grid absolute inset-0 opacity-35" />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-8 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-emerald-brand/25 blur-[50px] transition-transform duration-500 group-hover:scale-125"
                  />

                  <svg
                    viewBox="0 0 240 250"
                    className="relative z-10 h-full w-full"
                    role="img"
                    aria-label={`Studio portrait of ${member.name}`}
                  >
                    <circle cx="120" cy="96" r="56" fill="none" stroke="rgba(166,245,217,0.22)" strokeWidth="1" />
                    <path
                      d="M42,250 C48,188 82,162 120,162 C158,162 192,188 198,250 Z"
                      fill="#07110E"
                      stroke="rgba(5,193,139,0.38)"
                      strokeWidth="1.2"
                    />
                    <circle cx="120" cy="104" r="36" fill="#0A1814" stroke="rgba(166,245,217,0.48)" strokeWidth="1.2" />
                    <text
                      x="120"
                      y="112"
                      textAnchor="middle"
                      fill="#05C18B"
                      fontSize="24"
                      fontWeight="600"
                      fontFamily="Sora, sans-serif"
                      letterSpacing="0.06em"
                    >
                      {member.initials}
                    </text>
                  </svg>

                  <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-end gap-2 bg-gradient-to-t from-pure-black/90 via-pure-black/50 to-transparent px-4 py-3">
                    {member.socials.linkedin && (
                      <a
                        href={sanitizeHref(member.socials.linkedin, '#team')}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-pure-black/80 text-white/80 transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                      >
                        <LinkedInIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {member.socials.x && (
                      <a
                        href={sanitizeHref(member.socials.x, '#team')}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.name} on X`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-pure-black/80 text-white/80 transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                      >
                        <XSocialIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {member.socials.instagram && (
                      <a
                        href={sanitizeHref(member.socials.instagram, '#team')}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.name} on Instagram`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-pure-black/80 text-white/80 transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {member.socials.dribbble && (
                      <a
                        href={sanitizeHref(member.socials.dribbble, '#team')}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.name} on Dribbble`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-pure-black/80 text-white/80 transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                      >
                        <DribbbleIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-emerald-light">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-brand">{member.role}</p>
                    <p className="mt-3 text-xs leading-relaxed text-white/62">{member.bio}</p>
                  </div>
                  <p className="mt-5 border-t border-white/8 pt-3.5 text-xs text-white/48">
                    {member.specialty}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
    </section>
  );
}
