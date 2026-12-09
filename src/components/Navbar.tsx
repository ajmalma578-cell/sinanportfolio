import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowDownToLine, ArrowUpRight, Menu, X } from 'lucide-react';
import { downloadPortfolioCV } from '../utils/cvGenerator';
import { EDITORIAL_EASE } from './Reveal';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onNavigate?: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      if (y < 240) {
        setActiveSection('#hero');
        return;
      }

      const sectionIds = ['#contact', '#about', '#works', '#experience', '#hero'];
      const viewportMid = window.innerHeight * 0.38;

      for (const selector of sectionIds) {
        const el = document.querySelector<HTMLElement>(selector);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportMid) {
            setActiveSection(selector);
            break;
          }
        }
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (href: string) => {
    setMobileOpen(false);
    setActiveSection(href);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#050505]/90 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#050505]/80 via-[#050505]/30 to-transparent py-5 lg:py-6'
        }`}
      >
        {/* Ultra-fine 1.5px scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-[#FFD600] transition-opacity duration-300 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center px-6 sm:px-10 md:grid-cols-12 lg:px-14">
          {/* Left Zone: Brand Mark (visible on mobile & subtle when scrolled on desktop, keeping center links mathematically centered) */}
          <div className="flex items-center md:col-span-3">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, '#hero')}
              className={`group inline-flex items-center gap-2.5 transition-opacity duration-200 focus-visible:outline-1 focus-visible:outline-[#FFD600] ${
                scrolled ? 'opacity-100' : 'opacity-100 md:opacity-0 md:pointer-events-none'
              }`}
            >
              <span className="font-display text-base font-bold tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors duration-150 group-hover:text-[#FFD600] sm:text-lg">
                SINAN<span className="text-[#FFD600]">.</span>
              </span>
            </a>
          </div>

          {/* Center Zone: Primary Navigation Links (Centered as in Reference Image) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-8 md:col-span-6 md:flex lg:gap-11"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`group relative py-1.5 text-[15px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-[#FFD600] ${
                    isActive ? 'text-[#FFD600]' : 'text-[#FFFFFF] hover:text-[#FFD600]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-[2.5px] rounded-full bg-[#FFD600] transition-transform duration-200 ease-out ${
                      isActive
                        ? 'scale-x-100'
                        : 'origin-left scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Zone: Rounded Yellow Pill "Let's Talk ↗" + Mobile Drawer Trigger */}
          <div className="flex items-center justify-end gap-3 md:col-span-3">
            <button
              type="button"
              onClick={() => navigateTo('#contact')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFD600] bg-[#050505]/40 px-5 py-2 text-sm font-semibold tracking-[0.02em] text-[#FFD600] whitespace-nowrap backdrop-blur-sm transition-all duration-200 hover:bg-[#FFD600] hover:text-[#050505] hover:shadow-[0_0_24px_rgba(255,214,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600] sm:px-6 sm:py-2.5"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FFD600]/60 bg-[#080706]/90 text-[#FFD600] transition-colors duration-150 hover:border-[#FFD600] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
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
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-white/10"
              >
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.href;
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.3, ease: EDITORIAL_EASE }}
                      className={`flex items-center justify-between py-5 font-display text-2xl font-medium transition-colors ${
                        isActive ? 'text-[#FFD600]' : 'text-[#FFFFFF] hover:text-[#FFD600]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-xs text-[#FFD600]/70 tabular-nums">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo('#contact')}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FFD600] px-6 py-3.5 text-sm font-bold tracking-[0.08em] text-[#050505] uppercase transition-colors hover:bg-[#ffe033]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    downloadPortfolioCV();
                  }}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#FFD600]/60 bg-transparent px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-[#FFD600] uppercase transition-colors hover:bg-[#FFD600]/10"
                >
                  <span>Download CV</span>
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
