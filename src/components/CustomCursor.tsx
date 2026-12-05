import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

type CursorMode = 'default' | 'interactive' | 'button' | 'project';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [isPressed, setIsPressed] = useState(false);

  // Raw pointer coordinates for crisp center dot synchronization
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  // Ring target coordinates (includes subtle magnetic pull when hovering buttons)
  const ringTargetX = useMotionValue(-100);
  const ringTargetY = useMotionValue(-100);

  // Smooth spring-based movement with slight natural lag and zero jitter
  const dotX = useSpring(pointerX, { stiffness: 750, damping: 42, mass: 0.25 });
  const dotY = useSpring(pointerY, { stiffness: 750, damping: 42, mass: 0.25 });

  const ringX = useSpring(ringTargetX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(ringTargetY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine)');
    const syncEnabled = () => setEnabled(mediaQuery.matches);
    syncEnabled();
    mediaQuery.addEventListener('change', syncEnabled);

    return () => mediaQuery.removeEventListener('change', syncEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      pointerX.set(clientX);
      pointerY.set(clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setMode('default');
        ringTargetX.set(clientX);
        ringTargetY.set(clientY);
        return;
      }

      // 1. Check for Project Card hover inside #works
      const projectCard = target.closest<HTMLElement>(
        '#works .group.rounded-2xl, [data-cursor="project"]'
      );
      if (projectCard) {
        setMode('project');
        ringTargetX.set(clientX);
        ringTargetY.set(clientY);
        return;
      }

      // 2. Check for Clickable Button hover (with subtle non-intrusive magnetic pull)
      const buttonEl = target.closest<HTMLElement>('button, [role="button"]');
      if (buttonEl) {
        setMode('button');
        const rect = buttonEl.getBoundingClientRect();
        const centerX = rect.left + rect.width * 0.5;
        const centerY = rect.top + rect.height * 0.5;
        const pullX = Math.max(-10, Math.min(10, (centerX - clientX) * 0.18));
        const pullY = Math.max(-10, Math.min(10, (centerY - clientY) * 0.18));
        ringTargetX.set(clientX + pullX);
        ringTargetY.set(clientY + pullY);
        return;
      }

      // 3. Check for Navigation links & other interactive elements
      const interactiveEl = target.closest<HTMLElement>(
        'a, [data-cursor="interactive"], input, textarea, select'
      );
      if (interactiveEl) {
        setMode('interactive');
        ringTargetX.set(clientX);
        ringTargetY.set(clientY);
        return;
      }

      // 4. Default cursor state
      setMode('default');
      ringTargetX.set(clientX);
      ringTargetY.set(clientY);
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, pointerX, pointerY, ringTargetX, ringTargetY, visible]);

  if (!enabled) return null;

  const isProject = mode === 'project';
  const isButton = mode === 'button';
  const isInteractive = mode === 'interactive';

  // Ring dimensions based on state
  const ringSize = isProject ? 64 : isButton ? 46 : isInteractive ? 38 : 24;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[95] overflow-hidden select-none"
    >
      {/* Smooth Expanding Cyber-Yellow Ring / Project VIEW Badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize * 0.5,
          marginTop: -ringSize * 0.5,
          opacity: visible ? (mode === 'default' ? 0.55 : 1) : 0,
          scale: isPressed ? 0.88 : 1,
        }}
        transition={{
          width: { type: 'spring', stiffness: 380, damping: 28 },
          height: { type: 'spring', stiffness: 380, damping: 28 },
          marginLeft: { type: 'spring', stiffness: 380, damping: 28 },
          marginTop: { type: 'spring', stiffness: 380, damping: 28 },
          scale: { duration: 0.14 },
          opacity: { duration: 0.16 },
        }}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-colors duration-200 ${
          isProject
            ? 'border-[#FFD600] bg-[#050505]/92 shadow-[0_0_24px_rgba(255,214,0,0.45),inset_0_0_12px_rgba(255,214,0,0.18)]'
            : isButton
              ? 'border-[#FFD600] bg-[#FFD600]/12 shadow-[0_0_20px_rgba(255,214,0,0.4),0_0_4px_rgba(5,5,5,0.75)]'
              : isInteractive
                ? 'border-[#FFD600]/90 bg-[#FFD600]/[0.07] shadow-[0_0_16px_rgba(255,214,0,0.32),0_0_4px_rgba(5,5,5,0.75)]'
                : 'border-[#FFD600]/40 bg-transparent shadow-[0_0_10px_rgba(255,214,0,0.18)]'
        }`}
      >
        <AnimatePresence>
          {isProject && (
            <motion.span
              key="cursor-view-label"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#FFD600] uppercase drop-shadow-[0_0_8px_rgba(255,214,0,0.6)]"
            >
              VIEW
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Primary Cyber-Yellow Circular Dot with Subtle Outer Glow & Dark Contrast Halo */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          opacity: visible ? (isProject ? 0 : 1) : 0,
          scale: isPressed ? 0.75 : isButton || isInteractive ? 0.7 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed -top-[4px] -left-[4px] h-[8px] w-[8px] rounded-full border border-[#050505]/70 bg-[#FFD600] shadow-[0_0_12px_2px_rgba(255,214,0,0.85),0_0_3px_rgba(5,5,5,0.9)]"
      />
    </div>
  );
}
