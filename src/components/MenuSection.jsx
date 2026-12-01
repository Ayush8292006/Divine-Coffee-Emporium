import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_DATA } from '../data/content';
import { BrassOrnament } from './Icons';

export function MenuSection() {
  const [activeTab, setActiveTab] = useState(MENU_DATA.categories[0].id);
  const [hoveredImage, setHoveredImage] = useState(null);
  const previewRef = useRef(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  const currentCategory =
    MENU_DATA.categories.find((cat) => cat.id === activeTab) || MENU_DATA.categories[0];

  // Smooth RAF cursor follower for floating menu preview image (desktop only)
  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    let rafId = null;

    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.14;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.14;

      if (previewRef.current) {
        const offsetX = currentPos.current.x > window.innerWidth * 0.68 ? -204 : 44;
        const offsetY = currentPos.current.y > window.innerHeight * 0.65 ? -215 : 28;
        previewRef.current.style.transform = `translate3d(${currentPos.current.x + offsetX}px, ${
          currentPos.current.y + offsetY
        }px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleRowMove = (e) => {
    targetPos.current.x = e.clientX;
    targetPos.current.y = e.clientY;
  };

  return (
    <section
      id="menu"
      className="paper-grain relative bg-[#F3E9DA] text-[#1E120C] py-24 sm:py-32 lg:py-36 border-y border-[#B98A4A]/35"
    >
      {/* Floating Cursor-Follow Photo Preview (Desktop only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden lg:block h-52 w-40 overflow-hidden border border-[#B98A4A] bg-[#1E120C] shadow-2xl transition-opacity duration-300 will-change-transform ${
          hoveredImage ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {hoveredImage && (
          <img
            src={hoveredImage.image}
            alt=""
            className="editorial-photo h-full w-full object-cover"
          />
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#B98A4A]/40 pb-8">
          <div>
            <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#3B2417]">
              <span className="font-serif-display text-lg text-[#B98A4A]">
                {MENU_DATA.sectionNumber}
              </span>
              <span className="h-[1px] w-8 bg-[#B98A4A]" />
              <span>{MENU_DATA.kicker}</span>
            </div>
            <h2 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05] text-[#1E120C]">
              {MENU_DATA.heading}
            </h2>
          </div>

          {/* Editorial Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2 sm:gap-6 border-t lg:border-t-0 border-[#B98A4A]/25 pt-4 lg:pt-0"
          >
            {MENU_DATA.categories.map((cat) => {
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative min-h-[44px] px-3 py-2 text-xs sm:text-[13px] tracking-[0.2em] uppercase transition-colors ${
                    isActive
                      ? 'text-[#1E120C] font-semibold'
                      : 'text-[#3B2417]/65 hover:text-[#1E120C]'
                  }`}
                >
                  <span>{cat.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="menu-tab-underline"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-3 right-3 bottom-1 h-[1.5px] bg-[#B98A4A]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Editorial Ledger List (NOT cards) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onMouseLeave={() => setHoveredImage(null)}
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-2"
          >
            {currentCategory.items.map((item) => (
              <div
                key={item.name}
                onMouseEnter={(e) => {
                  targetPos.current = { x: e.clientX, y: e.clientY };
                  setHoveredImage(item);
                }}
                onMouseMove={handleRowMove}
                className="group border-b border-[#B98A4A]/25 py-5 transition-colors hover:border-[#B98A4A]"
              >
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif-display text-2xl sm:text-[26px] font-normal text-[#1E120C] group-hover:text-[#3B2417] transition-colors shrink-0">
                    {item.name}
                  </h3>
                  {/* Dotted Brass Leader Line */}
                  <span
                    aria-hidden="true"
                    className="flex-1 border-b border-dotted border-[#B98A4A]/65 -translate-y-1"
                  />
                  <span className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#8C6530] shrink-0">
                    {item.price}
                  </span>
                </div>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#3B2417]/80 max-w-lg">
                  {item.note}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Editorial Note */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#3B2417]/75">
          <div className="flex items-center gap-4 text-[#B98A4A]">
            <BrassOrnament className="w-24 h-4" />
            <span className="italic font-serif-display text-base text-[#3B2417]">
              {MENU_DATA.note}
            </span>
          </div>
          <span className="hidden lg:inline tracking-[0.2em] uppercase text-[11px] text-[#3B2417]/60">
            Hover any pour to preview
          </span>
        </div>
      </div>
    </section>
  );
}
