import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { EDITORIAL_EASE, Reveal } from './Reveal';

interface ContactProps {
  onBackToTop: () => void;
}

const MASK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Contact({ onBackToTop }: ContactProps) {
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = personal.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] pt-20 pb-16 sm:pt-28 md:pt-36 md:pb-20"
    >
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Label & Availability Indicator */}
        <div className="mb-14 flex flex-col gap-4 sm:mb-20 sm:flex-row sm:items-center sm:justify-between">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
                06
              </span>
              <span className="h-px w-8 bg-white/20" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.2em] text-[#999999] uppercase">
                GET IN TOUCH
              </span>
            </div>
          </Reveal>

          {/* Availability Indicator */}
          <Reveal delay={0.1}>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FFD600]/30 bg-[#111111] px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD600] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFD600]" />
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                OPEN TO OPPORTUNITIES
              </span>
            </div>
          </Reveal>
        </div>

        {/* Main Editorial Heading (Masked Line-by-Line Reveal) & Supporting Text */}
        <div className="max-w-4xl">
          <h2
            style={{ fontFamily: 'var(--font-cyber)' }}
            className="text-[clamp(2.5rem,6vw,5.2rem)] leading-[1.05] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase"
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.68, delay: 0.05, ease: MASK_EASE }}
                className="block will-change-transform"
              >
                HAVE A PROJECT
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.68, delay: 0.15, ease: MASK_EASE }}
                className="block will-change-transform"
              >
                IN MIND?
              </motion.span>
            </span>

            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.72, delay: 0.25, ease: MASK_EASE }}
                className="block text-[#FFD600] drop-shadow-[0_0_30px_rgba(255,214,0,0.2)] will-change-transform"
              >
                LET&apos;S TALK.
              </motion.span>
            </span>
          </h2>

          <Reveal delay={0.3}>
            <p className="mt-8 max-w-xl text-base leading-[1.8] text-[#999999] sm:text-lg">
              &quot;Have an idea, opportunity or collaboration in mind? I&apos;d love to hear about
              it.&quot;
            </p>
          </Reveal>

          {/* Prominent Email Link & Animated CTA Border Copy Action */}
          <div className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center">
            <motion.a
              href={`mailto:${personal.email}`}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EDITORIAL_EASE }}
              className="group inline-flex items-center gap-3 font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-medium text-[#FFFFFF] transition-colors duration-200 hover:text-[#FFD600] focus-visible:outline-none focus-visible:text-[#FFD600]"
            >
              <span className="relative pb-1">
                {personal.email}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#FFD600] transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                />
              </span>
              <ArrowUpRight
                className="h-6 w-6 text-[#FFD600] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-8 sm:w-8"
                aria-hidden="true"
              />
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EDITORIAL_EASE }}
              className="group relative inline-flex min-h-[46px] cursor-pointer items-center gap-2 overflow-hidden rounded-lg border border-white/15 bg-[#101010] px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-[#999999] uppercase transition-all duration-200 hover:border-[#FFD600] hover:text-[#FFD600] focus-visible:border-[#FFD600] focus-visible:text-[#FFD600] focus-visible:ring-2 focus-visible:ring-[#FFD600]/30 focus-visible:outline-none"
            >
              {/* Animated Top Border Highlight on Viewport Entrance */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, delay: 0.55, ease: MASK_EASE }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-[#FFD600]/80 via-[#FFD600]/40 to-transparent"
              />
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FFD600]" aria-hidden="true" />
                  <span className="text-[#FFD600]">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 text-[#999999] transition-colors group-hover:text-[#FFD600]"
                    aria-hidden="true"
                  />
                  <span>Copy Email</span>
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Social Links Row */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.5, ease: EDITORIAL_EASE }}
          className="mt-24 flex flex-col justify-between gap-8 border-t border-white/10 pt-12 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            {/* LinkedIn */}
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600] focus-visible:text-[#FFD600] focus-visible:outline-none"
            >
              <Linkedin className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600] focus-visible:text-[#FFD600] focus-visible:outline-none"
            >
              <Github className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600] focus-visible:text-[#FFD600] focus-visible:outline-none"
            >
              <Mail className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
              <span>Email</span>
              <ArrowUpRight
                className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            className="group inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600] focus-visible:text-[#FFD600] focus-visible:outline-none"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-[#FFD600] transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </motion.div>

        {/* Footer Credit — Smooth typography reveal */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.58, ease: EDITORIAL_EASE }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 font-mono text-[11px] text-[#555555] sm:flex-row"
        >
          <span>DESIGNED &amp; BUILT BY {personal.fullName.toUpperCase()}</span>
          <span>© {new Date().getFullYear()} — ALL RIGHTS RESERVED</span>
        </motion.div>
      </div>
    </footer>
  );
}
