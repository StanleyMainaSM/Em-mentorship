import React from 'react';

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
  const iconDimensions =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-[17px]';
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#0B192C]';
  const shieldFill = variant === 'light' ? '#132844' : '#0B192C';
  const goldStroke = variant === 'light' ? '#E7CA74' : '#C59B27';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M22 3L38 9.2V21.5C38 31.3 31.1 38.4 22 41C12.9 38.4 6 31.3 6 21.5V9.2L22 3Z"
          fill={shieldFill}
          stroke={goldStroke}
          strokeWidth="1.75"
        />
        <path
          d="M22 7.5L34 12.2V21.4C34 28.8 28.8 34.4 22 36.6C15.2 34.4 10 28.8 10 21.4V12.2L22 7.5Z"
          stroke={goldStroke}
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* Rising compass / pillar motif */}
        <path
          d="M22 12.5V29.5"
          stroke={goldStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M15.5 18.5L22 12.5L28.5 18.5"
          stroke={goldStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 25.5H29.5"
          stroke={goldStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="22" cy="25.5" r="2.1" fill={goldStroke} />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-semibold tracking-[0.06em] uppercase ${textSize} ${wordmarkColor} whitespace-nowrap shrink-0`}
        >
          EM Mentorship
        </span>
      )}
    </span>
  );
};
