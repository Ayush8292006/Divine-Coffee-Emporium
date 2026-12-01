import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_CONTENT, IMAGES, SITE_CONFIG } from '../data/content';
import { MagneticButton } from './MagneticButton';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ ready, lenisRef }) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const bgImgRef = useRef(null);
  const linesRef = useRef([]);
  const metaRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Slow cinematic Ken Burns zoom on hero image
      gsap.fromTo(
        bgImgRef.current,
        { scale: 1.02 },
        {
          scale: 1.12,
          duration: 18,
          ease: 'none',
          repeat: -1,
          yoyo: true,
        }
      );

      // Scroll-scrubbed shrink into a framed emporium window as next section overlaps
      gsap.to(frameRef.current, {
        scale: 0.91,
        yPercent: 4,
        borderRadius: '2px',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Line-by-line mask reveal when preloader finishes
  useEffect(() => {
    if (!ready) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        linesRef.current,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
        }
      );
      gsap.fromTo(
        metaRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.32, ease: 'power3.out' }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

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

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[640px] w-full bg-[#1E120C] overflow-hidden"
    >
      {/* Sticky framed viewport that shrinks slightly on scroll */}
      <div
        ref={frameRef}
        className="relative h-full w-full overflow-hidden border border-[#B98A4A]/25 will-change-transform origin-center"
      >
        {/* Background photography with warm editorial grading */}
        <img
          ref={bgImgRef}
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          fetchPriority="high"
          className="editorial-photo-dark absolute inset-0 h-full w-full object-cover will-change-transform"
        />

        {/* Editorial warm espresso vignette (no generic gradients) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1E120C]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(30,18,12,0.72) 0%, rgba(30,18,12,0.34) 45%, rgba(30,18,12,0.86) 100%)',
          }}
        />

        {/* Inner Brass Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#B98A4A]/25"
        />

        {/* Main Content Grid */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 sm:px-10 lg:px-14 pt-28 pb-10 sm:pb-12">
          {/* Top Eyebrow */}
          <div className="flex items-center justify-between text-[11px] tracking-[0.28em] uppercase text-[#F3E9DA]/80">
            <span className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B98A4A]" />
              {HERO_CONTENT.eyebrow}
            </span>
            <span className="hidden sm:inline font-script-accent text-2xl tracking-normal normal-case text-[#B98A4A]">
              Roastery &amp; Coffee House
            </span>
          </div>

          {/* Center Giant Editorial Serif Headline */}
          <div className="my-auto max-w-5xl py-6">
            <h1 className="font-serif-display font-light text-[#FAF5EC] leading-[0.96] tracking-[-0.015em] text-[clamp(2.85rem,7.8vw,6.8rem)]">
              {HERO_CONTENT.headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <span
                    ref={(el) => {
                      linesRef.current[i] = el;
                    }}
                    className={`block will-change-transform ${
                      i === 1 ? 'italic text-[#F3E9DA]' : ''
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* Subtext & CTAs */}
            <div ref={metaRef} className="mt-8 sm:mt-10 max-w-2xl">
              <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-[#F3E9DA]/85">
                {HERO_CONTENT.subtext}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  as="a"
                  href={HERO_CONTENT.primaryCta.href}
                  onClick={(e) => handleAnchor(e, HERO_CONTENT.primaryCta.href)}
                  className="inline-flex min-h-[48px] items-center gap-3 border border-[#B98A4A] bg-[#B98A4A] px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase text-[#1E120C] hover:bg-[#FAF5EC] hover:border-[#FAF5EC] transition-colors"
                >
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href={HERO_CONTENT.secondaryCta.href}
                  onClick={(e) => handleAnchor(e, HERO_CONTENT.secondaryCta.href)}
                  className="inline-flex min-h-[48px] items-center gap-3 border border-[#FAF5EC]/45 px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#FAF5EC] hover:border-[#B98A4A] hover:text-[#B98A4A] transition-colors"
                >
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Verified Business Type Badges & Scroll Cue */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#FAF5EC]/20 pt-5">
            <ul
              aria-label="What we do"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] tracking-[0.22em] uppercase text-[#F3E9DA]/80"
            >
              {SITE_CONFIG.businessTypes.map((type, index) => (
                <li key={type} className="inline-flex items-center gap-5">
                  <span>{type}</span>
                  {index < SITE_CONFIG.businessTypes.length - 1 && (
                    <span className="text-[#B98A4A]" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <a
              href="#story"
              onClick={(e) => handleAnchor(e, '#story')}
              className="hidden md:inline-flex items-center gap-3 text-[11px] tracking-[0.24em] uppercase text-[#B98A4A] hover:text-[#FAF5EC] transition-colors"
            >
              <span>Scroll to enter</span>
              <span className="h-6 w-[1px] bg-[#B98A4A]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
