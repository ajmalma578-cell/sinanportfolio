import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 32, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const syncEnabled = () => setEnabled(mediaQuery.matches);
    syncEnabled();
    mediaQuery.addEventListener('change', syncEnabled);

    return () => mediaQuery.removeEventListener('change', syncEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], [data-cursor="interactive"], input, textarea')
      );
      setIsInteractive(interactive);
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Precision outer hairline ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.82 : isInteractive ? 1.55 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed -left-4 -top-4 h-8 w-8 rounded-full border transition-colors duration-150 ${
          isInteractive
            ? 'border-[#FFD600]/80 bg-[#FFD600]/[0.08]'
            : 'border-[#A0A0A0]/35 bg-transparent'
        }`}
      />
      {/* Crisp center reticle point */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isInteractive ? 0.45 : 1,
        }}
        transition={{ duration: 0.12 }}
        className={`fixed -left-[2.5px] -top-[2.5px] h-[5px] w-[5px] rounded-full transition-colors duration-150 ${
          isInteractive ? 'bg-[#FFD600]' : 'bg-[#FFFFFF]'
        }`}
      />
    </div>
  );
}
