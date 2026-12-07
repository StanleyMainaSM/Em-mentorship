import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'EM Mentorship',
  aspectClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-[#0B192C] text-white flex flex-col items-center justify-center p-6 text-center ${aspectClassName} ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #D4AF37 0%, transparent 55%), radial-gradient(circle at 80% 80%, #1D3A60 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <span className="w-11 h-11 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#E7CA74]">
            <Compass className="w-5 h-5" />
          </span>
          <p className="font-serif text-lg font-semibold text-white">{fallbackTitle}</p>
          <p className="text-xs text-slate-300 max-w-xs">Nairobi, Kenya</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
};
