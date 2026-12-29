import { useId } from 'react';
import type { ProjectPreviewVariant } from '../data/siteData';

interface PortfolioPreviewArtProps {
  variant: ProjectPreviewVariant;
  title: string;
}

/**
 * Bespoke dark-and-emerald UI / editorial visual previews for each portfolio piece.
 * Rendered purely with layered HTML/SVG so previews remain razor sharp across DPRs
 * with zero external image dependencies.
 */
export function PortfolioPreviewArt({ variant, title }: PortfolioPreviewArtProps) {
  const chartGradId = useId();

  if (variant === 'fintech-dashboard') {
    return (
      <div
        aria-label={`${title} platform preview`}
        className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#06241B] via-[#070E0C] to-[#000000] p-5"
      >
        <div className="bg-emerald-grid absolute inset-0 opacity-45" />
        <div className="relative z-10 flex h-full flex-col justify-between rounded-sm border border-emerald-brand/25 bg-pure-black/75 p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-display text-[11px] font-semibold tracking-wider text-emerald-light">
              KESTREL TREASURY
            </span>
            <span className="text-[10px] text-white/50 tabular-nums">USD · EUR · GBP</span>
          </div>
          <div className="my-3 grid grid-cols-3 gap-2">
            {[
              { l: 'Liquidity', v: '$48.2M' },
              { l: 'Yield', v: '+5.18%' },
              { l: 'Demo Lift', v: '+168%' },
            ].map((item) => (
              <div key={item.l} className="border border-white/10 bg-obsidian/90 p-2">
                <p className="text-[9px] text-white/45">{item.l}</p>
                <p className="mt-0.5 font-display text-xs font-semibold text-emerald-brand tabular-nums">
                  {item.v}
                </p>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 280 76" className="w-full" aria-hidden="true">
            <defs>
              <linearGradient id={chartGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#05C18B" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#05C18B" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,62 L38,54 L76,58 L114,38 L152,42 L190,22 L228,26 L280,10 L280,76 L0,76 Z"
              fill={`url(#${chartGradId})`}
            />
            <path
              d="M0,62 L38,54 L76,58 L114,38 L152,42 L190,22 L228,26 L280,10"
              fill="none"
              stroke="#05C18B"
              strokeWidth="2"
            />
            <circle cx="280" cy="10" r="3.5" fill="#A6F5D9" />
          </svg>
        </div>
      </div>
    );
  }

  if (variant === 'architectural-launch') {
    return (
      <div
        aria-label={`${title} editorial identity preview`}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-tr from-[#000000] via-[#063D2E] to-[#0B1613] p-6"
      >
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-emerald-brand/25 blur-3xl"
        />
        <div className="relative z-10 grid w-full grid-cols-12 items-end gap-3 border border-white/15 bg-pure-black/60 p-5 backdrop-blur-sm">
          <div className="col-span-7">
            <p className="text-[10px] tracking-[0.2em] text-emerald-light">VERIDIAN · 2025</p>
            <p className="mt-2 font-display text-2xl font-semibold leading-tight text-white">
              Net-Zero Living
            </p>
            <p className="mt-2 text-[11px] text-white/60">14.2M earned impressions</p>
          </div>
          <div className="col-span-5 flex h-28 flex-col justify-end gap-1.5 border-l border-white/10 pl-4">
            <div className="h-14 w-full bg-gradient-to-t from-emerald-brand/80 to-emerald-light/40" />
            <div className="flex gap-1.5">
              <div className="h-7 flex-1 bg-emerald-deep border border-emerald-brand/30" />
              <div className="h-7 flex-1 bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'mobility-app') {
    return (
      <div
        aria-label={`${title} mobile app preview`}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#041C15] to-[#000000] p-5"
      >
        <div className="bg-emerald-grid absolute inset-0 opacity-40" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-32 rounded-xl border border-emerald-brand/40 bg-obsidian p-3 shadow-2xl">
            <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-white/20" />
            <p className="text-[9px] text-emerald-light">VOLTRA PASS</p>
            <p className="mt-1 font-display text-sm font-semibold text-white">88% Battery</p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[88%] bg-gradient-to-r from-emerald-brand to-emerald-light" />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2">
              <span className="text-[9px] text-white/55">Next hub</span>
              <span className="text-[10px] font-semibold text-emerald-brand tabular-nums">3 min</span>
            </div>
          </div>
          <div className="w-28 rounded-xl border border-white/15 bg-pure-black/85 p-3">
            <p className="text-[9px] text-white/50">COMPLETION</p>
            <p className="mt-1 font-display text-xl font-semibold text-emerald-brand tabular-nums">91%</p>
            <p className="mt-2 text-[9px] text-white/60">3-step instant unlock flow</p>
            <div className="mt-3 h-6 w-full rounded-sm bg-emerald-brand/20 text-center text-[9px] font-semibold leading-6 text-emerald-light">
              Unlock Ride
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'press-engine') {
    return (
      <div
        aria-label={`${title} PR media coverage preview`}
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#080B0A] via-[#063D2E]/55 to-[#000000] p-6"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-[11px] font-medium tracking-[0.18em] text-emerald-brand">
            PRESS BRIEFING
          </span>
          <span className="text-[10px] text-white/50 tabular-nums">19 Tier-1 Outlets</span>
        </div>
        <div className="my-3 space-y-2.5">
          {[
            { outlet: 'GLOBAL TECH REVIEW', headline: 'Northstar defines enterprise zero-trust index' },
            { outlet: 'FINANCIAL BRIEF', headline: 'Security summit draws record $2.8M pipeline' },
            { outlet: 'CYBER INSIDER', headline: 'New research reshapes board-level response' },
          ].map((item, idx) => (
            <div
              key={item.outlet}
              className="flex items-center justify-between border border-white/10 bg-pure-black/65 px-3.5 py-2.5"
            >
              <div>
                <p className="text-[9px] tracking-wider text-emerald-light/85">{item.outlet}</p>
                <p className="text-[11px] font-medium text-white/90">{item.headline}</p>
              </div>
              <span className="ml-3 shrink-0 font-display text-[10px] text-emerald-brand tabular-nums">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'commerce-flagship') {
    return (
      <div
        aria-label={`${title} audio storefront preview`}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-tr from-[#000000] via-[#09120F] to-[#063D2E] p-6"
      >
        <div className="relative z-10 flex w-full items-center justify-between border border-white/12 bg-pure-black/70 p-5">
          <div>
            <p className="text-[10px] tracking-[0.18em] text-emerald-light">MONOLITH S-04</p>
            <p className="mt-1.5 font-display text-xl font-semibold text-white">Studio Reference</p>
            <p className="mt-1 text-xs text-white/60">28Hz – 40kHz · Active DSP</p>
            <p className="mt-4 font-display text-sm font-semibold text-emerald-brand tabular-nums">
              +112% Revenue
            </p>
          </div>
          <svg viewBox="0 0 110 110" className="h-24 w-24 shrink-0" aria-hidden="true">
            <rect x="14" y="8" width="82" height="94" rx="6" fill="#0B110F" stroke="rgba(166,245,217,0.3)" />
            <circle cx="55" cy="34" r="14" fill="#050807" stroke="#05C18B" strokeWidth="1.5" />
            <circle cx="55" cy="34" r="5" fill="#05C18B" opacity="0.7" />
            <circle cx="55" cy="74" r="21" fill="#050807" stroke="rgba(166,245,217,0.5)" strokeWidth="1.5" />
            <circle cx="55" cy="74" r="11" fill="#063D2E" stroke="#05C18B" strokeWidth="1.2" />
            <circle cx="55" cy="74" r="3" fill="#A6F5D9" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${title} growth analytics preview`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#063D2E]/65 via-[#070B09] to-[#000000] p-6"
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] tracking-[0.18em] text-emerald-light">SOLIS DEMAND ENGINE</p>
          <p className="mt-1 font-display text-2xl font-semibold text-white tabular-nums">4.1x ROAS</p>
        </div>
        <span className="text-[11px] font-medium text-emerald-brand tabular-nums">-41% CPL</span>
      </div>
      <div className="mt-5 flex h-24 items-end gap-2.5 border-b border-white/15 pb-1">
        {[34, 48, 42, 66, 59, 82, 74, 96].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-[2px] bg-gradient-to-t from-emerald-deep via-emerald-brand to-emerald-light"
            style={{ height: `${h}%`, opacity: 0.45 + i * 0.08 }}
          />
        ))}
      </div>
    </div>
  );
}
