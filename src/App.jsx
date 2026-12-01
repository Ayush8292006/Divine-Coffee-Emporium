import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EmporiumStory } from './components/EmporiumStory';
import { MarqueeBand } from './components/MarqueeBand';
import { FourWays } from './components/FourWays';
import { MenuSection } from './components/MenuSection';
import { BeanToCup } from './components/BeanToCup';
import { ShopBeans } from './components/ShopBeans';
import { WholesaleSection } from './components/WholesaleSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    // Refresh ScrollTrigger measurements once curtains clear
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  // Initialize Lenis smooth scroll synced with GSAP ticker
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF5EC] text-[#1E120C]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1200] focus:bg-[#1E120C] focus:text-[#FAF5EC] focus:px-4 focus:py-2 focus:border focus:border-[#B98A4A]"
      >
        Skip to content
      </a>

      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar lenisRef={lenisRef} />

      <main id="main-content">
        <Hero ready={preloaderDone} lenisRef={lenisRef} />
        <EmporiumStory />
        <MarqueeBand />
        <FourWays lenisRef={lenisRef} />
        <MenuSection />
        <BeanToCup />
        <MarqueeBand dark />
        <ShopBeans />
        <WholesaleSection />
        <GallerySection />
        <TestimonialsSection />
        <VisitSection />
      </main>

      <Footer lenisRef={lenisRef} />
      <MobileBottomBar />
    </div>
  );
}
