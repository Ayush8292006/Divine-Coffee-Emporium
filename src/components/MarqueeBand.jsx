import React from 'react';
import { MARQUEE_ITEMS } from '../data/content';

export function MarqueeBand({ dark = false }) {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Divine Coffee Emporium highlights"
      className={`relative overflow-hidden border-y py-4 sm:py-5 select-none ${
        dark
          ? 'bg-[#1E120C] border-[#B98A4A]/35 text-[#F3E9DA]'
          : 'bg-[#F3E9DA] border-[#B98A4A]/45 text-[#1E120C]'
      }`}
    >
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-6 sm:gap-8 pr-6 sm:pr-8 whitespace-nowrap"
          >
            <span className="font-serif-display italic text-xl sm:text-2xl tracking-wide">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rotate-45 bg-[#B98A4A]"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
