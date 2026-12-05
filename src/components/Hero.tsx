import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronsDown, Menu, X } from 'lucide-react';
import { downloadPortfolioCV } from '../utils/cvGenerator';
import { HalftonePortrait } from './HalftonePortrait';
import { EDITORIAL_EASE } from './Reveal';

interface HeroProps {
  onExploreWork: () => void;
  onNavigate?: (href: string) => void;
}

const HERO_NAV_ITEMS = [
  { label: 'HOME', href: '#hero' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS', href: '#works' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];

export function Hero({ onExploreWork, onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (href: string) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex w-full flex-col justify-between overflow-hidden bg-[#050505] p-2.5 text-[#FFFFFF] select-none sm:p-4 lg:h-screen lg:max-h-[1080px] lg:min-h-[720px] lg:p-5"
    >
      {/* =====================================================================
          1. BACKGROUND DETAILS: Fine Grid, Subtle Noise, Coordinates, Scanline
          ===================================================================== */}
      {/* Animated fine digital grid */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { backgroundPosition: ['0px 0px', '48px 48px'] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(143, 120, 0, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(143, 120, 0, 0.24) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Subtle radial vignette & noise texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_68%_45%,rgba(255,214,0,0.06)_0%,rgba(5,5,5,0.4)_48%,#050505_88%)]"
      />

      {/* Moving subtle yellow horizontal scanline */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ top: '4%' }}
          animate={{ top: ['4%', '94%', '4%'] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-x-6 z-20 h-px bg-gradient-to-r from-transparent via-[#FFD600]/20 to-transparent"
        />
      )}

      {/* =====================================================================
          2. OUTER FUTURISTIC TECHNICAL FRAME
          ===================================================================== */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="relative z-10 flex h-full w-full flex-1 flex-col justify-between overflow-hidden"
      >
        {/* SVG Angular Chamfered Cyber-Tech Outer Frame */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Main angular perimeter with top notched cutout and chamfered corners */}
          <motion.path
            d="M 22 2 L 460 2 L 478 16 L 962 16 L 980 2 L 1418 2 L 1438 22 L 1438 240 L 1430 252 L 1430 648 L 1438 660 L 1438 878 L 1418 898 L 22 898 L 2 878 L 2 660 L 10 648 L 10 252 L 2 240 L 2 22 Z"
            fill="none"
            stroke="#8F7800"
            strokeWidth="1.35"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.85 }}
            transition={{ duration: 1.25, ease: EDITORIAL_EASE }}
          />

          {/* Top-center diagonal hatch ticks inside the cutout */}
          <g stroke="#8F7800" strokeWidth="1" opacity="0.55">
            {Array.from({ length: 46 }).map((_, i) => {
              const x = 492 + i * 10;
              return (
                <line
                  key={`top-tick-${i}`}
                  x1={x}
                  y1="4"
                  x2={x - 5}
                  y2="12"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>

          {/* Left vertical hatch ticks */}
          <g stroke="#8F7800" strokeWidth="1" opacity="0.5">
            {Array.from({ length: 34 }).map((_, i) => {
              const y = 268 + i * 11;
              return (
                <line
                  key={`left-tick-${i}`}
                  x1="3"
                  y1={y}
                  x2="8"
                  y2={y - 4}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>

          {/* Right vertical hatch ticks */}
          <g stroke="#8F7800" strokeWidth="1" opacity="0.5">
            {Array.from({ length: 34 }).map((_, i) => {
              const y = 268 + i * 11;
              return (
                <line
                  key={`right-tick-${i}`}
                  x1="1432"
                  y1={y}
                  x2="1437"
                  y2={y - 4}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </g>

          {/* Glowing Neon Yellow Corner Accent Highlights */}
          <path
            d="M 2 56 L 2 22 L 22 2 L 62 2"
            fill="none"
            stroke="#FFD600"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 1378 2 L 1418 2 L 1438 22 L 1438 56"
            fill="none"
            stroke="#FFD600"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 2 844 L 2 878 L 22 898 L 62 898"
            fill="none"
            stroke="#FFD600"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 1378 898 L 1418 898 L 1438 878 L 1438 844"
            fill="none"
            stroke="#FFD600"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Subtle technical location label in frame corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-6 hidden font-mono text-[9px] tracking-[0.22em] text-[#555555] uppercase xl:block"
        >
          SYS.LOC // KERALA, INDIA
        </div>

        {/* ===================================================================
            3. TOP NAVIGATION BAR INSIDE THE FRAME
            =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: EDITORIAL_EASE }}
          className="relative z-30 flex items-center justify-between px-5 pt-6 pb-3 sm:px-9 sm:pt-8 lg:px-14 lg:pt-9"
        >
          {/* Left: SINAN. Personal Wordmark with Yellow Hexagonal Geometric Icon */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('#hero');
            }}
            className="group inline-flex items-center gap-3 focus-visible:outline-1 focus-visible:outline-[#FFD600]"
          >
            {/* Geometric Hexagon Emblem */}
            <svg
              width="28"
              height="28"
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
              className="text-lg font-bold tracking-[0.22em] text-[#FFFFFF] uppercase transition-colors duration-150 group-hover:text-[#FFD600] sm:text-xl"
            >
              SINAN<span className="text-[#FFD600]">.</span>
            </span>
          </a>

          {/* Right Navigation Links + Yellow Outlined LET'S TALK Button */}
          <div className="hidden items-center gap-8 lg:flex xl:gap-10">
            <nav aria-label="Hero primary navigation" className="flex items-center gap-7 xl:gap-9">
              {HERO_NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                  }}
                  className="relative py-1 font-mono text-xs font-medium tracking-[0.2em] text-[#FFFFFF]/88 uppercase whitespace-nowrap transition-colors duration-150 hover:text-[#FFD600] focus-visible:outline-1 focus-visible:outline-[#FFD600]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Yellow Outlined Angular LET'S TALK Button */}
            <button
              type="button"
              onClick={() => navigateTo('#contact')}
              className="group relative inline-flex cursor-pointer items-center justify-center px-6 py-2.5 font-mono text-xs font-medium tracking-[0.2em] text-[#FFD600] uppercase whitespace-nowrap transition-all duration-200 hover:bg-[#FFD600] hover:text-[#050505] focus-visible:outline-1 focus-visible:outline-[#FFD600]"
              style={{
                clipPath:
                  'polygon(8px 0%, calc(100% - 8px) 0%, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0% calc(100% - 8px), 0% 8px)',
              }}
            >
              {/* SVG Chamfered Border */}
              <svg
                aria-hidden="true"
                viewBox="0 0 140 42"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <polygon
                  points="8,1 132,1 139,8 139,34 132,41 8,41 1,34 1,8"
                  fill="none"
                  stroke="#FFD600"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Corner ticks */}
                <polyline
                  points="1,13 1,8 8,1 14,1"
                  fill="none"
                  stroke="#FFD600"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                />
                <polyline
                  points="126,41 132,41 139,34 139,29"
                  fill="none"
                  stroke="#FFD600"
                  strokeWidth="2.2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span>LET&apos;S TALK</span>
            </button>
          </div>

          {/* Mobile Compact Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#8F7800] bg-[#050505] text-[#FFD600] transition-colors hover:border-[#FFD600] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </motion.div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="relative z-40 mx-5 border border-[#8F7800] bg-[#050505]/95 p-5 backdrop-blur-md lg:hidden"
            >
              <nav aria-label="Mobile hero navigation" className="flex flex-col space-y-3">
                {HERO_NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.href);
                    }}
                    className="border-b border-[#8F7800]/30 pb-2.5 font-mono text-xs tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:text-[#FFD600]"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => navigateTo('#contact')}
                  className="mt-2 w-full cursor-pointer border border-[#FFD600] bg-[#FFD600] py-3 font-mono text-xs font-semibold tracking-[0.2em] text-[#050505] uppercase"
                >
                  LET&apos;S TALK
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===================================================================
            4. ASYMMETRIC TWO-COLUMN HERO CONTENT
            =================================================================== */}
        <div className="relative z-20 mx-auto grid w-full max-w-[1380px] flex-1 grid-cols-1 items-center gap-8 px-5 pt-4 pb-2 sm:px-9 lg:grid-cols-12 lg:gap-4 lg:px-14 lg:py-0">
          {/* LEFT SIDE — 50% (6 Columns) */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pr-4">
            {/* Small Technical Label with Thin Yellow Geometric Corner Bracket Frame */}
            <motion.div
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: EDITORIAL_EASE }}
              className="inline-flex self-start"
            >
              <div className="relative inline-flex items-center px-3.5 py-1.5">
                {/* Corner Brackets matching reference */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-2 w-2 border-t border-l border-[#FFD600]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-2 w-2 border-t border-r border-[#FFD600]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-2 w-2 border-b border-l border-[#FFD600]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-2 w-2 border-r border-b border-[#FFD600]"
                />
                <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#FFD600] uppercase sm:text-xs">
                  PYTHON BACKEND DEVELOPER
                </span>
              </div>
            </motion.div>

            {/* Oversized Futuristic Main Heading — Line-by-line reveal */}
            <h1
              style={{ fontFamily: 'var(--font-cyber)' }}
              className="mt-5 text-[clamp(2.35rem,5.4vw,4.75rem)] leading-[1.04] font-extrabold tracking-[0.03em] uppercase sm:mt-6"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-[#FFFFFF]"
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.44, ease: EDITORIAL_EASE }}
                >
                  I BUILD<span className="text-[#FFD600]">.</span>
                </motion.span>
              </span>

              <span className="mt-1 block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.54, ease: EDITORIAL_EASE }}
                >
                  <span className="text-[#FFD600] drop-shadow-[0_0_24px_rgba(255,214,0,0.22)]">
                    BEYOND
                  </span>{' '}
                  <span className="text-[#FFFFFF]">THE</span>
                </motion.span>
              </span>

              <span className="mt-1 block overflow-hidden">
                <motion.span
                  className="block text-[#FFFFFF]"
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.64, ease: EDITORIAL_EASE }}
                >
                  BACKEND<span className="text-[#FFD600]">.</span>
                </motion.span>
              </span>
            </h1>

            {/* Professional Introduction in Muted Silver (#A0A0A0) */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.76, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-[540px] text-sm leading-[1.78] font-normal text-[#A0A0A0] sm:text-[15.5px]"
            >
              I&apos;m Mohammed Sinan, a Software Developer building scalable web applications,
              intelligent automation systems and powerful backend solutions using Python and modern
              technologies.
            </motion.p>

            {/* Call To Action Buttons — Angular Cut-Corner Shapes */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.86, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9"
            >
              {/* Primary CTA: VIEW MY WORK (Solid Neon Yellow, Angular Cut Corners, Black Text) */}
              <button
                type="button"
                onClick={onExploreWork}
                className="group relative inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#FFD600] px-8 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#050505] uppercase whitespace-nowrap transition-all duration-200 hover:bg-[#E6BD00] hover:shadow-[0_0_28px_rgba(255,214,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
                style={{
                  clipPath:
                    'polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px)',
                }}
              >
                {/* Decorative corner triangle accents */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-[#050505]/45"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-[#050505]/45"
                />
                <span>VIEW MY WORK</span>
              </button>

              {/* Secondary CTA: DOWNLOAD CV (Dark Transparent, Thin Silver Angular Border) */}
              <button
                type="button"
                onClick={downloadPortfolioCV}
                className="group relative inline-flex min-h-[48px] cursor-pointer items-center justify-center bg-[#050505]/70 px-8 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#FFFFFF]/90 uppercase whitespace-nowrap transition-all duration-200 hover:text-[#FFD600] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD600]"
                style={{
                  clipPath:
                    'polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px)',
                }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 48"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <polygon
                    points="10,1 170,1 179,10 179,38 170,47 10,47 1,38 1,10"
                    fill="none"
                    stroke="#A0A0A0"
                    strokeOpacity="0.48"
                    strokeWidth="1.2"
                    vectorEffect="non-scaling-stroke"
                    className="transition-colors duration-200 group-hover:stroke-[#FFD600]"
                  />
                  {/* Corner accents */}
                  <polyline
                    points="1,16 1,10 10,1 16,1"
                    fill="none"
                    stroke="#A0A0A0"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    className="transition-colors duration-200 group-hover:stroke-[#FFD600]"
                  />
                  <polyline
                    points="164,47 170,47 179,38 179,32"
                    fill="none"
                    stroke="#A0A0A0"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    className="transition-colors duration-200 group-hover:stroke-[#FFD600]"
                  />
                </svg>
                <span>DOWNLOAD CV</span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT SIDE — 50% (6 Columns): Actual Standing Portrait in Monochrome Halftone / Pixel-Dot */}
          <div className="relative flex h-full items-end justify-center lg:col-span-6">
            <HalftonePortrait
              src="/assets/aistudio/image_fc2d058e.png"
              alt="Mohammed Sinan NA — Python Backend Developer portrait"
            />
          </div>
        </div>

        {/* ===================================================================
            5. BOTTOM TECHNICAL STATUS BAR
            =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.98, ease: EDITORIAL_EASE }}
          className="relative z-30 flex flex-wrap items-center justify-between gap-4 px-5 pt-2 pb-5 sm:px-9 sm:pb-6 lg:px-14 lg:pb-7"
        >
          {/* Left: Yellow Status Indicator + AVAILABLE FOR OPPORTUNITIES */}
          <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] uppercase sm:text-[11px]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[#FFD600] shadow-[0_0_8px_#FFD600]"
            />
            <span className="font-semibold text-[#FFD600]">STATUS:</span>
            <span className="text-[#555555]">AVAILABLE FOR OPPORTUNITIES</span>
          </div>

          {/* Center: Thin horizontal progress-style decorative line with diagonal micro-ticks */}
          <div
            aria-hidden="true"
            className="hidden flex-1 items-center justify-center px-8 md:flex"
          >
            <div className="flex w-full max-w-[440px] items-center gap-3">
              <span className="h-[2px] w-16 bg-[#555555]" />
              <div
                className="h-[4px] flex-1 opacity-45"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-55deg, #8F7800, #8F7800 1px, transparent 1px, transparent 5px)',
                }}
              />
            </div>
          </div>

          {/* Right: SCROLL TO EXPLORE with animated double-chevron icon */}
          <button
            type="button"
            onClick={() => navigateTo('#experience')}
            className="group inline-flex cursor-pointer items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] text-[#555555] uppercase transition-colors duration-150 hover:text-[#FFFFFF] focus-visible:outline-1 focus-visible:outline-[#FFD600] sm:text-[11px]"
          >
            <span>SCROLL TO EXPLORE</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 3.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex text-[#FFD600]"
            >
              <ChevronsDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
