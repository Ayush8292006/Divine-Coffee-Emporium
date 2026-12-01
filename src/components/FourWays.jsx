import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOUR_WAYS } from '../data/content';
import {
  ArrowRightIcon,
  CoffeeBagIcon,
  CoffeeCupIcon,
  RoasterDrumIcon,
  WholesaleSackIcon,
} from './Icons';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  cafe: CoffeeCupIcon,
  store: CoffeeBagIcon,
  roastery: RoasterDrumIcon,
  wholesale: WholesaleSackIcon,
};

export function FourWays({ lenisRef }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const mobileCarouselRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  // Desktop pinned horizontal scroll via GSAP ScrollTrigger matchMedia
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const totalScroll = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -totalScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScroll()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const handleAnchor = (e, href) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(target, { offset: -10 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMobileScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveSlide(Math.min(Math.max(idx, 0), FOUR_WAYS.length - 1));
  };

  const scrollToSlide = (idx) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' });
    setActiveSlide(idx);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-[#1E120C] text-[#FAF5EC] overflow-hidden"
    >
      {/* Top Section Header (visible on both desktop pinned & mobile) */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-16 sm:pt-20 lg:pt-12 pb-6 lg:pb-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#B98A4A]/25">
        <div>
          <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#B98A4A]">
            <span className="font-serif-display text-lg">02</span>
            <span className="h-[1px] w-8 bg-[#B98A4A]" />
            <span>Four Ways to Experience Us</span>
          </div>
          <h2 className="mt-2 font-serif-display font-light text-3xl sm:text-4xl lg:text-5xl text-[#FAF5EC]">
            One Emporium. Four Crafts.
          </h2>
        </div>

        <p className="hidden lg:block text-xs tracking-[0.22em] uppercase text-[#F3E9DA]/60">
          Scroll to move through the four pillars &rarr;
        </p>
      </div>

      {/* DESKTOP: Pinned Horizontal Scroll Track */}
      <div className="hidden lg:block relative">
        <div
          ref={trackRef}
          className="flex w-max will-change-transform"
        >
          {FOUR_WAYS.map((panel) => {
            const Icon = ICON_MAP[panel.key] || CoffeeCupIcon;
            return (
              <article
                key={panel.key}
                className="w-screen h-[calc(100vh-140px)] min-h-[540px] max-h-[820px] flex-shrink-0 px-14 py-10 grid grid-cols-12 gap-10 items-center border-r border-[#B98A4A]/15"
              >
                {/* Left Editorial Text Column */}
                <div className="col-span-5 flex flex-col justify-between h-full py-4">
                  <div className="flex items-center justify-between border-b border-[#B98A4A]/25 pb-5">
                    <span className="font-serif-display text-7xl font-light leading-none text-[#B98A4A]/90">
                      {panel.number}
                    </span>
                    <div className="flex h-14 w-14 items-center justify-center border border-[#B98A4A]/40 text-[#B98A4A]">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="my-auto py-8">
                    <p className="text-xs tracking-[0.26em] uppercase text-[#B98A4A]">
                      {panel.subtitle}
                    </p>
                    <h3 className="mt-3 font-serif-display font-light text-6xl text-[#FAF5EC] leading-[1.02]">
                      {panel.title}
                    </h3>
                    <p className="mt-6 max-w-md text-base leading-[1.85] font-light text-[#F3E9DA]/80">
                      {panel.description}
                    </p>
                  </div>

                  <div>
                    <a
                      href={panel.ctaHref}
                      onClick={(e) => handleAnchor(e, panel.ctaHref)}
                      className="editorial-link inline-flex items-center gap-3 text-xs tracking-[0.24em] uppercase text-[#B98A4A] hover:text-[#FAF5EC] transition-colors pb-1"
                    >
                      <span>{panel.ctaLabel}</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Right Full-Height Editorial Photograph */}
                <div className="col-span-7 h-full relative overflow-hidden border border-[#B98A4A]/30">
                  <img
                    src={panel.image.src}
                    alt={panel.image.alt}
                    loading="lazy"
                    className="editorial-photo h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 border border-[#FAF5EC]/15"
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Horizontal Progress Bar */}
        <div className="mx-auto max-w-[1440px] px-14 pb-6">
          <div className="h-[1px] w-full bg-[#FAF5EC]/15 overflow-hidden">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-[#B98A4A] will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET: Swipeable Snap Carousel (zero horizontal overflow) */}
      <div className="lg:hidden py-10">
        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {FOUR_WAYS.map((panel) => {
            const Icon = ICON_MAP[panel.key] || CoffeeCupIcon;
            return (
              <article
                key={panel.key}
                className="w-full flex-shrink-0 snap-center px-5 sm:px-8"
              >
                <div className="border border-[#B98A4A]/30 bg-[#261710]">
                  <div className="relative aspect-[16/11] overflow-hidden border-b border-[#B98A4A]/25">
                    <img
                      src={panel.image.src}
                      alt={panel.image.alt}
                      loading="lazy"
                      className="editorial-photo h-full w-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-[#1E120C]/85 border border-[#B98A4A]/45 px-3 py-1 font-serif-display text-2xl text-[#B98A4A]">
                      {panel.number}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] tracking-[0.24em] uppercase text-[#B98A4A]">
                        {panel.subtitle}
                      </span>
                      <Icon className="w-5 h-5 text-[#B98A4A]" />
                    </div>
                    <h3 className="mt-2 font-serif-display text-4xl font-light text-[#FAF5EC]">
                      {panel.title}
                    </h3>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F3E9DA]/80 font-light">
                      {panel.description}
                    </p>
                    <a
                      href={panel.ctaHref}
                      onClick={(e) => handleAnchor(e, panel.ctaHref)}
                      className="mt-6 inline-flex min-h-[44px] items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#B98A4A]"
                    >
                      <span>{panel.ctaLabel}</span>
                      <ArrowRightIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Slide Indicators */}
        <div className="mt-6 flex items-center justify-center gap-3 px-5">
          {FOUR_WAYS.map((panel, idx) => (
            <button
              key={panel.key}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View ${panel.title}`}
              className={`h-11 px-2 flex items-center justify-center`}
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  activeSlide === idx ? 'w-10 bg-[#B98A4A]' : 'w-4 bg-[#FAF5EC]/30'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
