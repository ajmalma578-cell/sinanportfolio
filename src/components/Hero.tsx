import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { downloadPortfolioCV } from '../utils/cvGenerator';

interface HeroProps {
  onExploreWork: () => void;
  onNavigate?: (href: string) => void;
}

const HERO_IMAGE_SRC = '/assets/aistudio/image_f2b866b2.png';

const CINEMATIC_MASK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SMOOTH_OUT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero({ onExploreWork }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [readyToReveal, setReadyToReveal] = useState(() => {
    if (typeof document === 'undefined') return true;
    return !document.querySelector('[aria-label="Portfolio entrance animation"]');
  });

  // Subtle cursor-responsive parallax for the portrait stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 90, damping: 24 });
  const parallaxX = useTransform(smoothPointerX, [-0.5, 0.5], [7, -7]);
  const parallaxY = useTransform(smoothPointerY, [-0.5, 0.5], [5, -5]);

  useEffect(() => {
    if (readyToReveal) return;

    const checkIntro = () => {
      if (!document.querySelector('[aria-label="Portfolio entrance animation"]')) {
        setReadyToReveal(true);
        return true;
      }
      return false;
    };

    if (checkIntro()) return;

    const observer = new MutationObserver(() => {
      if (checkIntro()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    const fallbackTimer = window.setTimeout(() => {
      setReadyToReveal(true);
      observer.disconnect();
    }, 1580);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [readyToReveal]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const shouldAnimate = readyToReveal && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#080706] pt-24 pb-12 text-[#FFFFFF] select-none lg:pt-20 lg:pb-0"
    >
      {/* =====================================================================
          1. HERO PHOTOGRAPHIC SCENE BACKGROUND (Desktop Full Bleed)
          - Subtle scale & opacity entrance on the portrait
          - Synchronized golden circular arc draw animation
          - Subtle cursor-responsive parallax
          ===================================================================== */}
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : parallaxX,
          y: prefersReducedMotion ? 0 : parallaxY,
        }}
        initial={
          prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.035 }
        }
        animate={
          prefersReducedMotion
            ? { opacity: 1, scale: 1 }
            : shouldAnimate
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.035 }
        }
        transition={{
          duration: 1.15,
          delay: 0.15,
          ease: CINEMATIC_MASK_EASE,
        }}
        className="pointer-events-none absolute -inset-2 z-0 hidden will-change-transform lg:block"
      >
        <img
          src={HERO_IMAGE_SRC}
          alt="Mohammed Sinan NA — Python Backend Developer"
          className="h-full w-full object-cover object-top"
        />

        {/* Animated Golden Circular Arc Draw Overlay (traces the portrait's golden ring on entrance) */}
        {!prefersReducedMotion && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1670 941"
            preserveAspectRatio="xMidYMin slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <motion.path
              d="M 730 555 A 330 330 0 1 1 1368 402"
              fill="none"
              stroke="#FFD600"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={
                shouldAnimate
                  ? {
                      pathLength: [0, 1, 1],
                      opacity: [0, 0.85, 0],
                    }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                pathLength: { duration: 1.35, delay: 0.35, ease: SMOOTH_OUT_EASE },
                opacity: {
                  duration: 1.85,
                  delay: 0.35,
                  times: [0, 0.65, 1],
                  ease: 'easeInOut',
                },
              }}
              style={{ filter: 'drop-shadow(0 0 12px rgba(255, 214, 0, 0.65))' }}
            />
          </svg>
        )}

        {/* Subtle bottom edge blend into the next section (#050505) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050505] to-transparent"
        />
      </motion.div>

      {/* =====================================================================
          2. MAIN HERO CONTENT (Left Typography + CTA Buttons & Mobile Portrait)
          ===================================================================== */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 sm:px-10 lg:px-14">
        <div className="max-w-[640px] lg:mb-12">
          {/* 1. Role Label (0.4–0.8s):
              Start with opacity 0 and slightly increased letter spacing,
              reveal smoothly from left to right, and settle into original position & spacing. */}
          <div className="inline-flex items-center">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                  : { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                  : shouldAnimate
                    ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
                    : { opacity: 0, clipPath: 'inset(0% 100% 0% 0%)' }
              }
              transition={{
                duration: 0.42,
                delay: 0.4,
                ease: SMOOTH_OUT_EASE,
              }}
              className="relative inline-flex items-center px-4 py-2"
            >
              {/* Top-left bracket */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#FFD600]"
              />
              {/* Top-right bracket */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#FFD600]"
              />
              {/* Bottom-left bracket */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#FFD600]"
              />
              {/* Bottom-right bracket */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-[#FFD600]"
              />
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, letterSpacing: '0.22em', x: 0 }
                    : { opacity: 0, letterSpacing: '0.32em', x: -8 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1, letterSpacing: '0.22em', x: 0 }
                    : shouldAnimate
                      ? { opacity: 1, letterSpacing: '0.22em', x: 0 }
                      : { opacity: 0, letterSpacing: '0.32em', x: -8 }
                }
                transition={{
                  duration: 0.42,
                  delay: 0.4,
                  ease: SMOOTH_OUT_EASE,
                }}
                className="text-xs font-bold text-[#FFD600] uppercase sm:text-sm"
              >
                PYTHON BACKEND DEVELOPER
              </motion.span>
            </motion.div>
          </div>

          {/* 2. Main Heading: Separate overflow-hidden wrapper for each line */}
          <h1 className="mt-6 font-display font-extrabold tracking-[-0.02em] uppercase">
            {/* Line 1: I BUILD. (0.8–1.3s) */}
            <span className="block overflow-hidden">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : { y: '108%', opacity: 0, filter: 'blur(6px)' }
                }
                animate={
                  prefersReducedMotion
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : shouldAnimate
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '108%', opacity: 0, filter: 'blur(6px)' }
                }
                transition={{
                  y: { duration: 0.52, delay: 0.8, ease: CINEMATIC_MASK_EASE },
                  opacity: { duration: 0.46, delay: 0.8, ease: SMOOTH_OUT_EASE },
                  filter: { duration: 0.5, delay: 0.8, ease: SMOOTH_OUT_EASE },
                }}
                className="block text-[clamp(2.75rem,6vw,5.4rem)] leading-[0.98] text-[#FFFFFF] will-change-transform"
              >
                I BUILD.
              </motion.span>
            </span>

            {/* Line 2: BEYOND THE (1.3–1.8s) */}
            <span className="mt-1 block overflow-hidden">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : { y: '108%', opacity: 0, filter: 'blur(6px)' }
                }
                animate={
                  prefersReducedMotion
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : shouldAnimate
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '108%', opacity: 0, filter: 'blur(6px)' }
                }
                transition={{
                  y: { duration: 0.52, delay: 1.3, ease: CINEMATIC_MASK_EASE },
                  opacity: { duration: 0.46, delay: 1.3, ease: SMOOTH_OUT_EASE },
                  filter: { duration: 0.5, delay: 1.3, ease: SMOOTH_OUT_EASE },
                }}
                className="block text-[clamp(2.25rem,4.7vw,4.15rem)] leading-[1.04] text-[#FFFFFF] will-change-transform"
              >
                BEYOND THE
              </motion.span>
            </span>

            {/* Line 3: BACKEND. (1.8–2.4s reveal, 2.4–3.0s subtle yellow light sweep & final settling) */}
            <span className="mt-1 block overflow-hidden">
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : { y: '112%', opacity: 0, filter: 'blur(6px)' }
                }
                animate={
                  prefersReducedMotion
                    ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                    : shouldAnimate
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '112%', opacity: 0, filter: 'blur(6px)' }
                }
                transition={{
                  y: { duration: 0.6, delay: 1.8, ease: CINEMATIC_MASK_EASE },
                  opacity: { duration: 0.52, delay: 1.8, ease: SMOOTH_OUT_EASE },
                  filter: { duration: 0.56, delay: 1.8, ease: SMOOTH_OUT_EASE },
                }}
                className="relative inline-block text-[clamp(2.75rem,5.9vw,5.3rem)] leading-[0.98] text-[#FFD600] will-change-transform"
              >
                <span>BACKEND.</span>

                {/* One subtle horizontal yellow light sweep across BACKEND. (2.4–3.0s) */}
                {!prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: '-125%', opacity: 0 }}
                    animate={
                      shouldAnimate
                        ? {
                            x: ['-125%', '130%'],
                            opacity: [0, 0.72, 0.72, 0],
                          }
                        : { x: '-125%', opacity: 0 }
                    }
                    transition={{
                      x: {
                        duration: 0.6,
                        delay: 2.4,
                        ease: SMOOTH_OUT_EASE,
                      },
                      opacity: {
                        duration: 0.6,
                        delay: 2.4,
                        times: [0, 0.2, 0.8, 1],
                        ease: 'linear',
                      },
                    }}
                    style={{
                      backgroundImage:
                        'linear-gradient(108deg, transparent 25%, rgba(255, 255, 255, 0.55) 48%, rgba(255, 214, 0, 0.8) 52%, transparent 75%)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                    className="pointer-events-none absolute inset-0 select-none"
                  >
                    BACKEND.
                  </motion.span>
                )}
              </motion.span>
            </span>
          </h1>

          {/* Working CTA Buttons right below BACKEND. */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 16 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : shouldAnimate
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
            }
            transition={{
              duration: 0.58,
              delay: 2.4,
              ease: CINEMATIC_MASK_EASE,
            }}
            className="mt-7 grid w-full max-w-[420px] grid-cols-2 items-center gap-3 sm:mt-10 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:gap-4"
          >
            {/* Primary Button: View Projects (Scrolls to #works) */}
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFD600] px-4 py-3 text-xs font-bold tracking-[0.06em] text-[#050505] uppercase whitespace-nowrap transition-all duration-200 hover:bg-[#ffe033] hover:shadow-[0_0_28px_rgba(255,214,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600] sm:min-h-[48px] sm:w-auto sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>View Projects</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </button>

            {/* Secondary Button: Download CV (Triggers real PDF download) */}
            <button
              type="button"
              onClick={downloadPortfolioCV}
              className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#FFD600]/70 bg-[#080706]/80 px-4 py-3 text-xs font-semibold tracking-[0.06em] text-[#FFFFFF] uppercase whitespace-nowrap backdrop-blur-sm transition-all duration-200 hover:border-[#FFD600] hover:bg-[#FFD600]/10 hover:text-[#FFD600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600] sm:min-h-[48px] sm:w-auto sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              <span>Download CV</span>
              <ArrowDownToLine
                className="h-3.5 w-3.5 shrink-0 text-[#FFD600] transition-transform duration-200 group-hover:translate-y-0.5 sm:h-4 sm:w-4"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>

        {/* Mobile / Tablet Portrait Stage (< lg) — Subtle scale & opacity entrance */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.03 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1, scale: 1 }
              : shouldAnimate
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 1.03 }
          }
          transition={{
            duration: 0.95,
            delay: 0.35,
            ease: CINEMATIC_MASK_EASE,
          }}
          className="relative mt-7 aspect-[4/3.6] w-full overflow-hidden rounded-2xl sm:aspect-[16/11] lg:hidden"
        >
          <img
            src={HERO_IMAGE_SRC}
            alt="Mohammed Sinan NA — Python Backend Developer"
            className="h-full w-full object-cover object-[74%_top]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
