import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_LINKS, SITE_CONFIG } from '../data/content';
import { BrassOrnament, FacebookIcon, InstagramIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function Footer({ lenisRef }) {
  const footerRef = useRef(null);
  const giantTextRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantTextRef.current,
        { yPercent: 85, opacity: 0.15 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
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

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#1E120C] text-[#FAF5EC] pt-20 sm:pt-28 pb-28 md:pb-12 border-t border-[#B98A4A]/35 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#B98A4A]/25">
          {/* Col 1: Emporium Info */}
          <div className="md:col-span-5 space-y-5">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#B98A4A]">
              Coffee Store · Roastery · Café · Wholesale
            </p>
            <p className="font-serif-display text-2xl sm:text-3xl font-light text-[#FAF5EC] leading-snug max-w-md">
              {SITE_CONFIG.address}
            </p>
            <div className="pt-2 text-[#B98A4A]">
              <BrassOrnament className="w-28 h-4" />
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B98A4A] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleAnchor(e, link.href)}
                    className="editorial-link text-sm font-light text-[#F3E9DA]/80 hover:text-[#B98A4A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Socials */}
          <div className="md:col-span-4 space-y-5">
            <h3 className="text-[11px] tracking-[0.26em] uppercase text-[#B98A4A]">
              Contact &amp; Follow
            </h3>

            <div className="space-y-2 text-sm font-light text-[#F3E9DA]/80">
              <p>
                <span className="text-[#B98A4A]/90 mr-2">Phone:</span>
                {SITE_CONFIG.contact.phone ? (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                    className="editorial-link text-[#FAF5EC]"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                ) : (
                  SITE_CONFIG.contact.phoneDisplay
                )}
              </p>
              <p>
                <span className="text-[#B98A4A]/90 mr-2">Email:</span>
                {SITE_CONFIG.contact.email ? (
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="editorial-link text-[#FAF5EC]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                ) : (
                  SITE_CONFIG.contact.emailDisplay
                )}
              </p>
              <p>
                <span className="text-[#B98A4A]/90 mr-2">Hours:</span>
                {SITE_CONFIG.hours.displayLabel}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.socials.instagram || '#visit'}
                target={SITE_CONFIG.socials.instagram ? '_blank' : undefined}
                rel={SITE_CONFIG.socials.instagram ? 'noopener noreferrer' : undefined}
                aria-label="Divine Coffee Emporium on Instagram"
                className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/40 text-[#FAF5EC] hover:border-[#B98A4A] hover:bg-[#B98A4A] hover:text-[#1E120C] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook || '#visit'}
                target={SITE_CONFIG.socials.facebook ? '_blank' : undefined}
                rel={SITE_CONFIG.socials.facebook ? 'noopener noreferrer' : undefined}
                aria-label="Divine Coffee Emporium on Facebook"
                className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/40 text-[#FAF5EC] hover:border-[#B98A4A] hover:bg-[#B98A4A] hover:text-[#1E120C] transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Scroll-Revealed Wordmark */}
        <div className="py-10 sm:py-14 overflow-hidden border-b border-[#B98A4A]/20">
          <div
            ref={giantTextRef}
            className="font-serif-display font-light uppercase text-center tracking-[0.06em] leading-[0.9] text-[#FAF5EC]/95 text-[clamp(2.3rem,8.4vw,8.6rem)] select-none will-change-transform"
          >
            DIVINE COFFEE EMPORIUM
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F3E9DA]/60">
          <p>&copy; 2026 Divine Coffee Emporium. All rights reserved.</p>
          <p className="tracking-[0.2em] uppercase text-[10px] text-[#B98A4A]/80">
            DLF Phase 1 · Gurugram, Haryana
          </p>
        </div>
      </div>
    </footer>
  );
}
