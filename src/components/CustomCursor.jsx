import React, { useEffect, useRef, useState } from 'react';

/**
 * Desktop-only bespoke coffee-bean cursor dot that expands smoothly
 * over interactive links, buttons, and images. Disabled on touch devices.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const isDesktop = window.innerWidth >= 1024;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFineHover || !isDesktop || reducedMotion) return;

    setEnabled(true);

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let rafId = null;
    let visible = false;
    let expanded = false;

    const onTouchStart = () => {
      setEnabled(false);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
      }

      const interactive = e.target.closest(
        'a, button, input, textarea, select, [data-cursor="expand"], img'
      );
      const shouldExpand = Boolean(interactive);
      if (shouldExpand !== expanded) {
        expanded = shouldExpand;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${
            expanded ? 1.85 : 1
          })`;
        }
        if (dotRef.current) {
          dotRef.current.dataset.expanded = expanded ? 'true' : 'false';
        }
      }
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;

      if (dotRef.current) {
        const scale = expanded ? 1.35 : 1;
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) rotate(28deg) scale(${scale})`;
      }
      if (ringRef.current) {
        const scale = expanded ? 1.85 : 1;
        ringRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer brass hairline halo */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden lg:block h-8 w-8 rounded-full border border-[#B98A4A]/65 opacity-0 transition-opacity duration-300 will-change-transform"
      />
      {/* Inner coffee-bean shaped dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden lg:flex h-3.5 w-2.5 items-center justify-center rounded-[50%] bg-[#B98A4A] opacity-0 transition-opacity duration-200 will-change-transform shadow-sm"
      >
        <span className="block h-2.5 w-[1px] bg-[#1E120C]/75" />
      </div>
    </>
  );
}
