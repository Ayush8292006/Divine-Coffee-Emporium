import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '../data/content';
import { Wordmark } from './Wordmark';
import { MagneticButton } from './MagneticButton';
import { CloseIcon, PhoneIcon } from './Icons';

export function Navbar({ lenisRef }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 48);

      if (mobileOpen) {
        setHidden(false);
      } else if (currentY > 140 && currentY > lastY + 4) {
        setHidden(true);
      } else if (currentY < lastY - 4 || currentY <= 80) {
        setHidden(false);
      }

      lastY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  // Lock Lenis scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      lenisRef?.current?.stop?.();
      document.body.style.overflow = 'hidden';
    } else {
      lenisRef?.current?.start?.();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, lenisRef]);

  const handleNavClick = (e, href) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        if (lenisRef?.current) {
          lenisRef.current.scrollTo(target, { offset: -20 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const callHref = SITE_CONFIG.contact.phone
    ? `tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, '')}`
    : '#visit';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out will-change-transform ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#FAF5EC]/95 backdrop-blur-sm border-b border-[#B98A4A]/30 text-[#1E120C] py-3.5'
            : 'bg-transparent border-b border-transparent text-[#FAF5EC] py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            aria-label="Divine Coffee Emporium — Home"
            className="focus-visible:outline-[#B98A4A]"
          >
            <Wordmark light={!scrolled} size="sm" />
          </a>

          {/* Center Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`editorial-link text-xs font-medium tracking-[0.2em] uppercase transition-colors ${
                  scrolled
                    ? 'text-[#1E120C]/85 hover:text-[#B98A4A]'
                    : 'text-[#FAF5EC]/90 hover:text-[#B98A4A]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Brass CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton
              as="a"
              href={callHref}
              onClick={(e) => callHref.startsWith('#') && handleNavClick(e, callHref)}
              className="hidden sm:inline-flex items-center gap-2.5 border border-[#B98A4A] bg-[#B98A4A] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1E120C] hover:bg-[#1E120C] hover:text-[#FAF5EC] transition-colors min-h-[44px]"
            >
              <PhoneIcon className="w-3.5 h-3.5" />
              <span>Order / Call</span>
            </MagneticButton>

            {/* Mobile Hamburger Button (44px+ touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 border transition-colors ${
                scrolled
                  ? 'border-[#1E120C]/25 text-[#1E120C]'
                  : 'border-[#FAF5EC]/35 text-[#FAF5EC]'
              }`}
            >
              <span className="h-[1px] w-5 bg-current" />
              <span className="h-[1px] w-3.5 self-end mr-3 bg-current" />
              <span className="h-[1px] w-5 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Espresso Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#1E120C] px-6 py-6 text-[#FAF5EC] lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-[#B98A4A]/25 pb-5">
              <Wordmark light size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/40 text-[#FAF5EC] hover:border-[#B98A4A]"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Big Serif Staggered Links */}
            <nav aria-label="Mobile" className="my-auto py-8 flex flex-col gap-3">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    delay: 0.1 + idx * 0.06,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between border-b border-[#FAF5EC]/10 py-3"
                >
                  <span className="font-serif-display text-4xl sm:text-5xl font-light tracking-wide text-[#FAF5EC] group-hover:text-[#B98A4A] transition-colors">
                    {link.label}
                  </span>
                  <span className="text-xs tracking-[0.25em] text-[#B98A4A]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Footer Info */}
            <div className="border-t border-[#B98A4A]/25 pt-5 text-xs text-[#F3E9DA]/70 space-y-2">
              <p className="tracking-[0.18em] uppercase text-[#B98A4A]">
                {SITE_CONFIG.locality}
              </p>
              <p className="leading-relaxed">{SITE_CONFIG.addressShort}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
