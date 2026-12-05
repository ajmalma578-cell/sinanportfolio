import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../config/portfolio';

export function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/10 bg-[#000000] py-24 sm:py-32 md:py-40"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        
        {/* Section Index */}
        <div className="flex items-center gap-4 mb-16 sm:mb-24">
          <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
            05
          </span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.2em] text-[#999999] uppercase">
            About
          </span>
        </div>

        {/* Unified Editorial Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* PORTRAIT — Matching pure black background with clean bottom edge (minimal blur) */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[380px] sm:max-w-[420px] md:max-w-[450px] lg:max-w-none"
            >
              <div 
                className="relative w-full overflow-hidden"
                style={{
                  WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                  maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/aistudio/image_34c73fe3.png"
                  alt="Mohammed Sinan NA"
                  className="w-full h-auto object-cover object-bottom select-none pointer-events-none"
                />
              </div>
            </motion.div>
          </div>

          {/* CONTENT COMPOSITION */}
          <div className="lg:col-span-7 flex flex-col justify-center lg:pl-6 text-center lg:text-left">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            >
              <span className="font-mono text-xs tracking-[0.22em] text-[#FFD600] uppercase">
                PYTHON BACKEND DEVELOPER
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
              className="mt-4 font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.08] font-medium tracking-tight text-[#FFFFFF]"
            >
              HELLO, I&apos;M MOHAMMED SINAN<span className="text-[#FFD600]">.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              className="mt-6 text-base sm:text-lg leading-[1.8] text-[#999999]"
            >
              I&apos;m a Software Developer focused on building reliable backend systems, scalable web applications and intelligent automation solutions. Working primarily with Python, Django, FastAPI and PostgreSQL, I enjoy turning complex requirements into clean, practical software.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
              className="mt-8 pt-8 border-t border-white/10"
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
