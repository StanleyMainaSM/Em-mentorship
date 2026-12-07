import React from 'react';
import { OFFICIAL_LOGO_ASSET, ORGANIZATION } from '../data/organization';

interface BrandMarkProps { variant?: 'light' | 'dark'; size?: 'sm' | 'md' | 'lg'; showWordmark?: boolean; }

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'dark', size = 'md', showWordmark = true }) => {
  const dimensions = size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16' : 'h-12 w-12';
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#10233A]';
  const accent = variant === 'light' ? '#E7CA74' : '#B98B22';
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap">
      <img src={OFFICIAL_LOGO_ASSET} alt="Official EM Mentorship logo" className={`${dimensions} shrink-0 rounded-sm object-contain`} />
      {showWordmark && <span className="flex flex-col leading-none">
        <span className={`${wordmarkColor} font-sans text-[.68rem] font-bold uppercase tracking-[.24em]`}>EM</span>
        <span className={`${wordmarkColor} mt-1 font-serif text-[1.08rem] font-semibold uppercase tracking-[.08em]`}>Mentorship</span>
        <span className="mt-1 text-[8px] font-semibold uppercase tracking-[.16em]" style={{ color: accent }}>{ORGANIZATION.motto}</span>
      </span>}
    </span>
  );
};
