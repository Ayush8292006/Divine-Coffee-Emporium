import React, { useRef, useState } from 'react';
import { BEANS_CATALOG, SITE_CONFIG } from '../data/content';
import { ArrowLeftIcon, ArrowRightIcon, WhatsAppIcon } from './Icons';

/**
 * Custom drawn SVG Roast Level Dial (Light / Medium / Dark)
 */
function RoastDial({ level, score }) {
  // Angle from -75deg (Light) to +75deg (Dark)
  const angle = -75 + (score / 100) * 150;

  return (
    <div className="flex items-center gap-4">
      <svg
        viewBox="0 0 88 52"
        className="w-20 h-12 shrink-0"
        role="img"
        aria-label={`Roast level: ${level}`}
      >
        {/* Semicircle Track */}
        <path
          d="M 10 44 A 34 34 0 0 1 78 44"
          fill="none"
          stroke="#B98A4A"
          strokeOpacity="0.3"
          strokeWidth="2"
        />
        {/* Ticks: Light, Medium, Dark */}
        <line x1="12" y1="44" x2="17" y2="44" stroke="#B98A4A" strokeWidth="1.2" />
        <line x1="44" y1="10" x2="44" y2="15" stroke="#B98A4A" strokeWidth="1.2" />
        <line x1="76" y1="44" x2="71" y2="44" stroke="#B98A4A" strokeWidth="1.2" />

        {/* Needle */}
        <g transform={`rotate(${angle} 44 44)`}>
          <line
            x1="44"
            y1="44"
            x2="44"
            y2="16"
            stroke="#1E120C"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
        <circle cx="44" cy="44" r="3" fill="#B98A4A" />
      </svg>
      <div>
        <span className="block text-[10px] tracking-[0.22em] uppercase text-[#3B2417]/65">
          Roast Profile
        </span>
        <span className="font-serif-display text-lg text-[#1E120C]">
          {level} Roast
        </span>
      </div>
    </div>
  );
}

export function ShopBeans() {
  const sliderRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const [draggingUI, setDraggingUI] = useState(false);
  const [noticeId, setNoticeId] = useState(null);

  const onPointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    const el = sliderRef.current;
    if (!el) return;
    isDragging.current = true;
    setDraggingUI(true);
    startX.current = e.pageX - el.offsetLeft;
    scrollStart.current = el.scrollLeft;
  };

  const onPointerMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.25;
    sliderRef.current.scrollLeft = scrollStart.current - walk;
  };

  const stopDrag = () => {
    isDragging.current = false;
    setDraggingUI(false);
  };

  const scrollByCard = (dir) => {
    const el = sliderRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  const handleEnquire = (bean) => {
    const wa = SITE_CONFIG.contact.whatsappNumber;
    if (wa) {
      const msg = encodeURIComponent(
        `Hello Divine Coffee Emporium, I would like to enquire about ${bean.name} (${bean.roastLevel} Roast).`
      );
      window.open(`https://wa.me/${wa}?text=${msg}`, '_blank', 'noopener,noreferrer');
    } else {
      setNoticeId(bean.id);
      setTimeout(() => setNoticeId(null), 4000);
    }
  };

  return (
    <section
      id="shop-beans"
      className="paper-grain relative bg-[#F3E9DA] text-[#1E120C] py-24 sm:py-32 border-t border-[#B98A4A]/35 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#B98A4A]/35 pb-8">
          <div>
            <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#3B2417]">
              <span className="font-serif-display text-lg text-[#B98A4A]">05</span>
              <span className="h-[1px] w-8 bg-[#B98A4A]" />
              <span>Coffee Store · Take Home Roasts</span>
            </div>
            <h2 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05]">
              Shop the Beans
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-[11px] tracking-[0.22em] uppercase text-[#3B2417]/65 mr-2">
              Drag or slide
            </span>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous coffee roast"
              className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/50 text-[#1E120C] hover:bg-[#1E120C] hover:text-[#FAF5EC] transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next coffee roast"
              className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/50 text-[#1E120C] hover:bg-[#1E120C] hover:text-[#FAF5EC] transition-colors"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Draggable Editorial Posters */}
      <div
        ref={sliderRef}
        onMouseDown={onPointerDown}
        onMouseMove={onPointerMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={`relative z-10 mt-12 no-scrollbar flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory lg:snap-none px-5 sm:px-8 lg:px-14 pb-4 select-none ${
          draggingUI ? 'cursor-grabbing' : 'lg:cursor-grab'
        }`}
      >
        {BEANS_CATALOG.map((bean) => (
          <article
            key={bean.id}
            className="w-[84vw] sm:w-[390px] lg:w-[410px] flex-shrink-0 snap-center border border-[#B98A4A]/45 bg-[#FAF5EC] flex flex-col justify-between"
          >
            {/* Poster Top: Framed Photography + Lot Stamp */}
            <div className="relative aspect-[4/4] overflow-hidden border-b border-[#B98A4A]/35 bg-[#1E120C]">
              <img
                src={bean.image}
                alt={`${bean.name} — ${bean.roastLevel} roast coffee beans`}
                loading="lazy"
                draggable={false}
                className="editorial-photo h-full w-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-[#1E120C]/90 border border-[#B98A4A]/50 px-3 py-1 text-[10px] tracking-[0.28em] uppercase text-[#FAF5EC]">
                {bean.code}
              </div>
              <div className="absolute bottom-4 right-4 bg-[#FAF5EC]/95 border border-[#B98A4A]/50 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#1E120C]">
                {bean.packSizes}
              </div>
            </div>

            {/* Poster Body */}
            <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between">
              <div>
                <p className="text-[11px] tracking-[0.24em] uppercase text-[#8C6530]">
                  {bean.origin}
                </p>
                <h3 className="mt-1.5 font-serif-display text-3xl font-normal text-[#1E120C] leading-tight">
                  {bean.name}
                </h3>

                {/* Roast Dial */}
                <div className="mt-5 border-y border-[#B98A4A]/25 py-3.5">
                  <RoastDial level={bean.roastLevel} score={bean.roastScore} />
                </div>

                {/* Tasting Notes */}
                <div className="mt-4">
                  <span className="block text-[10px] tracking-[0.24em] uppercase text-[#3B2417]/65">
                    Tasting Notes
                  </span>
                  <p className="mt-1 font-serif-display italic text-xl text-[#1E120C]">
                    {bean.tastingNotes.join(' · ')}
                  </p>
                </div>

                <p className="mt-3 text-xs text-[#3B2417]/75">
                  Ideal for: {bean.recommendedFor}
                </p>
              </div>

              {/* WhatsApp Enquiry CTA */}
              <div className="mt-6 pt-4 border-t border-[#B98A4A]/25">
                <button
                  type="button"
                  onClick={() => handleEnquire(bean)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 border border-[#1E120C] bg-[#1E120C] px-5 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[#FAF5EC] hover:bg-[#B98A4A] hover:border-[#B98A4A] hover:text-[#1E120C] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enquire on WhatsApp</span>
                </button>
                {noticeId === bean.id && (
                  <p className="mt-2.5 text-[11px] leading-relaxed text-[#8C6530]">
                    WhatsApp number pending client setup — visit us at Dt Mega Mall, DLF Phase 1 or use the enquiry form below.
                  </p>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Sample Catalog Note */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 mt-6">
        <p className="text-xs italic font-serif-display text-base text-[#3B2417]/75">
          Sample roast catalogue shown — full single-origin and blend lineup will be updated directly in content.js.
        </p>
      </div>
    </section>
  );
}
