import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BEAN_TO_CUP_STEPS } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function BeanToCup() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const stepRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fill vertical brass progress line as user scrolls through section
      if (progressLineRef.current) {
        gsap.to(progressLineRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 35%',
            end: 'bottom 70%',
            scrub: true,
          },
        });
      }

      // Activate each step as it passes viewport center
      stepRefs.current.forEach((stepEl, idx) => {
        if (!stepEl) return;
        ScrollTrigger.create({
          trigger: stepEl,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="roastery"
      ref={sectionRef}
      className="paper-grain relative bg-[#FAF5EC] text-[#1E120C] py-24 sm:py-32 lg:py-40"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header */}
        <div className="border-b border-[#B98A4A]/35 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#3B2417]">
              <span className="font-serif-display text-lg text-[#B98A4A]">04</span>
              <span className="h-[1px] w-8 bg-[#B98A4A]" />
              <span>The Roastery Craft</span>
            </div>
            <h2 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.04]">
              From Bean to Cup
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-[#3B2417]/80">
            Four disciplined stages from raw harvest to the warmth in your hand—each guided by patience and roast precision.
          </p>
        </div>

        {/* Sticky Storytelling Grid */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Vertical Progress Line + 4 Chapters */}
          <div className="lg:col-span-6 relative pl-7 sm:pl-10">
            {/* Vertical Background Track + Brass Fill */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[1px] bg-[#B98A4A]/25"
            >
              <div
                ref={progressLineRef}
                className="h-full w-full origin-top bg-[#B98A4A] will-change-transform"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>

            <div className="space-y-16 lg:space-y-36 lg:py-10">
              {BEAN_TO_CUP_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={step.number}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    className={`relative transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'lg:opacity-45'
                    }`}
                  >
                    {/* Brass Dot on Progress Rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] sm:-left-[45px] top-3 h-2.5 w-2.5 rotate-45 border transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#B98A4A] border-[#B98A4A]'
                          : 'bg-[#FAF5EC] border-[#B98A4A]/60'
                      }`}
                    />

                    <div className="flex items-baseline gap-4">
                      <span className="font-serif-display text-3xl text-[#B98A4A]">
                        {step.number}
                      </span>
                      <span className="text-[11px] tracking-[0.24em] uppercase text-[#3B2417]/70">
                        {step.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif-display text-4xl sm:text-5xl font-light text-[#1E120C]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-base leading-[1.85] font-light text-[#3B2417]/90 max-w-lg">
                      {step.description}
                    </p>

                    <p className="mt-5 inline-flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#8C6530]">
                      <span className="h-[1px] w-5 bg-[#B98A4A]" />
                      {step.detail}
                    </p>

                    {/* Mobile / Tablet Inline Photo (visible below lg) */}
                    <div className="mt-7 lg:hidden aspect-[4/3] overflow-hidden border border-[#B98A4A]/40">
                      <img
                        src={step.image.src}
                        alt={step.image.alt}
                        loading="lazy"
                        className="editorial-photo h-full w-full object-cover"
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Frame with Clip-Path Wipe Transitions (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#B98A4A]/45 bg-[#1E120C]">
              {BEAN_TO_CUP_STEPS.map((step, idx) => {
                const isShown = idx <= activeIndex;
                return (
                  <div
                    key={step.number}
                    style={{
                      clipPath: isShown
                        ? 'inset(0% 0% 0% 0%)'
                        : 'inset(100% 0% 0% 0%)',
                      opacity: idx < activeIndex ? 0 : 1,
                      transition:
                        'clip-path 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease 0.35s',
                      zIndex: idx + 1,
                    }}
                    className="absolute -inset-[1px] will-change-[clip-path,opacity]"
                  >
                    <img
                      src={step.image.src}
                      alt={step.image.alt}
                      loading="lazy"
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1E120C]/65 via-transparent to-transparent"
                    />
                  </div>
                );
              })}

              {/* Inner Brass Hairline & Active Caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 z-20 border border-[#FAF5EC]/20"
              />
              <div className="absolute bottom-7 left-7 right-7 z-20 flex items-end justify-between text-[#FAF5EC]">
                <div>
                  <span className="text-[11px] tracking-[0.26em] uppercase text-[#B98A4A]">
                    Stage {BEAN_TO_CUP_STEPS[activeIndex].number} of 04
                  </span>
                  <p className="font-serif-display text-3xl font-light mt-1">
                    {BEAN_TO_CUP_STEPS[activeIndex].title} —{' '}
                    <span className="italic">
                      {BEAN_TO_CUP_STEPS[activeIndex].subtitle}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
