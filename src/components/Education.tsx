import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { EDITORIAL_EASE, Reveal, StaggerContainer, StaggerItem } from './Reveal';

export function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      className="relative border-t border-[#8F7800]/30 bg-[#050505] py-14 sm:py-20 md:py-28 lg:py-34"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
                  04
                </span>
                <span className="h-px w-8 bg-[#8F7800]/45" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#A0A0A0] uppercase">
                  Education
                </span>
              </div>
              <h2 className="mt-6 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-[#FFFFFF]">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
                    className="block will-change-transform"
                  >
                    Academic &amp; Applied
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.68, delay: 0.18, ease: EDITORIAL_EASE }}
                    className="block will-change-transform"
                  >
                    Foundations<span className="text-[#FFD600]">.</span>
                  </motion.span>
                </span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-[1.75] text-[#A0A0A0]">
                Formal computer science principles paired with intensive full-stack Python
                engineering.
              </p>
            </Reveal>
          </div>

          {/* Right Editorial Rows */}
          <div className="lg:col-span-8">
            <StaggerContainer
              staggerDelay={0.1}
              className="divide-y divide-[#8F7800]/30 border-y border-[#8F7800]/30"
            >
              {education.map((edu) => (
                <StaggerItem key={edu.id}>
                  <article className="group py-9 transition-colors duration-200 sm:py-11">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                      {/* Index */}
                      <div className="sm:col-span-2">
                        <span className="font-mono text-xs tracking-[0.16em] text-[#FFD600] tabular-nums">
                          {edu.index}
                        </span>
                      </div>

                      {/* Details */}
                      <div className="sm:col-span-10">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#FFFFFF] transition-colors duration-150 group-hover:text-[#FFD600] sm:text-[26px]">
                            {edu.field}
                          </h3>
                          <span className="font-mono text-xs tracking-[0.12em] text-[#FFD600]/80 uppercase">
                            {edu.credential}
                          </span>
                        </div>

                        <p className="mt-1 font-mono text-xs text-[#FFD600]/90 tracking-wider">{edu.institution}</p>
                        <p className="mt-2 text-sm text-[#A0A0A0]">{edu.focus}</p>

                        {/* Clean unboxed highlights list */}
                        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-[#A0A0A0]">
                          {edu.highlights.map((topic, tIdx) => (
                            <span key={topic} className="inline-flex items-center gap-3">
                              <span className="text-[#FFFFFF]/85">{topic}</span>
                              {tIdx < edu.highlights.length - 1 && (
                                <span aria-hidden="true" className="text-[#8F7800]">
                                  ·
                                </span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
