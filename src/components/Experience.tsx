import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Building2, Calendar, Clock, ExternalLink, FileText, MapPin, Terminal, X } from 'lucide-react';
import { EDITORIAL_EASE, Reveal } from './Reveal';

interface ExperienceRecord {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  location: string;
  description: string;
  technologiesAndFocus: string[];
  /** Optional path or URL to an official experience certificate PDF when provided */
  certificateUrl?: string;
}

const EXPERIENCE_RECORDS: ExperienceRecord[] = [
  {
    id: 'cieso-hubots-software-developer',
    index: '01',
    role: 'Software Developer',
    company: 'Cieso Hubots Private Limited',
    period: 'January 2026 – November 2026',
    duration: '10 Months',
    location: 'Thrissur, Kerala, India',
    description:
      'Worked mainly with Python and Django in the development of CRM, web, and ERP applications.',
    technologiesAndFocus: [
      'Python',
      'Django',
      'CRM Development',
      'Web Applications',
      'ERP Applications',
    ],
  },
];

export function Experience() {
  const [activeCertificate, setActiveCertificate] = useState<ExperienceRecord | null>(null);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#333333] bg-[#050505] py-20 sm:py-28 md:py-36"
    >
      {/* Subtle Futuristic Yellow Technical Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 214, 0, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 214, 0, 0.22) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Soft Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(255,214,0,0.05)_0%,rgba(5,5,5,0.6)_55%,#050505_95%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: Section Header & Technical Identifier */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 lg:pr-4">
            <Reveal>
              <div className="flex items-center gap-3.5">
                <span className="inline-block h-2 w-2 bg-[#FFD600] shadow-[0_0_8px_#FFD600]" />
                <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#FFD600] tabular-nums">
                  01
                </span>
                <span className="h-px w-8 bg-[#333333]" aria-hidden="true" />
                <span className="font-mono text-xs tracking-[0.22em] text-[#A3A3A3] uppercase">
                  EXPERIENCE
                </span>
              </div>

              <h2
                style={{ fontFamily: 'var(--font-cyber)' }}
                className="mt-5 text-[clamp(1.85rem,2.7vw,2.65rem)] leading-[1.08] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase break-words"
              >
                PROFESSIONAL <br />
                <span className="text-[#FFD600] drop-shadow-[0_0_24px_rgba(255,214,0,0.2)]">
                  EXPERIENCE.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-[1.75] text-[#A3A3A3] sm:text-[15px]">
                Production software engineering focused on Python, Django, CRM, web, and ERP
                systems.
              </p>

              {/* Animated Cyber Yellow Timeline Accent Bar */}
              <div className="mt-7 flex items-center gap-3">
                <div className="h-[2px] w-24 overflow-hidden bg-[#333333]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                    className="h-full w-full origin-left bg-[#FFD600] shadow-[0_0_10px_#FFD600]"
                  />
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] uppercase">
                  SYS.LOG // 01
                </span>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Sophisticated Experience Timeline & Compact Dark Charcoal Card */}
          <div className="lg:col-span-8">
            {EXPERIENCE_RECORDS.map((item) => (
              <Reveal key={item.id} delay={0.12}>
                <div className="relative">
                  {/* DESKTOP HORIZONTAL TIMELINE TRACK (Visible on md+) */}
                  <div className="mb-6 hidden items-center justify-between gap-4 md:flex">
                    <div className="flex items-center gap-3">
                      {/* Geometric Diamond Marker */}
                      <span
                        aria-hidden="true"
                        className="flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#FFD600] bg-[#050505] shadow-[0_0_10px_rgba(255,214,0,0.45)]"
                      >
                        <span className="h-1.5 w-1.5 bg-[#FFD600]" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FFD600] uppercase tabular-nums">
                        JAN 2026
                      </span>
                    </div>

                    {/* Thin Yellow Connecting Line with Center Duration Pill */}
                    <div className="relative flex flex-1 items-center">
                      <div className="h-px w-full bg-gradient-to-r from-[#FFD600]/70 via-[#FFD600]/35 to-[#FFD600]/70" />
                      <span className="mx-3 shrink-0 border border-[#333333] bg-[#1A1A1A] px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#A3A3A3] uppercase">
                        {item.duration} · FULL-TIME TENURE
                      </span>
                      <div className="h-px w-full bg-gradient-to-r from-[#FFD600]/70 via-[#FFD600]/35 to-[#FFD600]/70" />
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#FFD600] uppercase tabular-nums">
                        NOV 2026
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#FFD600] bg-[#050505] shadow-[0_0_10px_rgba(255,214,0,0.45)]"
                      >
                        <span className="h-1.5 w-1.5 bg-[#FFD600]" />
                      </span>
                    </div>
                  </div>

                  {/* MOBILE VERTICAL TIMELINE WRAPPER */}
                  <div className="relative border-l border-[#FFD600]/45 pl-5 sm:pl-7 md:border-l-0 md:pl-0">
                    {/* Mobile Geometric Timeline Marker */}
                    <span
                      aria-hidden="true"
                      className="absolute top-6 -left-[7px] flex h-3.5 w-3.5 rotate-45 items-center justify-center border border-[#FFD600] bg-[#050505] shadow-[0_0_8px_rgba(255,214,0,0.45)] md:hidden"
                    >
                      <span className="h-1.5 w-1.5 bg-[#FFD600]" />
                    </span>

                    {/* Main Experience Card Surface (#1A1A1A with #333333 border & yellow corner accents) */}
                    <motion.article
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      className="group relative overflow-hidden border border-[#333333] bg-[#1A1A1A] p-6 transition-colors duration-300 hover:border-[#FFD600]/65 sm:p-8"
                    >
                      {/* Cyber Yellow Corner Bracket Accents */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-[#FFD600]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 right-0 h-3.5 w-3.5 border-t-2 border-r-2 border-[#FFD600]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 border-b-2 border-l-2 border-[#FFD600]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 bottom-0 h-3.5 w-3.5 border-r-2 border-b-2 border-[#FFD600]"
                      />

                      {/* Subtle Top Edge Yellow Hairline Glow */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD600]/45 to-transparent"
                      />

                      {/* Top Card Header: Role (Yellow), Company (White), Period (Yellow) & Metadata (Grey) */}
                      <div className="flex flex-col justify-between gap-4 border-b border-[#333333] pb-6 sm:flex-row sm:items-start">
                        <div>
                          <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#A3A3A3] uppercase">
                            <Terminal className="h-3 w-3 text-[#FFD600]" aria-hidden="true" />
                            <span>RECORD // {item.index}</span>
                          </div>

                          {/* Job Title highlighted in Cyber Yellow (#FFD600) */}
                          <h3
                            style={{ fontFamily: 'var(--font-cyber)' }}
                            className="mt-2 text-xl font-bold tracking-[0.03em] text-[#FFD600] uppercase sm:text-2xl"
                          >
                            {item.role}
                          </h3>

                          {/* Company Name in Crisp White (#FFFFFF) */}
                          <div className="mt-1.5 flex items-center gap-2 text-base font-medium text-[#FFFFFF] sm:text-lg">
                            <Building2 className="h-4 w-4 shrink-0 text-[#FFD600]/80" aria-hidden="true" />
                            <span>{item.company}</span>
                          </div>
                        </div>

                        {/* Right Column: Important Dates in Cyber Yellow & Supporting Info in Soft Grey */}
                        <div className="flex flex-col sm:items-end">
                          <div className="inline-flex items-center gap-2 border border-[#FFD600]/35 bg-[#050505] px-3 py-1.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#FFD600] uppercase tabular-nums">
                            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#FFD600]" aria-hidden="true" />
                            <span>{item.period}</span>
                          </div>

                          <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#A3A3A3] sm:justify-end">
                            <span className="inline-flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-[#FFD600]/75" aria-hidden="true" />
                              <span>{item.duration}</span>
                            </span>
                            <span aria-hidden="true" className="text-[#333333]">
                              |
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5 text-[#FFD600]/75" aria-hidden="true" />
                              <span>{item.location}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Main Content Description in White (#FFFFFF) */}
                      <div className="mt-6">
                        <p className="text-base leading-[1.8] text-[#FFFFFF] sm:text-[17px]">
                          {item.description}
                        </p>
                      </div>

                      {/* Technologies & Focus Areas */}
                      <div className="mt-7 border-t border-[#333333] pt-5">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                          <div>
                            <span className="block font-mono text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3] uppercase">
                              TECHNOLOGIES &amp; FOCUS AREAS
                            </span>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {item.technologiesAndFocus.map((tag) => (
                                <span
                                  key={tag}
                                  className="inline-flex items-center gap-2 border border-[#333333] bg-[#050505] px-3 py-1.5 font-mono text-xs font-medium tracking-[0.06em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFD600] hover:text-[#FFD600]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 bg-[#FFD600]"
                                  />
                                  <span>{tag}</span>
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Optional Certificate Viewing Action (renders when certificateUrl is provided) */}
                          {item.certificateUrl && (
                            <button
                              type="button"
                              onClick={() => setActiveCertificate(item)}
                              className="inline-flex shrink-0 cursor-pointer items-center gap-2 self-start border border-[#FFD600] bg-[#050505] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#FFD600] uppercase transition-colors duration-200 hover:bg-[#FFD600] hover:text-[#050505] sm:self-end"
                            >
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>View Certificate</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Viewer Modal (if certificate PDF is configured) */}
      <AnimatePresence>
        {activeCertificate && activeCertificate.certificateUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/90 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCertificate.company} Experience Certificate`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCertificate(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative flex h-[82vh] w-full max-w-4xl flex-col overflow-hidden border border-[#FFD600]/50 bg-[#1A1A1A] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#333333] bg-[#050505] px-5 py-3.5">
                <div className="flex items-center gap-2.5 font-mono text-xs text-[#FFD600] uppercase">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{activeCertificate.company} — Experience Certificate</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeCertificate.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#333333] bg-[#1A1A1A] px-3 py-1.5 font-mono text-[11px] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#333333] bg-[#1A1A1A] text-[#FFFFFF] transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-[#050505]">
                <iframe
                  src={activeCertificate.certificateUrl}
                  title={`${activeCertificate.company} Certificate`}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
