import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EMPORIUM_STORY, IMAGES, SITE_CONFIG } from '../data/content';
import { BrassOrnament } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function EmporiumStory() {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const primaryImgWrapRef = useRef(null);
  const secondaryImgWrapRef = useRef(null);
  const counterRefs = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Statement gentle fade-up reveal
      gsap.from(statementRef.current, {
        y: 36,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statementRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      // Clip-path reveal + scrubbed parallax for primary image
      gsap.fromTo(
        primaryImgWrapRef.current,
        { clipPath: 'inset(14% 0% 14% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: primaryImgWrapRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.to(primaryImgWrapRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Stronger opposing parallax for overlapping secondary image
      gsap.to(secondaryImgWrapRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Animate counters only if client has provided real numbers
      if (SITE_CONFIG.stats.length > 0) {
        SITE_CONFIG.stats.forEach((stat, idx) => {
          const el = counterRefs.current[idx];
          if (!el) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.value,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${stat.suffix || ''}`;
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="paper-grain relative z-20 -mt-4 bg-[#FAF5EC] text-[#1E120C] pt-24 pb-24 sm:pt-32 sm:pb-32 lg:pt-40 lg:pb-40 border-t border-[#B98A4A]/35"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Header Row */}
        <div className="flex items-center justify-between border-b border-[#B98A4A]/35 pb-5">
          <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#3B2417]">
            <span className="font-serif-display text-lg text-[#B98A4A]">
              {EMPORIUM_STORY.sectionNumber}
            </span>
            <span className="h-[1px] w-8 bg-[#B98A4A]" />
            <span>{EMPORIUM_STORY.kicker}</span>
          </div>
          <span className="hidden sm:inline text-[11px] tracking-[0.22em] uppercase text-[#3B2417]/70">
            Dt Mega Mall · DLF Phase 1
          </span>
        </div>

        {/* Asymmetric Editorial Statement */}
        <div ref={statementRef} className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-10">
            <h2 className="font-serif-display font-light text-[clamp(2rem,4.5vw,3.9rem)] leading-[1.12] tracking-[-0.01em] text-[#1E120C]">
              {EMPORIUM_STORY.statement}
            </h2>
          </div>
        </div>

        {/* Overlapping Dual-Parallax Photography + Story Column */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Overlapping Images */}
          <div className="lg:col-span-7 relative pb-14 sm:pb-20">
            {/* Large Primary Image */}
            <div
              ref={primaryImgWrapRef}
              className="relative w-[88%] sm:w-[82%] aspect-[4/5] sm:aspect-[5/4] overflow-hidden border border-[#B98A4A]/40 bg-[#3B2417]/10 will-change-transform"
            >
              <img
                src={IMAGES.emporiumPrimary.src}
                alt={IMAGES.emporiumPrimary.alt}
                loading="lazy"
                className="editorial-photo h-full w-full object-cover"
              />
            </div>

            {/* Secondary Overlapping Image */}
            <div
              ref={secondaryImgWrapRef}
              className="absolute right-0 bottom-0 w-[52%] sm:w-[46%] aspect-[4/5] overflow-hidden border-4 border-[#FAF5EC] outline outline-1 outline-[#B98A4A]/50 bg-[#1E120C] shadow-xl will-change-transform"
            >
              <img
                src={IMAGES.emporiumSecondary.src}
                alt={IMAGES.emporiumSecondary.alt}
                loading="lazy"
                className="editorial-photo h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Editorial Copy & Brass Ornament */}
          <div className="lg:col-span-5 lg:pl-8 lg:pt-12 flex flex-col justify-between">
            <div>
              <p className="font-script-accent text-3xl sm:text-4xl text-[#B98A4A] leading-none">
                {EMPORIUM_STORY.scriptNote}
              </p>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.85] text-[#3B2417]/90 font-light">
                {EMPORIUM_STORY.paragraph}
              </p>

              <div className="mt-10 flex items-center gap-4 text-[#B98A4A]">
                <BrassOrnament className="w-28 h-4" />
              </div>

              {/* Verified Location Tag */}
              <div className="mt-8 border-l border-[#B98A4A] pl-5 text-xs leading-relaxed text-[#3B2417]/80">
                <p className="uppercase tracking-[0.22em] font-semibold text-[#1E120C]">
                  {SITE_CONFIG.name}
                </p>
                <p className="mt-1">{SITE_CONFIG.addressShort}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Conditional Counters — strictly hidden unless real client stats exist */}
        {SITE_CONFIG.stats.length > 0 && (
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#B98A4A]/35 divide-y sm:divide-y-0 sm:divide-x divide-[#B98A4A]/25">
            {SITE_CONFIG.stats.map((stat, idx) => (
              <div key={stat.label} className="px-6 py-8 text-center">
                <span
                  ref={(el) => {
                    counterRefs.current[idx] = el;
                  }}
                  className="block font-serif-display text-4xl sm:text-5xl text-[#1E120C]"
                >
                  {stat.value}
                  {stat.suffix || ''}
                </span>
                <span className="mt-2 block text-xs tracking-[0.2em] uppercase text-[#3B2417]/75">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
