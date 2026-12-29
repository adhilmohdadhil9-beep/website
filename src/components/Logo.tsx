import { useEffect, useState } from 'react';

const LOGO_SRC = '/assets/aistudio/4pr_for_web_846496d9.png';

/**
 * Shared SVG color matrix filter mounted once at the app root.
 * Preserves the exact #05C18B brand green while converting the dark #231F20
 * wordmark pixels to crisp #FFFFFF on pure black backgrounds (keeping alpha intact).
 */
export function LogoFilterDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 h-0 w-0 overflow-hidden"
    >
      <defs>
        <filter id="fourpr-dark-logo" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="1.33 -1.33 0 0 1  0.33 -0.33 0 0 1  0.617 -0.617 0 0 1  0 0 0 1 0"
          />
        </filter>
      </defs>
    </svg>
  );
}

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  logoUrl?: string;
  name?: string;
}

export function Logo({ className = '', size = 'md', logoUrl, name = 'FOUR PR Media' }: LogoProps) {
  const [failed, setFailed] = useState(false);
  const src = (logoUrl && logoUrl.trim()) || LOGO_SRC;
  const isDefaultLogo = src === LOGO_SRC;

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const heightClasses = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
  }[size];

  if (failed) {
    return (
      <span className={`inline-flex items-center font-display text-lg font-bold tracking-tight text-white whitespace-nowrap ${className}`}>
        <span className="text-emerald-brand mr-1">#4</span>
        {name}
      </span>
    );
  }

  if (!isDefaultLogo) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        draggable={false}
        className={`w-auto shrink-0 select-none object-contain ${heightClasses} ${className}`}
      />
    );
  }

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden ${heightClasses} ${className}`}
      style={{ aspectRatio: '4500 / 1795' }}
    >
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        draggable={false}
        className="absolute left-0 w-full max-w-none select-none object-cover"
        style={{
          height: '250.7%',
          top: '-75.77%',
          filter: 'url(#fourpr-dark-logo)',
        }}
      />
    </span>
  );
}
