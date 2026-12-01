import React, { useRef } from 'react';

/**
 * Subtle magnetic button/anchor wrapper for desktop pointers.
 * Uses transform only (GPU-composited) and respects prefers-reduced-motion.
 */
export function MagneticButton({
  as = 'button',
  children,
  className = '',
  strength = 0.22,
  ...props
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate3d(${relX * strength}px, ${relY * strength}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
