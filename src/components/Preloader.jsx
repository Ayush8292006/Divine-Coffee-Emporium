import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Wordmark } from './Wordmark';

export function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const rootRef = useRef(null);
  const topCurtainRef = useRef(null);
  const bottomCurtainRef = useRef(null);
  const contentRef = useRef(null);
  const dripLineRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setCount(100);
      const timer = setTimeout(() => {
        setDone(true);
        onComplete?.();
      }, 250);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const counterObj = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });

      // Drip line drops from top
      tl.fromTo(
        dripLineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        { scaleY: 1, duration: 0.75, ease: 'power3.inOut' }
      )
        // Wordmark fades up gently
        .fromTo(
          wordmarkRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          '-=0.35'
        )
        // Counter 0 -> 100
        .to(
          counterObj,
          {
            val: 100,
            duration: 1.05,
            ease: 'power2.inOut',
            onUpdate: () => setCount(Math.round(counterObj.val)),
          },
          '-=0.4'
        )
        // Fade out center content
        .to(contentRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.35,
          ease: 'power2.in',
        })
        // Split curtains horizontally/vertically
        .to(
          topCurtainRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '-=0.05'
        )
        .to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '<'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Divine Coffee Emporium"
      className="fixed inset-0 z-[1000] pointer-events-auto overflow-hidden"
    >
      {/* Top Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#1E120C] border-b border-[#B98A4A]/25 will-change-transform"
      />
      {/* Bottom Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#1E120C] border-t border-[#B98A4A]/25 will-change-transform"
      />

      {/* Center Wordmark + Coffee-Drip Line + Counter */}
      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-[#FAF5EC]"
      >
        {/* Vertical coffee-drip brass line */}
        <div className="mb-7 flex flex-col items-center">
          <div
            ref={dripLineRef}
            className="h-16 w-[1px] bg-gradient-to-b from-transparent via-[#B98A4A] to-[#B98A4A]"
          />
          <span className="mt-1 h-2 w-1.5 rounded-b-full rounded-t-sm bg-[#B98A4A]" />
        </div>

        <div ref={wordmarkRef} className="text-center">
          <Wordmark light size="lg" className="items-center" />
          <p className="mt-3 text-[11px] tracking-[0.3em] uppercase text-[#F3E9DA]/60">
            DLF Phase 1 · Gurugram
          </p>
        </div>

        {/* Counter 000 - 100 */}
        <div className="mt-10 flex items-center gap-4 text-xs tracking-[0.26em] text-[#B98A4A]">
          <span className="h-[1px] w-10 bg-[#B98A4A]/40" />
          <span className="font-serif-display text-2xl tabular-nums text-[#FAF5EC]">
            {String(count).padStart(3, '0')}
          </span>
          <span className="h-[1px] w-10 bg-[#B98A4A]/40" />
        </div>
      </div>
    </div>
  );
}
