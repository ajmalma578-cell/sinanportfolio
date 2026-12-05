import { useRef } from 'react';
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

/**
 * Clean, Natural Portrait with Subtle Entrance & 3D Depth Parallax
 * Preserves 100% of the original photographic identity, face, glasses, beard, and black hoodie
 * against a pure #050505 black background with natural edges and zero artificial yellow glow.
 */
export function CinematicPortrait({ src, alt }: CinematicPortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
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
      <motion.div
        style={{
          rotateX: !prefersReducedMotion ? rotateX : 0,
          rotateY: !prefersReducedMotion ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 0.985, y: 12 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : isInView
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.985, y: 12 }
        }
        transition={{
          duration: 0.85,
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
          <img
            src={src}
            alt={alt}
            className="w-full h-auto object-cover object-bottom pointer-events-none select-none"
          />
        </div>
      </motion.div>
    </div>
  );
}
