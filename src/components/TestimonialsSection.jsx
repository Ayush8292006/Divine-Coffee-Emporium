import React from 'react';
import { SITE_CONFIG } from '../data/content';

/**
 * Renders ONLY if the client provides real testimonials in content.js.
 * Skipped completely otherwise — no fake reviews or invented customer names.
 */
export function TestimonialsSection() {
  if (!SITE_CONFIG.testimonials || SITE_CONFIG.testimonials.length === 0) {
    return null;
  }

  return (
    <section className="paper-grain relative bg-[#F3E9DA] text-[#1E120C] py-24 sm:py-32 border-t border-[#B98A4A]/35">
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="border-b border-[#B98A4A]/35 pb-6">
          <p className="text-xs tracking-[0.26em] uppercase text-[#8C6530]">
            Guest Notes
          </p>
          <h2 className="mt-2 font-serif-display text-4xl sm:text-5xl font-light">
            From Our Regulars
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SITE_CONFIG.testimonials.map((item, idx) => (
            <blockquote
              key={idx}
              className="border-l border-[#B98A4A] pl-6 flex flex-col justify-between"
            >
              <p className="font-serif-display italic text-2xl leading-relaxed text-[#1E120C]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-5 text-xs tracking-[0.2em] uppercase text-[#3B2417]/75">
                — {item.author}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
