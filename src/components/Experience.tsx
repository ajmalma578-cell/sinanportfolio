import { PORTFOLIO_DATA } from '../config/portfolio';
import { Reveal, StaggerContainer, StaggerItem } from './Reveal';

export function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="relative border-t border-[#8F7800]/30 bg-[#070707] py-14 sm:py-20 md:py-28 lg:py-34"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
                  02
                </span>
                <span className="h-px w-8 bg-[#8F7800]/45" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#A0A0A0] uppercase">
                  Experience
                </span>
              </div>
              <h2 className="mt-6 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.1] font-medium tracking-[-0.025em] text-[#FFFFFF]">
                Professional Trajectory<span className="text-[#FFD600]">.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-[1.75] text-[#A0A0A0]">
                Hands-on backend engineering, API orchestration, and production software delivery.
              </p>
            </Reveal>
          </div>

          {/* Vertical Editorial Timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-7 sm:pl-10">
              {/* Thin golden-yellow vertical hairline spine */}
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[5px] w-px bg-gradient-to-b from-[#FFD600]/80 via-[#8F7800]/35 to-transparent"
              />

              <div className="space-y-14">
                {experience.map((item) => (
                  <Reveal key={item.id} delay={0.1}>
                    <article className="relative">
                      {/* Tiny refined neon yellow geometric node */}
                      <span
                        aria-hidden="true"
                        className="absolute top-[7px] -left-[26px] h-[9px] w-[9px] border border-[#FFD600] bg-[#050505] sm:-left-[38px]"
                      >
                        <span className="absolute inset-[2px] bg-[#FFD600]" />
                      </span>

                      {/* Role & Period Header */}
                      <div className="flex flex-col justify-between gap-2 border-b border-[#8F7800]/30 pb-6 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-[#FFFFFF] sm:text-2xl">
                            {item.role}
                          </h3>
                          <p className="mt-1.5 text-sm font-medium tracking-[0.06em] text-[#A0A0A0] uppercase">
                            {item.company}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#A0A0A0] tabular-nums sm:text-right">
                          <span className="text-[#FFD600]">{item.period}</span>
                          <span aria-hidden="true" className="text-[#555555]">
                            ·
                          </span>
                          <span>{item.location}</span>
                        </div>
                      </div>

                      {/* Overview */}
                      <p className="mt-6 text-base leading-[1.75] text-[#A0A0A0]">
                        {item.summary}
                      </p>

                      {/* Responsibilities List */}
                      <StaggerContainer
                        staggerDelay={0.07}
                        className="mt-8 divide-y divide-[#8F7800]/22 border-y border-[#8F7800]/22"
                      >
                        {item.responsibilities.map((responsibility, rIdx) => (
                          <StaggerItem key={rIdx}>
                            <div className="group flex items-start gap-5 py-4 transition-colors duration-150">
                              <span className="mt-0.5 font-mono text-[11px] text-[#8F7800] tabular-nums transition-colors duration-150 group-hover:text-[#FFD600]">
                                0{rIdx + 1}
                              </span>
                              <p className="text-sm leading-[1.72] text-[#A0A0A0] group-hover:text-[#FFFFFF]/90 sm:text-[15px]">
                                {responsibility}
                              </p>
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>

                      {/* Unboxed Technology Metadata Line */}
                      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#A0A0A0]">
                        <span className="text-[#555555] uppercase tracking-[0.14em]">
                          Core Stack
                        </span>
                        <span aria-hidden="true" className="text-[#FFD600]/75">
                          /
                        </span>
                        {item.stack.map((tech, tIdx) => (
                          <span key={tech} className="inline-flex items-center gap-3">
                            <span className="text-[#FFFFFF]/90">{tech}</span>
                            {tIdx < item.stack.length - 1 && (
                              <span aria-hidden="true" className="text-[#555555]">
                                ·
                              </span>
                            )}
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
      </div>
    </section>
  );
}
