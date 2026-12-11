import React, {useState} from 'react';
import {Gem} from 'lucide-react';
import type {CategoryItem} from '../types/store';

interface JewelleryImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function JewelleryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  priority = false,
  fallbackTitle = 'DC Fashion Jewellery',
}: JewelleryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#F1E9DD] via-[#E9DCC5] to-[#DFCDAE] text-[#64243B] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B9975B]/40 bg-[#FAF6EF]/80">
          <Gem className="h-5 w-5 text-[#B9975B]" strokeWidth={1.5} />
        </div>
        <span className="mt-3 px-4 text-center font-display text-base font-medium text-[#351421]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      style={{objectPosition}}
      className={`block h-full w-full object-cover ${imgClassName} ${className}`}
    />
  );
}

export function CategoryMotifArtwork({category}: {category: CategoryItem}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#351421] via-[#4D1B2E] to-[#64243B] p-6 text-center text-[#FAF6EF]">
      <svg
        viewBox="0 0 120 120"
        className="mb-4 h-20 w-20 text-[#D3B77E] opacity-85"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
        <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1" />
        <path
          d="M60 22L70 48L98 60L70 72L60 98L50 72L22 60L50 48Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(185, 151, 91, 0.14)"
        />
        <circle cx="60" cy="60" r="5" fill="currentColor" />
      </svg>
      <span className="font-script text-3xl text-[#D3B77E]">{category.shortTitle}</span>
      <span className="mt-1 text-xs tracking-[0.12em] uppercase text-[#E8DED5]">
        {category.occasionFocus}
      </span>
    </div>
  );
}
