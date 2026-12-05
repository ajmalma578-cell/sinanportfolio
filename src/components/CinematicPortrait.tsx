import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface CinematicPortraitProps {
  src: string;
  alt: string;
}

const SILHOUETTE_PARTICLES = [
  { id: 1, top: '14%', left: '16%', size: 2.5, driftY: -10, duration: 3.6, delay: 4.1 },
  { id: 2, top: '20%', left: '82%', size: 3, driftY: -12, duration: 4.1, delay: 4.25 },
  { id: 3, top: '34%', left: '12%', size: 2, driftY: -8, duration: 3.8, delay: 4.4 },
  { id: 4, top: '42%', left: '86%', size: 2.5, driftY: -11, duration: 4.3, delay: 4.55 },
  { id: 5, top: '58%', left: '15%', size: 2, driftY: -9, duration: 3.9, delay: 4.7 },
  { id: 6, top: '62%', left: '84%', size: 2.5, driftY: -10, duration: 4.0, delay: 4.85 },
  { id: 7, top: '10%', left: '72%', size: 2, driftY: -7, duration: 3.5, delay: 5.0 },
];

/**
 * 8-Second Cinematic Animated Portrait
 * Preserves 100% of the original photographic identity, face, glasses, beard, and black hoodie.
 *
 * Choreography:
 * - 0–2s: Deep black (#050505) background; subtle cyber-yellow (#FFD600) backlight emerges behind silhouette.
 * - 2–4s: Thin horizontal yellow scanning light sweeps across the portrait, revealing facial details & black hoodie.
 * - 4–6s: Subtle cinematic 3D depth/parallax & tiny yellow particles appear around the silhouette.
 * - 6–8s: Lighting settles into a premium yellow rim light & ambient glow; holds final realistic portrait.
 */
export function CinematicPortrait({ src, alt }: CinematicPortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [depthActive, setDepthActive] = useState(false);

  // Subtle 3D parallax motion values (active from 4s onward)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5]);
  const glowShiftX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const glowShiftY = useTransform(springY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;
    const timer = window.setTimeout(() => {
      setDepthActive(true);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [isInView, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!depthActive || prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
      className="relative flex w-full max-w-[400px] sm:max-w-[440px] md:max-w-[470px] lg:max-w-none items-center justify-center overflow-hidden rounded-2xl bg-[#050505] select-none"
    >
      {/* =====================================================================
          PHASE 1 (0–2s) & PHASE 4 (6–8s):
          Volumetric Cyber-Yellow Backlight & Settled Ambient Rim Glow
          ===================================================================== */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowShiftX, y: glowShiftY }}
        initial={{ opacity: 0, scale: 0.82 }}
        animate={
          prefersReducedMotion
            ? { opacity: 0.78, scale: 1 }
            : isInView
              ? {
                  opacity: [0, 0.52, 0.58, 0.65, 0.85],
                  scale: [0.82, 0.96, 1.0, 1.04, 1.0],
                }
              : { opacity: 0, scale: 0.82 }
        }
        transition={{
          duration: 8,
          times: [0, 0.25, 0.5, 0.75, 1],
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        {/* Core behind-head & shoulders volumetric yellow aura */}
        <div
          className="h-[78%] w-[78%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(255, 214, 0, 0.26) 0%, rgba(255, 214, 0, 0.11) 44%, rgba(5, 5, 5, 0) 76%)',
          }}
        />
      </motion.div>

      {/* Secondary Settled Rim Aura (6–8s) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : isInView
              ? { opacity: [0, 0, 0.25, 1] }
              : { opacity: 0 }
        }
        transition={{
          duration: 8,
          times: [0, 0.5, 0.75, 1],
          ease: 'easeOut',
        }}
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 56% at 50% 38%, rgba(255, 214, 0, 0.16) 0%, rgba(255, 214, 0, 0.04) 55%, rgba(5, 5, 5, 0) 80%)',
        }}
      />

      {/* =====================================================================
          PHASE 3 (4–6s -> Hold):
          Tiny Cyber-Yellow Particles Floating Around the Silhouette
          ===================================================================== */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {SILHOUETTE_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.65, scale: 1 }
                : isInView
                  ? {
                      opacity: [0, 0.9, 0.45, 0.85],
                      scale: [0, 1, 0.9, 1],
                      y: [0, p.driftY, 0],
                    }
                  : { opacity: 0, scale: 0 }
            }
            transition={{
              opacity: { duration: 3.2, delay: p.delay, repeat: Infinity, repeatType: 'reverse' },
              scale: { duration: 1.4, delay: p.delay, ease: 'easeOut' },
              y: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            className="absolute rounded-full bg-[#FFD600] shadow-[0_0_10px_2px_rgba(255,214,0,0.85)]"
          />
        ))}
      </div>

      {/* =====================================================================
          3D DEPTH & PARALLAX PORTRAIT STAGE (4–6s -> Hold)
          ===================================================================== */}
      <motion.div
        style={{
          rotateX: depthActive && !prefersReducedMotion ? rotateX : 0,
          rotateY: depthActive && !prefersReducedMotion ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        initial={{ scale: 0.985, y: 6 }}
        animate={
          prefersReducedMotion
            ? { scale: 1, y: 0 }
            : isInView
              ? {
                  scale: [0.985, 0.988, 0.992, 1.012, 1.0],
                  y: [6, 4, 2, -2, 0],
                }
              : { scale: 0.985, y: 6 }
        }
        transition={{
          duration: 8,
          times: [0, 0.25, 0.5, 0.75, 1],
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10 w-full overflow-hidden"
      >
        <div
          className="relative w-full"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
          }}
        >
          {/* 1. PHASE 1 (0–2s): Dark Backlit Silhouette Layer */}
          <motion.img
            src={src}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : isInView
                  ? { opacity: [0, 0.95, 1, 1] }
                  : { opacity: 0 }
            }
            transition={{
              duration: 8,
              times: [0, 0.22, 0.5, 1],
              ease: 'easeOut',
            }}
            style={{
              filter:
                'brightness(0.07) contrast(1.15) drop-shadow(0 -1px 10px rgba(255, 214, 0, 0.28))',
            }}
            className="w-full h-auto object-cover object-bottom pointer-events-none select-none"
          />

          {/* 2. PHASE 4 (6–8s -> Hold): Premium Yellow Rim-Light Edge Layer */}
          <motion.img
            src={src}
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : isInView
                  ? { opacity: [0, 0, 0.35, 1] }
                  : { opacity: 0 }
            }
            transition={{
              duration: 8,
              times: [0, 0.5, 0.75, 1],
              ease: 'easeInOut',
            }}
            style={{
              filter:
                'brightness(0.1) drop-shadow(0 -2px 14px rgba(255, 214, 0, 0.55)) drop-shadow(-3px 0 12px rgba(255, 214, 0, 0.25)) drop-shadow(3px 0 12px rgba(255, 214, 0, 0.25))',
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom select-none"
          />

          {/* 3. PHASE 2 (2–4s -> Hold): Full Realistic Portrait Revealed by Horizontal Scanline */}
          <motion.img
            src={src}
            alt={alt}
            initial={
              prefersReducedMotion
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
            }
            animate={
              prefersReducedMotion
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                : isInView
                  ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                  : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
            }
            transition={{
              delay: 2.0,
              duration: 2.0,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom select-none"
          />

          {/* 4. PHASE 2 (2–4s): Thin Horizontal Cyber-Yellow Scanning Light Beam */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ top: '0%', opacity: 0 }}
              animate={
                isInView
                  ? {
                      top: ['0%', '100%'],
                      opacity: [0, 1, 1, 0],
                    }
                  : { top: '0%', opacity: 0 }
              }
              transition={{
                top: { delay: 2.0, duration: 2.0, ease: [0.25, 0.1, 0.25, 1] },
                opacity: {
                  delay: 2.0,
                  duration: 2.0,
                  times: [0, 0.08, 0.92, 1],
                  ease: 'linear',
                },
              }}
              className="pointer-events-none absolute inset-x-0 z-30"
            >
              {/* Soft volumetric trailing yellow wash above the scanline */}
              <div className="h-10 w-full -translate-y-full bg-gradient-to-t from-[#FFD600]/25 to-transparent" />
              {/* Crisp 2px cyber-yellow laser line */}
              <div className="h-[2px] w-full bg-[#FFD600] shadow-[0_0_20px_4px_rgba(255,214,0,0.9),0_0_40px_8px_rgba(255,214,0,0.45)]" />
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
