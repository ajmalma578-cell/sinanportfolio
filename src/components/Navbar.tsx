import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { downloadPortfolioCV } from '../utils/cvGenerator';
import { EDITORIAL_EASE } from './Reveal';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#technology' },
  { label: 'Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [visible, setVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 300) {
        setVisible(false);
      } else if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          visible
            ? 'translate-y-0 border-b border-[#8F7800]/35 bg-[#050505]/92 opacity-100 backdrop-blur-md'
            : '-translate-y-full border-b border-transparent bg-transparent opacity-0 pointer-events-none'
        }`}
      >
        {/* Ultra-fine 1px scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-[#FFD600]"
        />

        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 md:h-20 lg:px-10">
          {/* Zone 1: Hexagon Symbol + SINAN. Wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="group inline-flex items-center gap-3 focus-visible:outline-1 focus-visible:outline-[#FFD600]"
          >
            {/* Geometric Hexagon Emblem */}
            <svg
              width="26"
              height="26"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            >
              <polygon
                points="14,1.5 25,7.8 25,20.2 14,26.5 3,20.2 3,7.8"
                fill="#FFD600"
              />
              <polygon
                points="14,6.5 20.6,10.2 20.6,17.8 14,21.5 7.4,17.8 7.4,10.2"
                fill="#050505"
              />
              <polygon
                points="14,10.2 17.3,12.1 17.3,15.9 14,17.8 10.7,15.9 10.7,12.1"
                fill="#FFD600"
              />
            </svg>
            <span
              style={{ fontFamily: 'var(--font-cyber)' }}
              className="text-base font-bold tracking-[0.2em] text-[#FFFFFF] uppercase whitespace-nowrap transition-colors duration-150 group-hover:text-[#FFD600] sm:text-lg"
            >
              SINAN<span className="text-[#FFD600]">.</span>
            </span>
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="group relative py-1 font-mono text-xs font-medium tracking-[0.16em] text-[#A0A0A0] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FFD600] focus-visible:outline-1 focus-visible:outline-[#FFD600]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#FFD600] transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (desktop) / Mobile menu trigger */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={downloadPortfolioCV}
              className="hidden cursor-pointer items-center gap-2 rounded-sm border border-[#8F7800]/60 bg-[#0A0A0A] px-4 py-2 font-mono text-xs font-medium tracking-[0.12em] text-[#FFD600] uppercase whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#FFD600] hover:bg-[#FFD600] hover:text-[#050505] focus-visible:outline-1 focus-visible:outline-[#FFD600] md:inline-flex"
            >
              <span>Download CV</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-[#8F7800]/50 bg-[#0A0A0A] text-[#FFD600] transition-colors duration-150 hover:border-[#FFD600] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Compact, refined Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 bg-[#050505]/96 backdrop-blur-lg md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pt-24 pb-10">
              <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#8F7800]/25">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35, ease: EDITORIAL_EASE }}
                    className="flex items-center justify-between py-5 font-display text-2xl font-medium text-[#FFFFFF] transition-colors hover:text-[#FFD600]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#FFD600]/70 tabular-nums">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  downloadPortfolioCV();
                }}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#FFD600] px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] text-[#050505] uppercase transition-colors hover:bg-[#E6BD00]"
              >
                <span>Download My CV</span>
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
