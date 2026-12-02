import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../config/portfolio';
import { EDITORIAL_EASE, Reveal } from './Reveal';

interface ContactProps {
  onBackToTop: () => void;
}

export function Contact({ onBackToTop }: ContactProps) {
  const { personal } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-14 sm:mb-20">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
                04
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
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFD600] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFD600]" />
              </span>
              <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                OPEN TO OPPORTUNITIES
              </span>
            </div>
          </Reveal>
        </div>

        {/* Main Editorial Heading & Supporting Text */}
        <div className="max-w-4xl">
          <Reveal>
            <h2
              style={{ fontFamily: 'var(--font-cyber)' }}
              className="text-[clamp(2.5rem,6vw,5.2rem)] leading-[1.05] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase"
            >
              HAVE A PROJECT <br />
              IN MIND? <br />
              <span className="text-[#FFD600] drop-shadow-[0_0_30px_rgba(255,214,0,0.2)]">
                LET&apos;S TALK.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-base leading-[1.8] text-[#999999] sm:text-lg">
              &quot;Have an idea, opportunity or collaboration in mind? I&apos;d love to hear about it.&quot;
            </p>
          </Reveal>

          {/* Prominent Email Link & Copy Action */}
          <Reveal delay={0.25}>
            <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6">
              <a
                href={`mailto:${personal.email}`}
                className="group inline-flex items-center gap-3 font-display text-[clamp(1.5rem,3.2vw,2.5rem)] font-medium text-[#FFFFFF] transition-colors duration-200 hover:text-[#FFD600]"
              >
                <span className="relative pb-1">
                  {personal.email}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#FFD600] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </span>
                <ArrowUpRight
                  className="h-6 w-6 sm:h-8 sm:w-8 text-[#FFD600] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-[#101010] px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-[#999999] uppercase transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FFD600]" aria-hidden="true" />
                    <span className="text-[#FFD600]">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#999999]" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </Reveal>
        </div>

        {/* Social Links Row */}
        <Reveal delay={0.35}>
          <div className="mt-24 pt-12 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              {/* LinkedIn */}
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600]"
              >
                <Linkedin className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600]"
              >
                <Github className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${personal.email}`}
                className="group inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600]"
              >
                <Mail className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                <span>Email</span>
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={onBackToTop}
              className="group inline-flex cursor-pointer items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#999999] uppercase transition-colors hover:text-[#FFD600]"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 text-[#FFD600] transition-transform duration-150 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>

        {/* Footer Credit */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#555555]">
          <span>DESIGNED &amp; BUILT BY {personal.fullName.toUpperCase()}</span>
          <span>© {new Date().getFullYear()} — ALL RIGHTS RESERVED</span>
        </div>

      </div>
    </footer>
  );
}
