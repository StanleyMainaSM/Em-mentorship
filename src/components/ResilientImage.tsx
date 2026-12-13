import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import type { PhotoAsset } from '../data/organization';

interface ResilientImageProps {
  src: string | PhotoAsset;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  aspectClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'EM Mentorship',
  aspectClassName = '',
  priority = false,
  sizes,
}) => {
  const [hasError, setHasError] = useState(false);

  const asset: PhotoAsset | null = typeof src === 'string' ? null : src;
  const fallbackSrc = asset ? asset.src : (src as string);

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

  const imgProps = {
    src: fallbackSrc,
    alt,
    width: asset?.width,
    height: asset?.height,
    onError: () => setHasError(true),
    className,
    loading: (priority ? 'eager' : 'lazy') as 'eager' | 'lazy',
    decoding: (priority ? 'sync' : 'async') as 'sync' | 'async',
    fetchPriority: (priority ? 'high' : 'auto') as 'high' | 'auto',
  };

  if (asset?.webpSrcSet) {
    return (
      <picture className="contents">
        <source
          type="image/webp"
          srcSet={asset.webpSrcSet}
          sizes={sizes || asset.sizes || '100vw'}
        />
        <img {...imgProps} />
      </picture>
    );
  }

  return <img {...imgProps} />;
};
