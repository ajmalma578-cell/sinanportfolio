import { motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { CinematicPortrait } from './CinematicPortrait';

const MASK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function About() {
  const { about } = PORTFOLIO_DATA;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-24 sm:py-32 md:py-40"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Index */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: SMOOTH_EASE }}
          className="mb-16 flex items-center gap-4 sm:mb-24"
        >
          <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
            05
          </span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.2em] text-[#999999] uppercase">
            About
          </span>
        </motion.div>

        {/* Unified Editorial Canvas */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* PORTRAIT — Reveals from the right while preserving clean, natural portrait styling */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.78, ease: MASK_EASE }}
            className="relative flex justify-center lg:col-span-5 lg:justify-start"
          >
            <CinematicPortrait
              src="/assets/aistudio/image_34c73fe3.png"
              alt="Mohammed Sinan NA"
            />
          </motion.div>

          {/* CONTENT COMPOSITION — Reveals from the left with line-by-line heading & staggered info */}
          <div className="flex flex-col justify-center text-center lg:col-span-7 lg:pl-6 lg:text-left">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.08, ease: SMOOTH_EASE }}
            >
              <span className="font-mono text-xs tracking-[0.22em] text-[#FFD600] uppercase">
                PYTHON BACKEND DEVELOPER
              </span>
            </motion.div>

            {/* Line-by-line masked heading reveal */}
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.08] font-medium tracking-tight text-[#FFFFFF]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? { y: '0%', opacity: 1, x: 0 }
                      : { y: '108%', opacity: 0, x: -16 }
                  }
                  whileInView={{ y: '0%', opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.68, delay: 0.16, ease: MASK_EASE }}
                  className="block will-change-transform"
                >
                  HELLO, I&apos;M
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? { y: '0%', opacity: 1, x: 0 }
                      : { y: '108%', opacity: 0, x: -16 }
                  }
                  whileInView={{ y: '0%', opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.72, delay: 0.26, ease: MASK_EASE }}
                  className="block will-change-transform"
                >
                  MOHAMMED SINAN<span className="text-[#FFD600]">.</span>
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.68, delay: 0.36, ease: SMOOTH_EASE }}
              className="mt-6 text-base leading-[1.8] text-[#999999] sm:text-lg"
            >
              I&apos;m a Software Developer focused on building reliable backend systems, scalable
              web applications and intelligent automation solutions. Working primarily with Python,
              Django, FastAPI and PostgreSQL, I enjoy turning complex requirements into clean,
              practical software.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.68, delay: 0.46, ease: SMOOTH_EASE }}
              className="mt-8 border-t border-white/10 pt-8"
            >
              <p className="font-mono text-xs tracking-[0.16em] text-[#FFD600] uppercase">
                SOFTWARE DEVELOPER INTERN
              </p>
              <p className="mt-1 font-display text-lg font-medium text-[#FFFFFF]">
                {about.currentPosition.company}
              </p>
              <p className="mt-1 font-mono text-xs tracking-wider text-[#999999]">
                {about.currentPosition.period}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
