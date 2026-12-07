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

  const badgeSize =
    size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-11 h-11 text-sm' : 'w-9 h-9 text-xs';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-[17px]';
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#0B192C]';
  const boxStyle =
    variant === 'light'
      ? 'bg-[#132844] text-[#E7CA74] border-[#D4AF37]/70'
      : 'bg-[#0B192C] text-[#E7CA74] border-[#C59B27]';

  const shouldRenderUploadedLogo = Boolean(OFFICIAL_LOGO_ASSET) && !logoLoadFailed;

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {shouldRenderUploadedLogo && OFFICIAL_LOGO_ASSET ? (
        <img
          src={OFFICIAL_LOGO_ASSET}
          alt={`${ORGANIZATION.name} official logo`}
          onError={() => setLogoLoadFailed(true)}
          className={`${badgeSize} object-contain shrink-0`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${badgeSize} inline-flex items-center justify-center rounded-sm border font-display font-bold tracking-[0.08em] shrink-0 ${boxStyle}`}
        >
          EM
        </span>
      )}
      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-[0.06em] uppercase ${textSize} ${wordmarkColor} whitespace-nowrap shrink-0`}
        >
          {ORGANIZATION.shortName}
        </span>
      )}
    </span>
  );
};
