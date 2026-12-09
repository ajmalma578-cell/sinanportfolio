import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Building2, Calendar, Clock, ExternalLink, FileText, MapPin, Terminal, X } from 'lucide-react';
import { EDITORIAL_EASE } from './Reveal';

interface ExperienceRecord {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  description: string;
  descriptionLines: string[];
  technologiesAndFocus: string[];
  /** Optional path or URL to an official experience certificate PDF when provided */
  certificateUrl?: string;
}

const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  {
    id: 'cieso-hubots-software-developer',
    index: '01',
    role: 'Software Developer',
    company: 'Cieso Hubots Private Limited',
    period: 'January 2026 – November 2026',
    duration: '10 Months',
    location: 'Thrissur, Kerala, India',
    description:
      'Worked mainly with Python and Django in the development of CRM, web, and ERP applications.',
    descriptionLines: [
      'Worked mainly with Python and Django',
      'in the development of CRM, web, and ERP applications.',
    ],
    technologiesAndFocus: [
      'Python',
      'Django',
      'CRM Development',
      'Web Applications',
      'ERP Applications',
    ],
  },
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const MASK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Experience() {
  const [activeCertificate, setActiveCertificate] = useState<ExperienceRecord | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.22 });
  const prefersReducedMotion = useReducedMotion();

  const shouldAnimate = isInView && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative overflow-hidden border-t border-[#333333] bg-[#050505] py-20 sm:py-28 md:py-36"
    >
      {/* Subtle Futuristic Yellow Technical Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 214, 0, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 214, 0, 0.22) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Soft Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(255,214,0,0.05)_0%,rgba(5,5,5,0.6)_55%,#050505_95%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* =================================================================
              LEFT COLUMN: Section Header & Technical Identifier
              ================================================================= */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:pr-4">
            {/* 1. Section Number & EXPERIENCE label subtle fade */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : shouldAnimate
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.5, delay: 0.04, ease: SMOOTH_EASE }}
              className="flex items-center gap-3.5"
            >
              <span className="inline-block h-2 w-2 bg-[#FFD600] shadow-[0_0_8px_#FFD600]" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#FFD600] tabular-nums">
                01
              </span>
              <span className="h-px w-8 bg-[#333333]" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.22em] text-[#A3A3A3] uppercase">
                EXPERIENCE
              </span>
            </motion.div>

            {/* 2. PROFESSIONAL EXPERIENCE heading line-by-line upward clipping-mask reveal */}
            <h2
              style={{ fontFamily: 'var(--font-cyber)' }}
              className="mt-5 text-[clamp(1.85rem,2.7vw,2.65rem)] leading-[1.08] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase break-words"
            >
              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { y: '0%', opacity: 1 }
                      : shouldAnimate
                        ? { y: '0%', opacity: 1 }
                        : { y: '112%', opacity: 0 }
                  }
                  transition={{ duration: 0.65, delay: 0.12, ease: MASK_EASE }}
                  className="block will-change-transform"
                >
                  PROFESSIONAL
                </motion.span>
              </span>

              <span className="block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '112%', opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { y: '0%', opacity: 1 }
                      : shouldAnimate
                        ? { y: '0%', opacity: 1 }
                        : { y: '112%', opacity: 0 }
                  }
                  transition={{ duration: 0.68, delay: 0.22, ease: MASK_EASE }}
                  className="block text-[#FFD600] drop-shadow-[0_0_24px_rgba(255,214,0,0.2)] will-change-transform"
                >
                  EXPERIENCE.
                </motion.span>
              </span>
            </h2>

            {/* 3. Description fade-in */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : shouldAnimate
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.55, delay: 0.32, ease: SMOOTH_EASE }}
              className="mt-5 text-sm leading-[1.75] text-[#A3A3A3] sm:text-[15px]"
            >
              Production software engineering focused on Python, Django, CRM, web, and ERP
              systems.
            </motion.p>

            {/* 4. Animated Cyber Yellow Timeline Accent Bar & SYS.LOG indicator */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : shouldAnimate
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.5, delay: 0.4, ease: SMOOTH_EASE }}
              className="mt-7 flex items-center gap-3"
            >
              <div className="h-[2px] w-24 overflow-hidden bg-[#333333]">
                <motion.div
                  initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={
                    prefersReducedMotion
                      ? { scaleX: 1 }
                      : shouldAnimate
                        ? { scaleX: 1 }
                        : { scaleX: 0 }
                  }
                  transition={{ duration: 0.7, delay: 0.42, ease: EDITORIAL_EASE }}
                  className="h-full w-full origin-left bg-[#FFD600] shadow-[0_0_10px_#FFD600]"
                />
              </div>
              <motion.span
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : shouldAnimate
                      ? { opacity: 1 }
                      : { opacity: 0 }
                }
                transition={{ duration: 0.45, delay: 0.52, ease: SMOOTH_EASE }}
                className="font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] uppercase"
              >
                SYS.LOG // 01
              </motion.span>
            </motion.div>
          </div>

          {/* =================================================================
              RIGHT COLUMN: Synchronised Timeline & Experience Card
              ================================================================= */}
          <div className="lg:col-span-8">
            {EXPERIENCE_RECORDS.map((item) => (
              <div key={item.id} className="relative">
                {/* DESKTOP HORIZONTAL TIMELINE TRACK (Visible on md+) */}
                <div className="mb-6 hidden items-center justify-between gap-4 md:flex">
                  {/* Step 1: Illuminate January 2026 Diamond Marker First */}
                  <div className="flex items-center gap-3">
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1, boxShadow: '0 0 10px rgba(255,214,0,0.45)' }
                          : { opacity: 0.25, scale: 0.75, boxShadow: '0 0 0px rgba(255,214,0,0)' }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1, boxShadow: '0 0 10px rgba(255,214,0,0.45)' }
                          : shouldAnimate
                            ? {
                                opacity: 1,
                                scale: [0.75, 1.12, 1],
                                boxShadow: [
                                  '0 0 0px rgba(255,214,0,0)',
                                  '0 0 16px rgba(255,214,0,0.75)',
                                  '0 0 10px rgba(255,214,0,0.45)',
                                ],
                              }
                            : { opacity: 0.25, scale: 0.75, boxShadow: '0 0 0px rgba(255,214,0,0)' }
                      }
                      transition={{ duration: 0.48, delay: 0.14, ease: SMOOTH_EASE }}
                      className="flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#FFD600] bg-[#050505]"
                    >
                      <motion.span
                        initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 1 }
                            : shouldAnimate
                              ? { scale: 1, opacity: 1 }
                              : { scale: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.35, delay: 0.18, ease: SMOOTH_EASE }}
                        className="h-1.5 w-1.5 bg-[#FFD600]"
                      />
                    </motion.span>
                    <motion.span
                      initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -4 }}
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0 }
                          : shouldAnimate
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -4 }
                      }
                      transition={{ duration: 0.42, delay: 0.18, ease: SMOOTH_EASE }}
                      className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FFD600] uppercase tabular-nums"
                    >
                      JAN 2026
                    </motion.span>
                  </div>

                  {/* Step 2 & 4: Horizontal Timeline Line Drawing Left-to-Right + Center Pill Revealed After Completion */}
                  <div className="relative flex flex-1 items-center">
                    {/* Left half of horizontal line */}
                    <div className="h-px w-full overflow-hidden bg-[#333333]/40">
                      <motion.div
                        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { scaleX: 1 }
                            : shouldAnimate
                              ? { scaleX: 1 }
                              : { scaleX: 0 }
                        }
                        transition={{ duration: 0.32, delay: 0.26, ease: 'easeIn' }}
                        className="h-full w-full origin-left bg-gradient-to-r from-[#FFD600]/70 via-[#FFD600]/50 to-[#FFD600]/35"
                      />
                    </div>

                    {/* Center Duration Pill — Revealed after the line completes */}
                    <motion.span
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 4, scale: 0.96 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0, scale: 1 }
                          : shouldAnimate
                            ? { opacity: 1, y: 0, scale: 1 }
                            : { opacity: 0, y: 4, scale: 0.96 }
                      }
                      transition={{ duration: 0.45, delay: 0.84, ease: SMOOTH_EASE }}
                      className="mx-3 shrink-0 border border-[#333333] bg-[#1A1A1A] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#A3A3A3] uppercase"
                    >
                      {item.duration} · FULL-TIME TENURE
                    </motion.span>

                    {/* Right half of horizontal line */}
                    <div className="h-px w-full overflow-hidden bg-[#333333]/40">
                      <motion.div
                        initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { scaleX: 1 }
                            : shouldAnimate
                              ? { scaleX: 1 }
                              : { scaleX: 0 }
                        }
                        transition={{ duration: 0.32, delay: 0.52, ease: 'easeOut' }}
                        className="h-full w-full origin-left bg-gradient-to-r from-[#FFD600]/35 via-[#FFD600]/50 to-[#FFD600]/70"
                      />
                    </div>
                  </div>

                  {/* Step 3: Progressively Illuminate November 2026 Diamond Marker */}
                  <div className="flex items-center gap-3">
                    <motion.span
                      initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 4 }}
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0 }
                          : shouldAnimate
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: 4 }
                      }
                      transition={{ duration: 0.42, delay: 0.78, ease: SMOOTH_EASE }}
                      className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FFD600] uppercase tabular-nums"
                    >
                      NOV 2026
                    </motion.span>
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1, boxShadow: '0 0 10px rgba(255,214,0,0.45)' }
                          : { opacity: 0.25, scale: 0.75, boxShadow: '0 0 0px rgba(255,214,0,0)' }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, scale: 1, boxShadow: '0 0 10px rgba(255,214,0,0.45)' }
                          : shouldAnimate
                            ? {
                                opacity: 1,
                                scale: [0.75, 1.12, 1],
                                boxShadow: [
                                  '0 0 0px rgba(255,214,0,0)',
                                  '0 0 16px rgba(255,214,0,0.75)',
                                  '0 0 10px rgba(255,214,0,0.45)',
                                ],
                              }
                            : { opacity: 0.25, scale: 0.75, boxShadow: '0 0 0px rgba(255,214,0,0)' }
                      }
                      transition={{ duration: 0.48, delay: 0.76, ease: SMOOTH_EASE }}
                      className="flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#FFD600] bg-[#050505]"
                    >
                      <motion.span
                        initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 1 }
                            : shouldAnimate
                              ? { scale: 1, opacity: 1 }
                              : { scale: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.35, delay: 0.8, ease: SMOOTH_EASE }}
                        className="h-1.5 w-1.5 bg-[#FFD600]"
                      />
                    </motion.span>
                  </div>
                </div>

                {/* MOBILE VERTICAL TIMELINE WRAPPER */}
                <div className="relative pl-5 sm:pl-7 md:pl-0">
                  {/* Animated Mobile Vertical Timeline Line */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                    animate={
                      prefersReducedMotion
                        ? { scaleY: 1 }
                        : shouldAnimate
                          ? { scaleY: 1 }
                          : { scaleY: 0 }
                    }
                    transition={{ duration: 0.75, delay: 0.18, ease: MASK_EASE }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-px origin-top bg-[#FFD600]/45 md:hidden"
                  />

                  {/* Mobile Geometric Timeline Marker */}
                  <motion.span
                    aria-hidden="true"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, scale: 1, boxShadow: '0 0 8px rgba(255,214,0,0.45)' }
                        : { opacity: 0, scale: 0.6, boxShadow: '0 0 0px rgba(255,214,0,0)' }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, scale: 1, boxShadow: '0 0 8px rgba(255,214,0,0.45)' }
                        : shouldAnimate
                          ? {
                              opacity: 1,
                              scale: [0.6, 1.1, 1],
                              boxShadow: [
                                '0 0 0px rgba(255,214,0,0)',
                                '0 0 14px rgba(255,214,0,0.7)',
                                '0 0 8px rgba(255,214,0,0.45)',
                              ],
                            }
                          : { opacity: 0, scale: 0.6, boxShadow: '0 0 0px rgba(255,214,0,0)' }
                    }
                    transition={{ duration: 0.48, delay: 0.24, ease: SMOOTH_EASE }}
                    className="absolute top-6 -left-[7px] flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#FFD600] bg-[#050505] md:hidden"
                  >
                    <span className="h-1.5 w-1.5 bg-[#FFD600]" />
                  </motion.span>

                  {/* ===========================================================
                      3. EXPERIENCE CARD REVEAL
                      =========================================================== */}
                  <motion.article
                    initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : shouldAnimate
                          ? { opacity: 1, y: 0 }
                          : { opacity: 0, y: 22 }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    transition={{
                      opacity: { duration: 0.62, delay: 0.26, ease: SMOOTH_EASE },
                      y: { duration: 0.65, delay: 0.26, ease: MASK_EASE },
                    }}
                    className="group relative overflow-hidden border border-[#333333] bg-[#1A1A1A] p-6 transition-colors duration-300 hover:border-[#FFD600]/65 sm:p-8"
                  >
                    {/* Animated Cyber Yellow Corner Bracket Accents Drawing Into Position */}
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : { opacity: 0, x: -6, y: -6, scale: 0.5 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : shouldAnimate
                            ? { opacity: 1, x: 0, y: 0, scale: 1 }
                            : { opacity: 0, x: -6, y: -6, scale: 0.5 }
                      }
                      transition={{ duration: 0.45, delay: 0.42, ease: MASK_EASE }}
                      className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 origin-top-left border-t-2 border-l-2 border-[#FFD600]"
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : { opacity: 0, x: 6, y: -6, scale: 0.5 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : shouldAnimate
                            ? { opacity: 1, x: 0, y: 0, scale: 1 }
                            : { opacity: 0, x: 6, y: -6, scale: 0.5 }
                      }
                      transition={{ duration: 0.45, delay: 0.46, ease: MASK_EASE }}
                      className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 origin-top-right border-t-2 border-r-2 border-[#FFD600]"
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : { opacity: 0, x: -6, y: 6, scale: 0.5 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : shouldAnimate
                            ? { opacity: 1, x: 0, y: 0, scale: 1 }
                            : { opacity: 0, x: -6, y: 6, scale: 0.5 }
                      }
                      transition={{ duration: 0.45, delay: 0.5, ease: MASK_EASE }}
                      className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 origin-bottom-left border-b-2 border-l-2 border-[#FFD600]"
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : { opacity: 0, x: 6, y: 6, scale: 0.5 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0, y: 0, scale: 1 }
                          : shouldAnimate
                            ? { opacity: 1, x: 0, y: 0, scale: 1 }
                            : { opacity: 0, x: 6, y: 6, scale: 0.5 }
                      }
                      transition={{ duration: 0.45, delay: 0.54, ease: MASK_EASE }}
                      className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 origin-bottom-right border-r-2 border-b-2 border-[#FFD600]"
                    />

                    {/* Subtle Top Edge Yellow Hairline Glow */}
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReducedMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                      animate={
                        prefersReducedMotion
                          ? { scaleX: 1, opacity: 1 }
                          : shouldAnimate
                            ? { scaleX: 1, opacity: 1 }
                            : { scaleX: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.65, delay: 0.44, ease: MASK_EASE }}
                      className="pointer-events-none absolute inset-x-8 top-0 h-px origin-center bg-gradient-to-r from-transparent via-[#FFD600]/45 to-transparent"
                    />

                    {/* Top Card Header: Role (Yellow), Company (White), Period (Yellow) & Metadata (Grey) */}
                    <div className="flex flex-col justify-between gap-4 border-b border-[#333333] pb-6 sm:flex-row sm:items-start">
                      <div>
                        {/* Reveal RECORD // 01 with a short fade */}
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1, y: 0 }
                              : shouldAnimate
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 6 }
                          }
                          transition={{ duration: 0.42, delay: 0.38, ease: SMOOTH_EASE }}
                          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] uppercase"
                        >
                          <Terminal className="h-3 w-3 text-[#FFD600]" aria-hidden="true" />
                          <span>RECORD // {item.index}</span>
                        </motion.div>

                        {/* Animate SOFTWARE DEVELOPER heading upward */}
                        <div className="mt-2 overflow-hidden">
                          <motion.h3
                            style={{ fontFamily: 'var(--font-cyber)' }}
                            initial={
                              prefersReducedMotion
                                ? { y: '0%', opacity: 1 }
                                : { y: '110%', opacity: 0 }
                            }
                            animate={
                              prefersReducedMotion
                                ? { y: '0%', opacity: 1 }
                                : shouldAnimate
                                  ? { y: '0%', opacity: 1 }
                                  : { y: '110%', opacity: 0 }
                            }
                            transition={{ duration: 0.58, delay: 0.46, ease: MASK_EASE }}
                            className="text-xl font-bold tracking-[0.03em] text-[#FFD600] uppercase will-change-transform sm:text-2xl"
                          >
                            {item.role}
                          </motion.h3>
                        </div>

                        {/* Company Name in Crisp White (#FFFFFF) — staggered reveal */}
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1, y: 0 }
                              : shouldAnimate
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                          }
                          transition={{ duration: 0.48, delay: 0.55, ease: SMOOTH_EASE }}
                          className="mt-1.5 flex items-center gap-2 text-base font-medium text-[#FFFFFF] sm:text-lg"
                        >
                          <Building2 className="h-4 w-4 shrink-0 text-[#FFD600]/80" aria-hidden="true" />
                          <span>{item.company}</span>
                        </motion.div>
                      </div>

                      {/* Right Column: Important Dates & Supporting Metadata — staggered reveal */}
                      <div className="flex flex-col sm:items-end">
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1, y: 0 }
                              : shouldAnimate
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                          }
                          transition={{ duration: 0.48, delay: 0.62, ease: SMOOTH_EASE }}
                          className="inline-flex items-center gap-2 border border-[#FFD600]/35 bg-[#050505] px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFD600] uppercase tabular-nums"
                        >
                          <Calendar className="h-3.5 w-3.5 shrink-0 text-[#FFD600]" aria-hidden="true" />
                          <span>{item.period}</span>
                        </motion.div>

                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1, y: 0 }
                              : shouldAnimate
                                ? { opacity: 1, y: 0 }
                                : { opacity: 0, y: 8 }
                          }
                          transition={{ duration: 0.48, delay: 0.7, ease: SMOOTH_EASE }}
                          className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#A3A3A3] sm:justify-end"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#FFD600]/75" aria-hidden="true" />
                            <span>{item.duration}</span>
                          </span>
                          <span aria-hidden="true" className="text-[#333333]">
                            |
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#FFD600]/75" aria-hidden="true" />
                            <span>{item.location}</span>
                          </span>
                        </motion.div>
                      </div>
                    </div>

                    {/* 4. Description Animation — Reveal existing description line by line */}
                    <div className="mt-6">
                      <p className="text-base leading-[1.8] text-[#FFFFFF] sm:text-[17px]">
                        {item.descriptionLines.map((line, lineIdx) => (
                          <span
                            key={line}
                            className="inline-block overflow-hidden align-bottom"
                          >
                            <motion.span
                              initial={
                                prefersReducedMotion
                                  ? { y: '0%', opacity: 1 }
                                  : { y: '105%', opacity: 0 }
                              }
                              animate={
                                prefersReducedMotion
                                  ? { y: '0%', opacity: 1 }
                                  : shouldAnimate
                                    ? { y: '0%', opacity: 1 }
                                    : { y: '105%', opacity: 0 }
                              }
                              transition={{
                                duration: 0.52,
                                delay: 0.74 + lineIdx * 0.1,
                                ease: MASK_EASE,
                              }}
                              className="inline-block will-change-transform"
                            >
                              {line}
                              {lineIdx < item.descriptionLines.length - 1 ? '\u00A0' : ''}
                            </motion.span>
                          </span>
                        ))}
                      </p>
                    </div>

                    {/* 5. Technologies & Focus Areas — Sequential Tag Reveal */}
                    <div className="mt-7 border-t border-[#333333] pt-5">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <motion.span
                            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                            animate={
                              prefersReducedMotion
                                ? { opacity: 1, y: 0 }
                                : shouldAnimate
                                  ? { opacity: 1, y: 0 }
                                  : { opacity: 0, y: 6 }
                            }
                            transition={{ duration: 0.42, delay: 0.86, ease: SMOOTH_EASE }}
                            className="block font-mono text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3] uppercase"
                          >
                            TECHNOLOGIES &amp; FOCUS AREAS
                          </motion.span>

                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            {item.technologiesAndFocus.map((tag, tagIdx) => (
                              <motion.span
                                key={tag}
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1, y: 0 }
                                    : { opacity: 0, y: 10 }
                                }
                                animate={
                                  prefersReducedMotion
                                    ? { opacity: 1, y: 0 }
                                    : shouldAnimate
                                      ? { opacity: 1, y: 0 }
                                      : { opacity: 0, y: 10 }
                                }
                                transition={{
                                  duration: 0.45,
                                  delay: 0.92 + tagIdx * 0.09,
                                  ease: SMOOTH_EASE,
                                }}
                                className="inline-flex items-center gap-2 border border-[#333333] bg-[#050505] px-3 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFD600] hover:text-[#FFD600]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 bg-[#FFD600]"
                                />
                                <span>{tag}</span>
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* Optional Certificate Viewing Action (renders when certificateUrl is provided) */}
                        {item.certificateUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveCertificate(item)}
                            className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start border border-[#FFD600] bg-[#050505] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#FFD600] uppercase transition-colors duration-200 hover:bg-[#FFD600] hover:text-[#050505] sm:self-end"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View Certificate</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Viewer Modal (if certificate PDF is configured) */}
      <AnimatePresence>
        {activeCertificate && activeCertificate.certificateUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/90 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertificate.company} Experience Certificate`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCertificate(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden border border-[#FFD600]/50 bg-[#1A1A1A] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#333333] bg-[#050505] px-5 py-3.5">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[#FFD600] uppercase">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{activeCertificate.company} — Experience Certificate</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeCertificate.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#1A1A1A] px-3 py-1.5 font-mono text-[11px] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#333333] bg-[#1A1A1A] text-[#FFFFFF] transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-[#050505]">
                <iframe
                  src={activeCertificate.certificateUrl}
                  title={`${activeCertificate.company} Certificate`}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
