import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Code2, Cpu, Layers, Lock, Target, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../config/portfolio';
import { EDITORIAL_EASE } from './Reveal';
import {
  ATSScreeningVisual,
  DocumentManagementVisual,
  WhatsAppPlatformVisual,
} from './ProjectVisuals';

export interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onInquire: () => void;
}

function renderVisualForProject(projectId: string) {
  if (projectId === 'whatsapp-marketing-platform') return <WhatsAppPlatformVisual />;
  if (projectId === 'document-management-system') return <DocumentManagementVisual />;
  return <ATSScreeningVisual />;
}

export function ProjectModal({
  project,
  onClose,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-[#050505]/92 p-3 backdrop-blur-md sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.985 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative my-3 w-full max-w-[1160px] overflow-hidden rounded-3xl border border-[#FFD600]/25 bg-[#090909] shadow-[0_30px_90px_rgba(0,0,0,0.92)]"
          >
            {/* Subtle top ambient yellow light line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD600]/75 to-transparent"
            />

            {/* Top Modal Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#FFD600]/18 bg-[#050505]/95 px-5 py-4 backdrop-blur-md sm:px-8">
              <div className="flex items-center gap-3 font-mono text-xs text-[#999999]">
                <span className="inline-flex h-6 items-center rounded-md border border-[#FFD600]/35 bg-[#111111] px-2 font-semibold text-[#FFD600] tabular-nums">
                  {project.number}
                </span>
                <span aria-hidden="true" className="text-[#FFD600]/35">
                  /
                </span>
                <span className="truncate tracking-[0.16em] text-[#FFFFFF] uppercase">
                  {project.category}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#FFD600]/25 bg-[#111111] text-[#FFFFFF] transition-colors duration-150 hover:border-[#FFD600] hover:bg-[#FFD600] hover:text-[#050505]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-10 p-5 sm:space-y-12 sm:p-8 lg:p-12">
              {/* Header & Technology Stack Badges */}
              <div className="max-w-4xl">
                <h2
                  id="case-study-title"
                  style={{ fontFamily: 'var(--font-cyber)' }}
                  className="text-[clamp(1.75rem,3.6vw,3.15rem)] leading-[1.08] font-bold tracking-[-0.02em] text-[#FFFFFF]"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-[1.65] text-[#999999] sm:text-lg">
                  {project.description}
                </p>

                {/* Technology Stack */}
                <div className="mt-6">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#999999] uppercase">
                    TECHNOLOGY STACK
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#FFD600]/25 bg-[#111111] px-3 py-1 font-mono text-[11px] font-medium tracking-[0.14em] text-[#FFD600] uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Application Preview (Replaceable Illustrative Architecture Preview) */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#FFD600] uppercase">
                    INTERACTIVE APPLICATION PREVIEW // ILLUSTRATIVE ARCHITECTURE MOCKUP
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#999999] uppercase">
                    USE TABS TO INSPECT MODULES
                  </span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#FFD600]/20 bg-[#050505]">
                  {renderVisualForProject(project.id)}
                </div>
              </div>

              {/* Project Overview & Problem Statement Split */}
              <div className="grid grid-cols-1 gap-6 border-t border-[#FFD600]/18 pt-9 lg:grid-cols-12 lg:gap-8">
                <div className="rounded-2xl border border-[#FFD600]/18 bg-[#111111] p-6 lg:col-span-6">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                      Project Overview
                    </p>
                  </div>
                  <p className="mt-3.5 text-sm leading-[1.8] text-[#FFFFFF]/90 sm:text-[15px]">
                    {project.overview}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FFD600]/18 bg-[#111111] p-6 lg:col-span-6">
                  <div className="flex items-center gap-2.5">
                    <Target className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                      Problem Statement
                    </p>
                  </div>
                  <p className="mt-3.5 text-sm leading-[1.8] text-[#999999] sm:text-[15px]">
                    {project.problemStatement}
                  </p>
                </div>
              </div>

              {/* Project Objectives & My Contributions */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Project Objectives */}
                <div className="rounded-2xl border border-[#FFD600]/18 bg-[#050505] p-6 lg:col-span-6">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                      Project Objectives
                    </p>
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {project.objectives.map((objective, idx) => (
                      <li key={idx} className="flex items-start gap-3.5">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-[#FFD600] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-sm leading-[1.7] text-[#999999]">{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* My Contributions */}
                <div className="rounded-2xl border border-[#FFD600]/18 bg-[#050505] p-6 lg:col-span-6">
                  <div className="flex items-center gap-2.5">
                    <Code2 className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                      My Contributions
                    </p>
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {project.contributions.map((contribution, idx) => (
                      <li key={idx} className="flex items-start gap-3.5">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-[#E6BD00] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="text-sm leading-[1.7] text-[#FFFFFF]/90">
                          {contribution}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technical Architecture */}
              <div className="rounded-2xl border border-[#FFD600]/18 bg-[#111111] p-6 sm:p-7">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-4 w-4 text-[#FFD600]" aria-hidden="true" />
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                    Technical Architecture
                  </p>
                </div>
                <p className="mt-3.5 text-sm leading-[1.82] text-[#FFFFFF]/90 sm:text-[15px]">
                  {project.architectureSummary}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#FFD600]/15 pt-5 md:grid-cols-3">
                  {project.engineeringFocus.map((point, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#FFD600]/15 bg-[#050505] p-4"
                    >
                      <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FFD600] uppercase">
                        ARCHITECTURAL PILLAR 0{idx + 1}
                      </span>
                      <p className="mt-2 text-xs leading-[1.68] text-[#999999]">{point}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Features */}
              <div className="border-t border-[#FFD600]/18 pt-9">
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#FFD600] uppercase">
                  Main Features &amp; Capabilities
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.keyFeatures.map((feature, idx) => (
                    <div
                      key={feature.title}
                      className="rounded-2xl border border-[#FFD600]/18 bg-[#111111] p-5 transition-colors duration-200 hover:border-[#FFD600]/45"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold text-[#FFD600] tabular-nums">
                          0{idx + 1}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]/65" />
                      </div>
                      <h3 className="mt-2.5 font-display text-sm font-semibold text-[#FFFFFF]">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-xs leading-[1.68] text-[#999999]">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Configurable Project Links / Availability Bar */}
              <div className="flex flex-col justify-between gap-5 border-t border-[#FFD600]/20 pt-8 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3 text-xs text-[#999999]">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#FFD600]" aria-hidden="true" />
                  <span>{project.availabilityNote}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFD600] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#050505] uppercase whitespace-nowrap transition-colors hover:bg-[#E6BD00]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFD600]/35 bg-[#111111] px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
                    >
                      <span>GitHub Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInquire();
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#FFD600] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#050505] uppercase whitespace-nowrap transition-colors hover:bg-[#E6BD00]"
                  >
                    <span>Inquire About Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export const ProjectCaseStudyModal = ProjectModal;

