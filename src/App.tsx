import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Lenis from 'lenis';
import { About } from './components/About';
import { CinematicIntro } from './components/CinematicIntro';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { TechEcosystem } from './components/TechEcosystem';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback((selector: string) => {
    const element = document.querySelector<HTMLElement>(selector);
    if (!element) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -64, duration: 1.1 });
    } else {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#FFFFFF]">
        {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}

        <CustomCursor />
        <Navbar onNavigate={scrollToTarget} />

        <main>
          <Hero
            onExploreWork={() => scrollToTarget('#works')}
            onNavigate={scrollToTarget}
          />
          <About />
          <Experience />
          <TechEcosystem />
          <Projects onInquire={() => scrollToTarget('#contact')} />
          <Education />
        </main>

        <Contact onBackToTop={handleBackToTop} />
      </div>
    </MotionConfig>
  );
}
