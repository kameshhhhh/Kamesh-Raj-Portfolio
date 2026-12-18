import React, { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#111111] to-[#080808] p-6 text-center border border-[#F4F0ED]/10 ${className}`}
      >
        <span className="font-display text-2xl tracking-tight text-[#F4F0ED]">
          {fallbackTitle || alt}
        </span>
        {fallbackSubtitle && (
          <span className="mt-1.5 text-xs text-[#9A948E]">{fallbackSubtitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
