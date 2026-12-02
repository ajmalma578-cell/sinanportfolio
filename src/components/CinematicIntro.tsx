import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './Reveal';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'monogram' | 'sweep' | 'name' | 'exit'>('monogram');

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('sweep'), 280);
    const t2 = window.setTimeout(() => setPhase('name'), 780);
    const t3 = window.setTimeout(() => setPhase('exit'), 1580);
    const t4 = window.setTimeout(() => onComplete(), 2150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {phase !== 'exit' && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.58, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6 select-none"
          role="dialog"
          aria-label="Portfolio entrance animation"
        >
          {/* Restrained ambient yellow illumination */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{
              opacity: phase === 'sweep' || phase === 'name' ? 0.42 : 0.08,
              scale: phase === 'name' ? 1.08 : 0.92,
            }}
            transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
            className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.2)_0%,rgba(143,120,0,0.06)_45%,transparent_72%)] blur-2xl"
          />

          {/* Center MS Monogram Stage */}
          <div className="relative flex flex-col items-center">
            <div className="relative overflow-hidden px-6 py-4">
              {/* Minimal Architectural MS Monogram */}
              <motion.svg
                width="96"
                height="64"
                viewBox="0 0 96 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                aria-hidden="true"
              >
                {/* Minimal frame hairline */}
                <rect
                  x="1"
                  y="1"
                  width="94"
                  height="62"
                  rx="2"
                  stroke="rgba(143,120,0,0.45)"
                  strokeWidth="1"
                />
                {/* Geometric M */}
                <motion.path
                  d="M17 47V17L31.5 35.5L46 17V47"
                  stroke="#FFFFFF"
                  strokeWidth="2.1"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                />
                {/* Geometric S */}
                <motion.path
                  d="M78 21.5C75.5 18.2 71.2 17 66.8 17C60.2 17 56.5 20.3 56.5 24.4C56.5 29.1 61 30.8 67.8 32.1C74.5 33.4 79 35.4 79 40.2C79 44.8 74.4 47.6 67.4 47.6C62.1 47.6 57.9 45.8 55.5 42.6"
                  stroke="#FFD600"
                  strokeWidth="2.1"
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
                />
              </motion.svg>

              {/* Subtle Neon Yellow Light Sweep */}
              {(phase === 'sweep' || phase === 'name') && (
                <div
                  aria-hidden="true"
                  className="animate-blue-sweep pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-[#FFD600]/70 to-transparent blur-[6px]"
                />
              )}
            </div>

            {/* Horizontal Hairline Rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: phase === 'name' ? 1 : 0,
                opacity: phase === 'name' ? 1 : 0,
              }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="mt-5 h-px w-48 origin-center bg-gradient-to-r from-transparent via-[#FFD600]/65 to-transparent"
            />

            {/* Full Name Reveal */}
            <div className="mt-4 h-7 overflow-hidden">
              <motion.p
                initial={{ y: '115%', opacity: 0 }}
                animate={
                  phase === 'name'
                    ? { y: '0%', opacity: 1 }
                    : { y: '115%', opacity: 0 }
                }
                transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
                className="font-display text-sm font-medium tracking-[0.34em] text-[#FFFFFF] uppercase"
              >
                Mohammed Sinan NA
              </motion.p>
            </div>
          </div>

          {/* Unobtrusive Skip Button */}
          <button
            type="button"
            onClick={() => {
              setPhase('exit');
              window.setTimeout(onComplete, 180);
            }}
            className="absolute right-6 bottom-6 cursor-pointer px-3 py-2 font-mono text-xs tracking-[0.16em] text-[#A0A0A0]/60 uppercase transition-colors duration-150 hover:text-[#FFD600] focus-visible:outline-1 focus-visible:outline-[#FFD600] sm:right-10 sm:bottom-8"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
