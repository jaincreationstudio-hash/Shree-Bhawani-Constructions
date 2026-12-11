import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackBg?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientArchImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackBg = 'from-stone-800 via-stone-700 to-stone-900',
  fallbackTitle = 'Shree Bhawani Constructions',
  loading = 'eager',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-end p-6 bg-gradient-to-br ${fallbackBg} ${className}`}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 800 450"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 360 H800 M160 0 V450 M640 0 V450" stroke="currentColor" strokeWidth="1" />
          <rect x="220" y="140" width="360" height="220" stroke="currentColor" strokeWidth="1.5" />
          <line x1="220" y1="240" x2="580" y2="240" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="relative text-sm tracking-wide text-white/80">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
