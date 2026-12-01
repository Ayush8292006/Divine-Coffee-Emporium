import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { IMAGES } from '../data/content';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

export function GallerySection() {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 28, clipPath: 'inset(10% 0% 10% 0%)' },
          {
            opacity: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            delay: (idx % 3) * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Keyboard support for lightbox
  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % IMAGES.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) => (prev - 1 + IMAGES.gallery.length) % IMAGES.gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const activePhoto = lightboxIdx !== null ? IMAGES.gallery[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="paper-grain relative bg-[#FAF5EC] text-[#1E120C] py-24 sm:py-32 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#B98A4A]/35 pb-8">
          <div>
            <div className="flex items-center gap-4 text-xs tracking-[0.26em] uppercase text-[#3B2417]">
              <span className="font-serif-display text-lg text-[#B98A4A]">07</span>
              <span className="h-[1px] w-8 bg-[#B98A4A]" />
              <span>Moments</span>
            </div>
            <h2 className="mt-3 font-serif-display font-light text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.05]">
              Inside the Emporium
            </h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-[#3B2417]/80">
            Warm light, slow pours, freshly roasted lots, and quiet mornings at our DLF Phase 1 counter.
          </p>
        </div>

        {/* CSS Masonry Columns */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {IMAGES.gallery.map((photo, idx) => {
            const aspectClass =
              photo.aspect === 'tall'
                ? 'aspect-[3/4]'
                : photo.aspect === 'wide'
                ? 'aspect-[4/3]'
                : 'aspect-square';

            return (
              <figure
                key={photo.id}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="break-inside-avoid mb-6"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View photograph: ${photo.caption}`}
                  className="group relative block w-full overflow-hidden border border-[#B98A4A]/35 bg-[#1E120C] text-left focus-visible:outline-[#B98A4A]"
                >
                  <div className={`w-full overflow-hidden ${aspectClass}`}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="editorial-photo h-full w-full object-cover group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between bg-[#FAF5EC] border-t border-[#B98A4A]/25 px-4 py-3 text-xs">
                    <span className="font-serif-display text-lg text-[#1E120C]">
                      {photo.caption}
                    </span>
                    <span className="text-[10px] tracking-[0.24em] uppercase text-[#8C6530]">
                      0{idx + 1}
                    </span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#1E120C]/94 p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full border border-[#B98A4A]/50 bg-[#1E120C]"
            >
              {/* Top Controls */}
              <div className="flex items-center justify-between border-b border-[#B98A4A]/25 px-5 py-3.5 text-[#FAF5EC]">
                <div>
                  <span className="text-[10px] tracking-[0.26em] uppercase text-[#B98A4A]">
                    0{lightboxIdx + 1} / 0{IMAGES.gallery.length}
                  </span>
                  <p className="font-serif-display text-xl">{activePhoto.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/40 text-[#FAF5EC] hover:border-[#B98A4A] hover:text-[#B98A4A]"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Image */}
              <div className="relative flex items-center justify-center bg-[#140C08] max-h-[70vh] overflow-hidden">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="editorial-photo max-h-[70vh] w-auto object-contain"
                />
              </div>

              {/* Bottom Navigation */}
              <div className="flex items-center justify-between border-t border-[#B98A4A]/25 px-5 py-3 text-xs text-[#F3E9DA]/75">
                <span className="hidden sm:inline">{activePhoto.alt}</span>
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + IMAGES.gallery.length) % IMAGES.gallery.length
                      )
                    }
                    aria-label="Previous image"
                    className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/40 text-[#FAF5EC] hover:bg-[#B98A4A] hover:text-[#1E120C] transition-colors"
                  >
                    <ArrowLeftIcon className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % IMAGES.gallery.length)
                    }
                    aria-label="Next image"
                    className="flex h-11 w-11 items-center justify-center border border-[#B98A4A]/40 text-[#FAF5EC] hover:bg-[#B98A4A] hover:text-[#1E120C] transition-colors"
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
