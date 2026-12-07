import React, { useState } from 'react';
import { OFFICIAL_LOGO_ASSET, ORGANIZATION } from '../data/organization';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
}) => {
  const [logoLoadFailed, setLogoLoadFailed] = useState(false);
  const dimensions = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';
  const wordmarkSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#10233A]';
  const accent = variant === 'light' ? '#E7CA74' : '#B98B22';
  const showLogo = Boolean(OFFICIAL_LOGO_ASSET) && !logoLoadFailed;

  return (
    <span className="inline-flex items-center gap-3.5 whitespace-nowrap">
      {showLogo && OFFICIAL_LOGO_ASSET ? (
        <img
          src={OFFICIAL_LOGO_ASSET}
          alt={`${ORGANIZATION.name} official logo`}
          onError={() => setLogoLoadFailed(true)}
          className={`${dimensions} shrink-0 object-contain`}
        />
      ) : (
        <span className={`${dimensions} relative inline-flex shrink-0 items-center justify-center border border-[#D4AF37]/80 bg-[#0B192C] text-[#E7CA74]`}>
          <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M24 3.5 44.5 24 24 44.5 3.5 24Z" fill="none" stroke={accent} strokeWidth="1" />
            <path d="M11 34V14h3.5l9.5 12 9.5-12H37v20h-4V20l-9 11-9-11v14Z" fill={accent} />
          </svg>
        </span>
      )}
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`${wordmarkColor} font-sans text-[.68rem] font-bold uppercase tracking-[.24em]`}>EM</span>
          <span className={`${wordmarkColor} mt-1 font-serif text-[1.08rem] font-semibold uppercase tracking-[.08em] ${wordmarkSize}`}>Mentorship</span>
          <span className="mt-1 text-[8px] font-semibold uppercase tracking-[.22em]" style={{ color: accent }}>Learn · Lead · Become</span>
        </span>
      )}
    </span>
  );
};
