import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  Bot,
  ExternalLink,
  FileCheck2,
  FolderKanban,
  Workflow,
  X,
} from 'lucide-react';
import { EDITORIAL_EASE } from './Reveal';

/* ==========================================================================
   CENTRALIZED EDITABLE REAL PROJECT DATA ARRAY
   ========================================================================== */

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  oneLineDescription: string;
  technologies: string[];
  imageUrl?: string;
  mockupVariant: 'nexus-saas' | 'docflow-app' | 'candidate-ai' | 'valence-lab' | 'netcon-enterprise' | 'bilomio-brand';
  placeholderOverview: string;
  placeholderObjective: string;
  placeholderFeatures: {
    title: string;
    detail: string;
  }[];
  galleryLabels: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export const COVERFLOW_PROJECTS: ProjectItem[] = [
  {
    id: 'whatsapp-marketing-platform',
    number: '01',
    title: 'WHATSAPP MARKETING PLATFORM',
    category: 'CAMPAIGN AUTOMATION & CLOUD API',
    oneLineDescription: 'A campaign management platform supporting template management, automated messaging, phone validation and dynamic contact grouping.',
    technologies: ['PYTHON', 'DJANGO', 'POSTGRESQL', 'WHATSAPP API', 'HTMX'],
    imageUrl: '/assets/aistudio/Screenshot_2026-12-02_152614_55464214.png',
    mockupVariant: 'nexus-saas',
    placeholderOverview:
      'Built a campaign platform supporting template management, automated messaging, phone validation, dynamic contact grouping, and opt-in/opt-out handling using Django ORM and PostgreSQL.',
    placeholderObjective:
      'Streamline customer engagement and campaign personalization through Meta WhatsApp Business Cloud API webhooks and automated dispatches.',
    placeholderFeatures: [
      {
        title: 'Template Management',
        detail: 'Centralized creation and approval tracking for WhatsApp business message templates.',
      },
      {
        title: 'Automated Messaging',
        detail: 'Scheduled and event-driven outreach pipelines eliminating manual dispatch overhead.',
      },
      {
        title: 'Dynamic Contact Grouping',
        detail: 'Audience segmentation and phone validation workflows.',
      },
      {
        title: 'Opt-In / Opt-Out Governance',
        detail: 'Compliance tracking ensuring recipient preferences are strictly respected.',
      },
    ],
    galleryLabels: [
      '01 // TEMPLATES MANAGEMENT CONSOLE',
      '02 // CAMPAIGN DISPATCH QUEUE',
      '03 // WEBHOOK SYNC LOGS',
    ],
  },
  {
    id: 'document-management-system',
    number: '02',
    title: 'DOCUMENT MANAGEMENT SYSTEM',
    category: 'SECURE REPOSITORY & WORKFLOWS',
    oneLineDescription: 'A secure document storage application featuring dynamic UI components, secure file validation and metadata management.',
    technologies: ['PYTHON', 'DJANGO', 'POSTGRESQL', 'HTMX', 'BOOTSTRAP'],
    imageUrl: '/assets/aistudio/Screenshot_2026-12-02_154722_b8a82e07.png',
    mockupVariant: 'docflow-app',
    placeholderOverview:
      'Created a document storage application featuring dynamic UI components, secure file validation, and metadata management backed by Django ORM and PostgreSQL.',
    placeholderObjective:
      'Enforce multi-stage file verification and provide structured CRUD workflows for organizational files.',
    placeholderFeatures: [
      {
        title: 'Secure File Validation',
        detail: 'Strict extension, MIME signature, and payload size verification before persistence.',
      },
      {
        title: 'Metadata Indexing',
        detail: 'Structured tagging, search attributes, and category management.',
      },
      {
        title: 'Hypermedia CRUD Workflows',
        detail: 'Fast dynamic HTMX interfaces for file administration.',
      },
    ],
    galleryLabels: [
      '01 // SECURE LOGIN & VAULT',
      '02 // FILE UPLOAD & VALIDATION GATE',
      '03 // METADATA CRUD RECORDS',
    ],
  },
  {
    id: 'ats-cv-screening-system',
    number: '03',
    title: 'ATS CV SCREENING & EVALUATION',
    category: 'AI RECRUITMENT INTELLIGENCE',
    oneLineDescription: 'An ATS system for multi-role CV screening, NLP-based entity extraction and Gemini AI candidate scoring.',
    technologies: ['PYTHON', 'DJANGO', 'FASTAPI', 'POSTGRESQL', 'GEMINI AI', 'NLP'],
    imageUrl: '/assets/aistudio/Screenshot_2026-12-02_152631_fbc5250f.png',
    mockupVariant: 'candidate-ai',
    placeholderOverview:
      'Developed an ATS system for multi-role CV screening, supporting multiple resumes, configurable job requirements, NLP-based extraction, and Gemini AI candidate scoring.',
    placeholderObjective:
      'Automate technical resume evaluation using decoupled FastAPI microservices and structured JSON LLM schemas.',
    placeholderFeatures: [
      {
        title: 'Resume Ingestion & Parsing',
        detail: 'Multi-format CV extraction and text normalization.',
      },
      {
        title: 'Skill Alignment Matrix',
        detail: 'Granular comparison against required technical competencies.',
      },
      {
        title: 'Gemini AI Rubric Evaluation',
        detail: 'Transparent candidate scoring breakdown and role recommendations.',
      },
    ],
    galleryLabels: [
      '01 // ATS CANDIDATE SCREENING TABLE',
      '02 // SKILL MATCH & SUITABLE ROLES',
      '03 // EVALUATION METRICS',
    ],
  },
  {
    id: 'valence-lab-digital-studio',
    number: '04',
    title: 'VALENCE LAB',
    category: 'DIGITAL SOLUTIONS STUDIO',
    oneLineDescription: 'Websites, software and digital solutions designed around modern business requirements.',
    technologies: ['HTML5', 'CSS3', 'JAVASCRIPT'],
    imageUrl: '/assets/aistudio/Screenshot_2026-12-02_152949_b0b0bab1.png',
    mockupVariant: 'valence-lab',
    placeholderOverview:
      'A professional digital solutions studio platform engineered to showcase software capabilities, services, and client applications.',
    placeholderObjective:
      'Deliver high-performance web applications and robust backend services with polished user experiences.',
    placeholderFeatures: [
      {
        title: 'Modern Digital Solutions',
        detail: 'Custom web architecture and backend services.',
      },
      {
        title: 'Responsive Portfolio & Studio',
        detail: 'Optimized interactive client portals.',
      },
    ],
    galleryLabels: [
      '01 // STUDIO HERO INTERFACE',
      '02 // SERVICES & DIGITAL CAPABILITIES',
    ],
    demoUrl: 'https://www.valencelab.in/',
  },
  {
    id: 'netcon-enterprise-platform',
    number: '05',
    title: 'NETCON ENTERPRISE',
    category: 'ENTERPRISE INFRASTRUCTURE & CABLES',
    oneLineDescription: 'Global leader in manufacturing excellence, reliable UPS systems, network cables and access control solutions.',
    technologies: ['REACT', 'JAVASCRIPT', 'CSS3'],
    imageUrl: '/assets/aistudio/Screenshot_2026-12-02_152734_ca2e00ea.png',
    mockupVariant: 'netcon-enterprise',
    placeholderOverview:
      'An enterprise platform built for industrial manufacturing and infrastructure solutions, featuring robust backend data management and high-availability architecture.',
    placeholderObjective:
      'Provide structured digital management for enterprise data centers, UPS power systems, and specialized cabling.',
    placeholderFeatures: [
      {
        title: 'Enterprise Data Center Solutions',
        detail: 'High-availability infrastructure tracking.',
      },
      {
        title: 'Reliable UPS & Cabling Systems',
        detail: 'Detailed product and specification catalogs.',
      },
    ],
    galleryLabels: [
      '01 // ENTERPRISE HERO INTERFACE',
      '02 // DATA CENTER SOLUTIONS',
    ],
    demoUrl: 'https://netconenterprise.com/',
  },
  {
    id: 'bilomio-brand-platform',
    number: '06',
    title: 'BILOMIO',
    category: 'ARTISANAL BRAND & PRODUCT PLATFORM',
    oneLineDescription:
      'Bilomio is a multipurpose brand built around creativity, quality, purpose and meaningful experiences, showcasing signature creations.',
    technologies: ['HTML5', 'CSS3', 'JAVASCRIPT'],
    imageUrl: '/assets/aistudio/Screenshot_2026-12-05_154837_482a6ed4.png',
    mockupVariant: 'bilomio-brand',
    placeholderOverview:
      'A modern brand and product showcase platform crafted for Bilomio, highlighting artisanal chocolate brownies sweetened with raw cold-extracted honey.',
    placeholderObjective:
      'Deliver a warm, high-converting storytelling and product ordering experience with responsive interactive product highlights.',
    placeholderFeatures: [
      {
        title: 'Signature Product Showcase',
        detail: 'Interactive presentation for artisanal honey brownies and dates chocolate creations.',
      },
      {
        title: 'Purpose-Driven Brand Experience',
        detail: 'Clean editorial layout emphasizing ingredient transparency and direct ordering workflows.',
      },
    ],
    galleryLabels: [
      '01 // SIGNATURE CREATION HERO',
      '02 // ARTISANAL PRODUCT SHOWCASE',
    ],
    demoUrl: 'https://bilomio.netlify.app/',
  },
];

/* ==========================================================================
   ILLUSTRATIVE UI MOCKUPS / REAL SCREENSHOT PREVIEWS
   ========================================================================== */

interface DashboardMockupProps {
  project: ProjectItem;
  slideIndex?: number;
}

function IllustrativeDashboardMockup({ project, slideIndex = 0 }: DashboardMockupProps) {
  if (project.imageUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#080808]">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0A0A0A] p-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="font-mono text-[9px] text-[#FFD600] uppercase">{project.title}</span>
        <span className="font-mono text-[8px] text-[#999999]">PREVIEW 0{slideIndex + 1}</span>
      </div>
      <div className="my-auto text-center font-mono text-xs text-[#999999]">
        {project.category}
      </div>
    </div>
  );
}

/* ==========================================================================
   PROJECT DETAIL MODAL
   ========================================================================== */

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!project) return;
    setActiveSlide(0);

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
          key="coverflow-project-detail-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#050505]/92 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-[840px] overflow-hidden rounded-2xl border border-[#FFD600]/30 bg-[#101010] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#050505] px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="rounded border border-[#FFD600]/45 bg-[#101010] px-2 py-0.5 font-bold text-[#FFD600]">
                  {project.number}
                </span>
                <span className="text-[#FFD600] uppercase tracking-wider">{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#101010] text-[#FFFFFF] hover:border-[#FFD600] hover:text-[#FFD600]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <h2
                  style={{ fontFamily: 'var(--font-cyber)' }}
                  className="text-2xl font-extrabold tracking-[0.03em] text-[#FFFFFF] uppercase sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-[#999999]">{project.oneLineDescription}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-white/15 bg-[#050505] px-2.5 py-1 font-mono text-[10px] text-[#FFD600]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Mockup Preview Switcher */}
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#999999]">
                  <span>SCREENSHOT PREVIEWS</span>
                  <div className="flex gap-1">
                    {project.galleryLabels.map((lbl, idx) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`cursor-pointer rounded px-2 py-0.5 ${
                          activeSlide === idx
                            ? 'bg-[#FFD600] text-[#050505] font-bold'
                            : 'bg-[#050505] text-[#999999] border border-white/10'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#050505]">
                  <IllustrativeDashboardMockup project={project} slideIndex={activeSlide} />
                </div>
                <p className="font-mono text-[10px] text-[#FFD600]">{project.galleryLabels[activeSlide]}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-[#050505] p-4">
                  <h4 className="font-mono text-xs text-[#FFD600] uppercase">Overview</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#999999]">{project.placeholderOverview}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#050505] p-4">
                  <h4 className="font-mono text-xs text-[#FFD600] uppercase">Objective</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#999999]">{project.placeholderObjective}</p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="font-mono text-xs text-[#FFD600] uppercase mb-3">Key Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.placeholderFeatures.map((feat) => (
                    <div key={feat.title} className="rounded-lg border border-white/10 bg-[#050505] p-3">
                      <p className="font-display text-sm font-medium text-[#FFFFFF]">{feat.title}</p>
                      <p className="mt-1 text-xs text-[#999999]">{feat.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {project.demoUrl && (
                <div className="pt-4 border-t border-white/10 flex justify-end">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FFD600] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#050505] uppercase hover:bg-[#E6BD00]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Visit Live Site</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ==========================================================================
   MOBILE STACKED STICKY CARD WRAPPER (PRESERVES 100% IDENTICAL CARD UI)
   ========================================================================== */

interface MobileStickyProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  isCardActive: boolean;
  scrollProgress: MotionValue<number>;
  onSelect: (project: ProjectItem) => void;
}

function MobileStickyProjectCard({
  project,
  index,
  total,
  isCardActive,
  scrollProgress,
  onSelect,
}: MobileStickyProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const scaleStart = index / total;
  const targetScale = Math.max(0.88, 1 - (total - 1 - index) * 0.03);

  const stickyScale = useTransform(
    scrollProgress,
    [scaleStart, 1],
    [1, prefersReducedMotion ? 1 : targetScale]
  );

  return (
    <div
      className="sticky pb-6 last:pb-0"
      style={{
        top: `${76 + index * 12}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={{
          scale: stickyScale,
          transformOrigin: 'top center',
        }}
        onClick={() => onSelect(project)}
        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#101010] p-6 cursor-pointer shadow-xl transition-colors duration-300 will-change-transform ${
          isCardActive
            ? 'border-[#FFD600] shadow-[0_20px_50px_rgba(255,214,0,0.22)]'
            : 'border-white/10'
        }`}
      >
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="inline-flex h-6 items-center rounded border border-white/15 bg-[#050505] px-2.5 font-mono text-xs font-bold text-[#FFD600] tabular-nums">
              {project.number}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080808]">
            <IllustrativeDashboardMockup project={project} />
          </div>

          <div className="mt-5">
            <h3
              style={{ fontFamily: 'var(--font-cyber)' }}
              className="text-xl font-bold tracking-[0.03em] text-[#FFFFFF] uppercase"
            >
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#FFD600] uppercase tracking-wider">
              {project.category}
            </p>
            <p className="mt-2.5 text-xs sm:text-sm leading-[1.65] text-[#999999]">
              {project.oneLineDescription}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/10 bg-[#050505] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-[#999999]"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.article>
    </div>
  );
}

/* ==========================================================================
   MAIN EXPORT: Projects (3D COVERFLOW ON DESKTOP/TABLET,
   CINEMATIC STACKED VERTICAL SCROLL WITH PROGRESS LINE ON MOBILE)
   ========================================================================== */

export interface ProjectsProps {
  onInquire?: () => void;
}

export function Projects(_props: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 35,
    restDelta: 0.001,
  });

  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileContainerRef,
    offset: ['start start', 'end end'],
  });

  const smoothMobileProgress = useSpring(mobileScrollProgress, {
    stiffness: 160,
    damping: 32,
    restDelta: 0.001,
  });

  // Track active coverflow index on desktop (synchronized with center card offset)
  useEffect(() => {
    const unsubscribe = smoothProgress.on('change', (latest) => {
      const idx = Math.min(
        COVERFLOW_PROJECTS.length - 1,
        Math.max(0, Math.round(latest * (COVERFLOW_PROJECTS.length - 1)))
      );
      setActiveIndex(idx);
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Track active mobile card index on scroll for stacked sticky cards
  useEffect(() => {
    const handleScroll = () => {
      if (!mobileContainerRef.current) return;
      const cards = mobileContainerRef.current.querySelectorAll('article');
      let frontmostIdx = 0;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.52) {
          frontmostIdx = idx;
        }
      });
      setMobileActiveIndex(frontmostIdx);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="works"
      ref={containerRef}
      className="relative border-t border-white/10 bg-[#050505] py-20 sm:py-28 md:h-[400vh] md:py-0"
    >
      {/* Sticky Full-Viewport Container for Desktop & Tablet (prevents bottom clipping) */}
      <div className="hidden md:flex md:sticky md:top-0 md:h-dvh w-full flex-col justify-center overflow-hidden">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col justify-center px-6 py-6 lg:px-10">
          
          {/* Section Heading & Progress Indicators */}
          <div className="flex items-end justify-between gap-6 mb-6 lg:mb-8">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
                  03 / SELECTED WORKS
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
                style={{ fontFamily: 'var(--font-cyber)' }}
                className="mt-2.5 text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.06] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase"
              >
                THINGS I&apos;VE <span className="text-[#FFD600]">BUILT.</span>
              </motion.h2>
            </div>

            {/* Project Progress Indicators (01 02 03 04 05 06) */}
            <div className="flex items-center gap-4 font-mono text-xs tracking-[0.2em]">
              {COVERFLOW_PROJECTS.map((p, idx) => (
                <span
                  key={p.id}
                  className={`transition-all duration-300 tabular-nums ${
                    activeIndex === idx
                      ? 'text-[#FFD600] font-bold text-sm scale-125'
                      : 'text-[#999999]/40'
                  }`}
                >
                  {p.number}
                </span>
              ))}
            </div>
          </div>

          {/* Premium 3D Spotlight Project Gallery (Desktop & Tablet) */}
          <div className="relative flex w-full items-center justify-center h-[455px] lg:h-[480px] perspective-[1600px]">
            {COVERFLOW_PROJECTS.map((project, idx) => {
              const relativeOffset = useTransform(smoothProgress, (val) => {
                const currentPos = val * (COVERFLOW_PROJECTS.length - 1);
                return idx - currentPos;
              });

              const x = useTransform(
                relativeOffset,
                [-3, -2, -1, 0, 1, 2, 3],
                ['-195%', '-132%', '-66%', '0%', '66%', '132%', '195%']
              );
              const scale = useTransform(
                relativeOffset,
                [-2, -1, 0, 1, 2],
                [0.68, 0.8, 1, 0.8, 0.68]
              );
              const rotateY = useTransform(
                relativeOffset,
                [-2, -1, 0, 1, 2],
                [22, 14, 0, -14, -22]
              );
              // Fade out cards beyond immediate neighbors so inactive cards never stack or ghost
              const opacity = useTransform(
                relativeOffset,
                [-1.4, -1, 0, 1, 1.4],
                [0, 0.58, 1, 0.58, 0]
              );
              const zIndex = useTransform(
                relativeOffset,
                [-2, -1, 0, 1, 2],
                [1, 10, 40, 10, 1]
              );

              const isActive = activeIndex === idx;
              const isVisibleNeighbor = Math.abs(idx - activeIndex) <= 1;

              return (
                <motion.div
                  key={project.id}
                  style={{
                    x,
                    scale,
                    rotateY,
                    opacity,
                    zIndex,
                    pointerEvents: isVisibleNeighbor ? 'auto' : 'none',
                  }}
                  className="absolute top-1/2 -translate-y-1/2 w-[400px] lg:w-[540px] cursor-pointer will-change-transform"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Subtle Yellow Ambient Lighting behind Active Center Card */}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="absolute -inset-5 bg-[#FFD600]/12 blur-2xl rounded-[2rem] pointer-events-none -z-10"
                    />
                  )}

                  <div
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#101010] p-5 lg:p-6 text-left transition-colors duration-300 h-[440px] lg:h-[465px] ${
                      isActive
                        ? 'border-[#FFD600] shadow-[0_22px_60px_rgba(255,214,0,0.26)]'
                        : 'border-white/10 shadow-[0_12px_35px_rgba(0,0,0,0.85)]'
                    }`}
                  >
                    {isActive && (
                      <>
                        <span aria-hidden="true" className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#FFD600]" />
                        <span aria-hidden="true" className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#FFD600]" />
                        <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#FFD600]" />
                        <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[#FFD600]" />
                      </>
                    )}

                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="inline-flex h-6 items-center rounded border border-white/15 bg-[#050505] px-2.5 font-mono text-xs font-bold text-[#FFD600] tabular-nums">
                          {project.number}
                        </span>
                      </div>

                      <div className="relative h-[185px] lg:h-[210px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080808]">
                        <IllustrativeDashboardMockup project={project} />
                      </div>

                      <div className="mt-4">
                        <h3
                          style={{ fontFamily: 'var(--font-cyber)' }}
                          className="text-lg lg:text-xl font-bold tracking-[0.03em] text-[#FFFFFF] uppercase truncate"
                        >
                          {project.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-[11px] lg:text-xs text-[#FFD600] uppercase tracking-wider truncate">
                          {project.category}
                        </p>
                        <p className="mt-2 text-xs sm:text-[13px] leading-[1.6] text-[#999999] line-clamp-2">
                          {project.oneLineDescription}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-3">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-[#050505] px-2.5 py-1 font-mono text-[9.5px] font-medium tracking-[0.1em] text-[#999999]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE: Cinematic Stacked Vertical Scroll with Slim Progress Line (below 768px) */}
      <div className="flex md:hidden mx-auto max-w-[1280px] px-4 sm:px-6">
        
        {/* Slim Vertical Progress Indicator Sidebar */}
        <div className="relative mr-4 sm:mr-6 flex flex-col items-center pt-2">
          <div className="sticky top-28 flex flex-col items-center h-[320px] justify-between">
            <span className="font-mono text-[10px] font-bold text-[#FFD600] tabular-nums">
              0{mobileActiveIndex + 1}
            </span>
            <div className="relative h-full w-[2px] bg-white/10 my-3 rounded-full overflow-hidden">
              <motion.div
                className="absolute top-0 inset-x-0 bg-[#FFD600] rounded-full"
                animate={{
                  height: `${((mobileActiveIndex + 1) / COVERFLOW_PROJECTS.length) * 100}%`,
                }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              />
            </div>
            <span className="font-mono text-[10px] text-[#999999] tabular-nums">
              0{COVERFLOW_PROJECTS.length}
            </span>
          </div>
        </div>

        {/* Stacked Sticky Vertical Project Cards */}
        <div ref={mobileContainerRef} className="relative flex-1">
          
          {/* Section Heading for Mobile */}
          <div className="mb-8 pt-2">
            <span className="font-mono text-xs tracking-[0.2em] text-[#FFD600] tabular-nums">
              03 / SELECTED WORKS
            </span>
            <h2
              style={{ fontFamily: 'var(--font-cyber)' }}
              className="mt-3 text-[clamp(2.1rem,8vw,3.0rem)] leading-[1.06] font-extrabold tracking-[0.02em] text-[#FFFFFF] uppercase"
            >
              THINGS I&apos;VE <span className="text-[#FFD600]">BUILT.</span>
            </h2>
          </div>

          <div className="relative space-y-6">
            {COVERFLOW_PROJECTS.map((project, index) => (
              <MobileStickyProjectCard
                key={project.id}
                project={project}
                index={index}
                total={COVERFLOW_PROJECTS.length}
                isCardActive={mobileActiveIndex === index}
                scrollProgress={smoothMobileProgress}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
