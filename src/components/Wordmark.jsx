import React from 'react';
import { SITE_CONFIG } from '../data/content';

export function Wordmark({ light = false, size = 'md', className = '' }) {
  if (SITE_CONFIG.logoUrl) {
    return (
      <img
        src={SITE_CONFIG.logoUrl}
        alt={SITE_CONFIG.name}
        className={`h-9 w-auto object-contain ${className}`}
      />
    );
  }

  const sizeClasses = {
    sm: 'text-lg sm:text-xl',
    md: 'text-xl sm:text-2xl',
    lg: 'text-3xl sm:text-4xl',
  }[size] || 'text-xl sm:text-2xl';

  return (
    <span
      className={`inline-flex flex-col leading-none select-none ${
        light ? 'text-[#FAF5EC]' : 'text-[#1E120C]'
      } ${className}`}
    >
      <span
        className={`font-serif-display font-medium tracking-[0.14em] uppercase ${sizeClasses}`}
      >
        Divine
      </span>
      <span
        className={`text-[9px] sm:text-[10px] tracking-[0.34em] uppercase mt-0.5 ${
          light ? 'text-[#B98A4A]' : 'text-[#8C6530]'
        }`}
      >
        Coffee Emporium
      </span>
    </span>
  );
}
