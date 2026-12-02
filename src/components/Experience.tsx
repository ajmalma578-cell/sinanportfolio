import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { EDITORIAL_EASE, Reveal, StaggerContainer, StaggerItem } from './Reveal';

export function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] py-20 sm:py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        
        {/* Two-Column Editorial Career Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Section Header & Trajectory Heading (Sticky & Centered) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 pr-2 lg:pr-6">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
                  02
                </span>
                <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#999999] uppercase">
                  EXPERIENCE
                </span>
              </div>

              <h2
                style={{ fontFamily: 'var(--font-cyber)' }}
                className="mt-6 text-[clamp(1.8rem,2.6vw,2.6rem)] leading-[1.08] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase break-words"
              >
                PROFESSIONAL <br />
                <span className="text-[#FFD600] drop-shadow-[0_0_25px_rgba(255,214,0,0.2)]">
                  TRAJECTORY.
                </span>
              </h2>

              <p className="mt-6 text-base leading-[1.8] text-[#999999]">
                Hands-on backend engineering, API orchestration and production software delivery.
              </p>

              {/* Subtle Animated Yellow Timeline Accent Bar */}
              <div className="mt-8 h-1 w-24 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EDITORIAL_EASE }}
                  className="h-full w-full origin-left bg-[#FFD600]"
                />
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Refined Professional Experience Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-6 sm:pl-10 lg:pl-12 border-l border-[#FFD600]/30 space-y-16">
              
              {experience.map((item) => (
                <Reveal key={item.id} delay={0.15}>
                  <article className="relative">
                    {/* Timeline Marker Node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[31px] sm:-left-[47px] h-3.5 w-3.5 rounded-full border-2 border-[#FFD600] bg-[#050505] shadow-[0_0_10px_rgba(255,214,0,0.4)]"
                    />

                    {/* Role & Company Header */}
                    <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-baseline">
                      <div>
                        <h3 className="font-display text-2xl font-medium tracking-tight text-[#FFFFFF] sm:text-[26px]">
                          {item.role}
                        </h3>
                        <p className="mt-1 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase">
                          {item.company}
                        </p>
                      </div>

                      <div className="font-mono text-xs tracking-[0.14em] text-[#FFD600] uppercase tabular-nums">
                        {item.period}
                      </div>
                    </div>

                    {/* Summary Description */}
                    <p className="mt-6 text-base leading-[1.8] text-[#999999] sm:text-[17px]">
                      {item.summary}
                    </p>

                    {/* Responsibilities List with Numbered Markers */}
                    <StaggerContainer
                      staggerDelay={0.08}
                      className="mt-8 space-y-6"
                    >
                      {item.responsibilities.map((resp, rIdx) => {
                        const titles = [
                          'BACKEND ENGINEERING',
                          'DATABASE ENGINEERING',
                          'API INTEGRATION',
                          'APPLICATION DEVELOPMENT',
                        ];
                        const title = titles[rIdx] || `CORE DOMAIN 0${rIdx + 1}`;

                        return (
                          <StaggerItem key={rIdx}>
                            <div className="group rounded-lg border border-white/10 bg-[#0B0B0B] p-5 sm:p-6 transition-colors duration-200 hover:border-[#FFD600]/45">
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs font-bold text-[#FFD600] tabular-nums">
                                  0{rIdx + 1} — {title}
                                </span>
                              </div>
                              <p className="mt-2.5 text-sm leading-[1.75] text-[#999999] group-hover:text-[#FFFFFF]/90 sm:text-[15px]">
                                {resp}
                              </p>
                            </div>
                          </StaggerItem>
                        );
                      })}
                    </StaggerContainer>

                    {/* Core Stack Footer */}
                    <div className="mt-8 flex flex-wrap items-center gap-2 font-mono text-xs text-[#999999]">
                      <span className="text-[#555555] uppercase tracking-wider mr-2">Core Stack:</span>
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-sm bg-[#111111] px-2.5 py-1 font-mono text-[11px] text-[#FFFFFF]/90 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </article>
                </Reveal>
              ))}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
