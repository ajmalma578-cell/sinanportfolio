import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCheck,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  MessageSquare,
  Server,
  Terminal,
  Webhook,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { EDITORIAL_EASE } from './Reveal';

/* ==========================================================================
   EXACT 22 UNIQUE TECHNOLOGIES ACROSS 6 CATEGORIES (NO DUPLICATES)
   ========================================================================== */

export interface SkillEntry {
  id: string;
  name: string;
  category:
    | 'PROGRAMMING'
    | 'BACKEND'
    | 'FRONTEND'
    | 'DATABASE'
    | 'APIs & INTEGRATIONS'
    | 'SECURITY & TOOLS';
  description: string;
  icon: LucideIcon;
  index: number;
  /** Scroll progress (0.04..0.42) when this card begins emerging from the core */
  emergeAt: number;
  /** 3D orbital path parameters around the central energy core */
  orbitPlaneIndex: number;
  baseTheta: number;
  orbitRx: number;
  orbitRy: number;
  orbitRz: number;
  planeTiltX: number;
  planeTiltZ: number;
}

export interface SkillCategoryBlock {
  title: SkillEntry['category'];
  code: string;
  /** Desktop 12-column span so categories with 2, 3, 4, 5, or 6 cards form balanced single-row strips */
  desktopColSpan: string;
  /** Inner grid columns for the cards inside this category block */
  innerGridCols: string;
  skills: SkillEntry[];
}

const RAW_SKILL_GROUPS: {
  title: SkillEntry['category'];
  code: string;
  /** Responsive 12-column span across mobile, tablet, and desktop */
  gridColSpan: string;
  /** Responsive inner grid columns for the cards inside this category block */
  innerGridCols: string;
  items: { name: string; description: string; icon: LucideIcon }[];
}[] = [
  {
    title: 'PROGRAMMING',
    code: '01',
    gridColSpan: 'col-span-12 sm:col-span-6 lg:col-span-4',
    innerGridCols: 'grid-cols-3',
    items: [
      {
        name: 'Python',
        description:
          'Core backend language for web architectures, REST APIs, automation systems, and AI workflows.',
        icon: Cpu,
      },
      {
        name: 'SQL',
        description:
          'Relational query language for schema design, complex joins, indexing, and transactional integrity.',
        icon: Database,
      },
      {
        name: 'JavaScript',
        description:
          'ES6+ language powering asynchronous client interactions, dynamic DOM state, and browser APIs.',
        icon: Braces,
      },
    ],
  },
  {
    title: 'BACKEND',
    code: '02',
    gridColSpan: 'col-span-8 sm:col-span-6 lg:col-span-5',
    innerGridCols: 'grid-cols-2 lg:grid-cols-4',
    items: [
      {
        name: 'Django',
        description:
          'Production Python web framework for modular server architecture, security, and business logic.',
        icon: Server,
      },
      {
        name: 'Django REST Framework',
        description:
          'Structured API toolkit providing serializers, viewsets, and authentication policies.',
        icon: Layers,
      },
      {
        name: 'Django ORM',
        description:
          'Relational object mapping for optimized querysets, schema migrations, and data integrity.',
        icon: Database,
      },
      {
        name: 'FastAPI',
        description:
          'High-performance asynchronous Python microservice framework with typed Pydantic schemas.',
        icon: Zap,
      },
    ],
  },
  {
    title: 'DATABASE',
    code: '03',
    gridColSpan: 'col-span-4 sm:col-span-4 lg:col-span-3',
    innerGridCols: 'grid-cols-1 sm:grid-cols-2',
    items: [
      {
        name: 'PostgreSQL',
        description:
          'Enterprise relational database delivering ACID compliance, indexing, and scalable storage.',
        icon: Database,
      },
      {
        name: 'SQLite',
        description:
          'Lightweight self-contained relational engine for local development and embedded persistence.',
        icon: Server,
      },
    ],
  },
  {
    title: 'FRONTEND',
    code: '04',
    gridColSpan: 'col-span-12 sm:col-span-8 lg:col-span-7',
    innerGridCols: 'grid-cols-3 sm:grid-cols-5',
    items: [
      {
        name: 'HTML5',
        description:
          'Semantic document structure and accessible markup for modern web applications.',
        icon: FileCode2,
      },
      {
        name: 'CSS3',
        description:
          'Responsive grid and flexbox layouts, custom variables, and fluid visual styling.',
        icon: LayoutGrid,
      },
      {
        name: 'HTMX',
        description:
          'Hypermedia-driven dynamic server interactions and partial DOM updates directly from HTML.',
        icon: Workflow,
      },
      {
        name: 'Bootstrap',
        description:
          'Responsive UI framework for rapid grid scaffolding and consistent cross-device components.',
        icon: Layers,
      },
      {
        name: 'Jinja2',
        description:
          'Expressive server-side templating engine for dynamic HTML rendering and layout inheritance.',
        icon: Code2,
      },
    ],
  },
  {
    title: 'APIs & INTEGRATIONS',
    code: '05',
    gridColSpan: 'col-span-12 sm:col-span-12 lg:col-span-5',
    innerGridCols: 'grid-cols-3',
    items: [
      {
        name: 'REST APIs',
        description:
          'Predictable HTTP endpoints, clean JSON contracts, and standardized status semantics.',
        icon: Webhook,
      },
      {
        name: 'WhatsApp Business Cloud API',
        description:
          'Direct Meta Cloud API integration for automated campaigns, templates, and webhook events.',
        icon: MessageSquare,
      },
      {
        name: 'Third-Party APIs',
        description:
          'External service integration, webhook event ingestion, and authenticated API pipelines.',
        icon: Globe,
      },
    ],
  },
  {
    title: 'SECURITY & TOOLS',
    code: '06',
    gridColSpan: 'col-span-12',
    innerGridCols: 'grid-cols-3 sm:grid-cols-6',
    items: [
      {
        name: 'Authentication',
        description:
          'Identity verification, session lifecycle management, and secure token authentication.',
        icon: KeyRound,
      },
      {
        name: 'Authorization',
        description:
          'Role-based access control (RBAC), permission guards, and protected resource policies.',
        icon: Lock,
      },
      {
        name: 'File Validation',
        description:
          'Strict server-side verification of file extensions, MIME signatures, and upload limits.',
        icon: FileCheck,
      },
      {
        name: 'Git',
        description:
          'Distributed version control for branching workflows, code history, and release collaboration.',
        icon: GitBranch,
      },
      {
        name: 'Linux',
        description:
          'CLI environment fluency, shell automation, and production server administration.',
        icon: Terminal,
      },
      {
        name: 'VS Code',
        description:
          'Primary engineering editor configured with Python debugging, linting, and Git integration.',
        icon: Code2,
      },
    ],
  },
];

const TOTAL_SKILLS = 22;

let globalSkillCounter = 0;
export const SKILL_CATEGORIES_DATA: SkillCategoryBlock[] = RAW_SKILL_GROUPS.map((group) => ({
  title: group.title,
  code: group.code,
  desktopColSpan: group.gridColSpan,
  innerGridCols: group.innerGridCols,
  skills: group.items.map((item) => {
    const idx = globalSkillCounter++;
    const emergeAt = 0.04 + (idx / TOTAL_SKILLS) * 0.36;

    const orbitPlaneIndex = idx % 3;
    const baseTheta = (idx / TOTAL_SKILLS) * Math.PI * 2;
    const orbitRx = orbitPlaneIndex === 0 ? 350 : orbitPlaneIndex === 1 ? 275 : 315;
    const orbitRy = orbitPlaneIndex === 0 ? 125 : orbitPlaneIndex === 1 ? 165 : 105;
    const orbitRz = orbitPlaneIndex === 0 ? 225 : orbitPlaneIndex === 1 ? 185 : 245;
    const planeTiltX = orbitPlaneIndex === 0 ? 0.25 : orbitPlaneIndex === 1 ? -0.32 : 0.14;
    const planeTiltZ = orbitPlaneIndex === 0 ? 0.18 : orbitPlaneIndex === 1 ? -0.24 : 0.36;

    return {
      id: `skill-${idx}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: item.name,
      category: group.title,
      description: item.description,
      icon: item.icon,
      index: idx,
      emergeAt,
      orbitPlaneIndex,
      baseTheta,
      orbitRx,
      orbitRy,
      orbitRz,
      planeTiltX,
      planeTiltZ,
    };
  }),
}));

export const ALL_SKILLS_FLAT: SkillEntry[] = SKILL_CATEGORIES_DATA.flatMap((c) => c.skills);

/* ==========================================================================
   PRESERVED PARTICLE SYSTEM & CENTRAL YELLOW ENERGY CORE CANVAS
   ========================================================================== */

interface Particle {
  theta: number;
  phi: number;
  coreRadius: number;
  baseSize: number;
  alpha: number;
  isGold: boolean;
  phaseOffset: number;
}

interface ParticleCoreCanvasProps {
  scrollProgress: MotionValue<number>;
}

function ParticleCoreCanvas({ scrollProgress }: ParticleCoreCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollProgress, 'change', (latest) => {
    progressRef.current = latest;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isCancelled = false;
    let rafId = 0;

    const isSmallScreen = window.innerWidth < 768;
    const particleCount = isSmallScreen ? 150 : 220;

    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;

      return {
        theta,
        phi,
        coreRadius: 0.84 + (i % 5) * 0.05,
        baseSize: 1.3 + (i % 3) * 0.6,
        alpha: 0.45 + (i % 5) * 0.11,
        isGold: i % 3 === 0,
        phaseOffset: i * 0.43,
      };
    });

    const updateCanvasSize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(280, rect.width * dpr);
      canvas.height = Math.max(200, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const render = (now: number) => {
      if (isCancelled || !canvas) return;

      const rect = canvas.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const cx = W * 0.5;
      const cy = H * 0.52;
      const sphereScale = Math.min(W, H) * (W < 640 ? 0.27 : 0.23);

      ctx.clearRect(0, 0, W, H);

      const pVal = progressRef.current;
      const ambientRot = now * 0.00035;
      const scrollRot = pVal * Math.PI * 2.4;
      const rotAngle = ambientRot + scrollRot;

      const coreVisibility =
        pVal < 0.68 ? 1 : Math.max(0.16, 1 - ((pVal - 0.68) / 0.32) * 0.84);

      // 1. Central yellow glowing energy point & soft radial aura
      const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, sphereScale * 1.45);
      grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * coreVisibility})`);
      grad.addColorStop(0.1, `rgba(255, 214, 0, ${0.52 * coreVisibility})`);
      grad.addColorStop(0.45, `rgba(230, 189, 0, ${0.14 * coreVisibility})`);
      grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereScale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 214, 0, ${0.95 * coreVisibility})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // 2. Rotating geometric wireframe orbital rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotAngle * 0.65);
      ctx.strokeStyle = `rgba(255, 214, 0, ${0.26 * coreVisibility})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, sphereScale * 1.05, sphereScale * 0.44, 0.32, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-rotAngle * 1.25);
      ctx.strokeStyle = `rgba(230, 189, 0, ${0.2 * coreVisibility})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, sphereScale * 0.88, sphereScale * 0.36, -0.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Project 3D particle cloud positions
      const screenPositions: { x: number; y: number; z: number; alpha: number }[] = [];
      const orbitExpansion =
        pVal < 0.2
          ? 1 + (pVal / 0.2) * 0.12
          : pVal < 0.7
            ? 1.12 + Math.sin(((pVal - 0.2) / 0.5) * Math.PI) * 0.35
            : 1.12 - ((pVal - 0.7) / 0.3) * 0.25;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const r = sphereScale * pt.coreRadius * orbitExpansion;
        const thetaRot = pt.theta + rotAngle;
        const spX = r * Math.sin(pt.phi) * Math.cos(thetaRot);
        const spY = r * Math.cos(pt.phi);
        const spZ = Math.sin(pt.phi) * Math.sin(thetaRot);

        const floatX = Math.sin(now * 0.0018 + pt.phaseOffset) * 3.5;
        const floatY = Math.cos(now * 0.0016 + pt.phaseOffset) * 3.5;

        const x = cx + spX + floatX;
        const y = cy + spY + floatY;
        const depthFactor = 0.5 + (spZ + 1) * 0.38;

        screenPositions.push({
          x,
          y,
          z: spZ,
          alpha: pt.alpha * depthFactor * coreVisibility,
        });
      }

      // 4. Fine connecting lines between nearby particles
      ctx.strokeStyle = `rgba(255, 214, 0, ${0.15 * coreVisibility})`;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      const maxDistSq = (sphereScale * 0.46) ** 2;

      for (let i = 0; i < screenPositions.length; i += 2) {
        const a = screenPositions[i];
        for (let j = i + 1; j < Math.min(screenPositions.length, i + 12); j++) {
          const b = screenPositions[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (dx * dx + dy * dy < maxDistSq) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.stroke();

      // 5. Render glowing yellow particles
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const pos = screenPositions[i];
        const size = pt.baseSize * (0.75 + (pos.z + 1) * 0.28);

        ctx.fillStyle = pt.isGold
          ? `rgba(230, 189, 0, ${pos.alpha})`
          : `rgba(255, 214, 0, ${pos.alpha})`;

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      isCancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/* ==========================================================================
   SCROLL-DRIVEN 3D ORBITAL SKILL CARD (MOBILE, TABLET & DESKTOP)
   ========================================================================== */

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface Scroll3DSkillCardProps {
  skill: SkillEntry;
  scrollProgress: MotionValue<number>;
  stageRef: React.RefObject<HTMLDivElement | null>;
}

function Scroll3DSkillCard({
  skill,
  scrollProgress,
  stageRef,
}: Scroll3DSkillCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const slotAnchorRef = useRef<HTMLDivElement | null>(null);
  const offsetToCenterRef = useRef<{
    dx: number;
    dy: number;
    orbitScaleX: number;
    orbitScaleY: number;
    orbitScaleZ: number;
  }>({
    dx: 0,
    dy: 0,
    orbitScaleX: 1,
    orbitScaleY: 1,
    orbitScaleZ: 1,
  });
  const [hovered, setHovered] = useState(false);
  const Icon = skill.icon;

  useEffect(() => {
    const measureOffset = () => {
      const stageEl = stageRef.current;
      const slotEl = slotAnchorRef.current;
      if (!stageEl || !slotEl) return;

      const stageRect = stageEl.getBoundingClientRect();
      const slotRect = slotEl.getBoundingClientRect();

      const stageCenterX = stageRect.left + stageRect.width * 0.5;
      const stageCenterY = stageRect.top + stageRect.height * 0.5;
      const slotCenterX = slotRect.left + slotRect.width * 0.5;
      const slotCenterY = slotRect.top + slotRect.height * 0.5;

      // Dynamically scale 3D orbital radii so cards orbit cleanly inside mobile, tablet, or desktop screens
      const orbitScaleX = Math.max(0.34, Math.min(1, (stageRect.width - 40) / 760));
      const orbitScaleY = Math.max(0.75, Math.min(1.1, stageRect.height / 520));
      const orbitScaleZ = Math.max(0.45, Math.min(1, stageRect.width / 820));

      offsetToCenterRef.current = {
        dx: stageCenterX - slotCenterX,
        dy: stageCenterY - slotCenterY,
        orbitScaleX,
        orbitScaleY,
        orbitScaleZ,
      };
    };

    measureOffset();
    window.addEventListener('resize', measureOffset);
    return () => window.removeEventListener('resize', measureOffset);
  }, [stageRef]);

  const compute3DState = (p: number) => {
    if (prefersReducedMotion) {
      return {
        x: 0,
        y: 0,
        z: 0,
        rotX: 0,
        rotY: 0,
        rotZ: 0,
        scale: 1,
        opacity: 1,
      };
    }

    const emergeSpan = 0.14;
    const emergeT = smoothstep(skill.emergeAt, skill.emergeAt + emergeSpan, p);

    const settleStart = 0.64 + (skill.index / TOTAL_SKILLS) * 0.06;
    const settleEnd = Math.min(0.89, settleStart + 0.19);
    const settleT = smoothstep(settleStart, settleEnd, p);

    const orbitDirection = skill.orbitPlaneIndex === 1 ? -1 : 1;
    const orbitTurnRadians = p * Math.PI * 2.35 * orbitDirection;
    const theta = skill.baseTheta + orbitTurnRadians;

    const radiusGrowth = emergeT;
    const { dx, dy, orbitScaleX, orbitScaleY, orbitScaleZ } = offsetToCenterRef.current;

    const rawOrbitX = Math.cos(theta) * skill.orbitRx * orbitScaleX * radiusGrowth;
    const rawOrbitY = Math.sin(theta) * skill.orbitRy * orbitScaleY * radiusGrowth;
    const rawOrbitZ = Math.sin(theta) * skill.orbitRz * orbitScaleZ * radiusGrowth;

    const tiltedOrbitX =
      rawOrbitX * Math.cos(skill.planeTiltZ) - rawOrbitY * Math.sin(skill.planeTiltZ);
    const tiltedOrbitY =
      rawOrbitX * Math.sin(skill.planeTiltZ) +
      rawOrbitY * Math.cos(skill.planeTiltZ) +
      rawOrbitZ * Math.sin(skill.planeTiltX);
    const orbitZ = rawOrbitZ * Math.cos(skill.planeTiltX);

    const coreCenteredX = dx + tiltedOrbitX;
    const coreCenteredY = dy + tiltedOrbitY;

    const x = coreCenteredX * (1 - settleT);
    const y = coreCenteredY * (1 - settleT);
    const z = orbitZ * (1 - settleT);

    const rotDamp = (1 - settleT) * emergeT;
    const rotX = (Math.cos(theta) * 28 + skill.planeTiltX * 45) * rotDamp;
    const rotY = -Math.sin(theta) * 42 * rotDamp;
    const rotZ = (Math.sin(theta * 0.5) * 16 + skill.planeTiltZ * 25) * rotDamp;

    const maxDepthRef = 250 * orbitScaleZ;
    const normalizedDepth = orbitZ / Math.max(80, maxDepthRef);
    const orbitScale = Math.max(0.55, (0.3 + 0.7 * emergeT) * (1 + normalizedDepth * 0.24));
    const scale = orbitScale * (1 - settleT) + 1 * settleT;

    const orbitOpacity = emergeT * Math.max(0.38, Math.min(1, 0.8 + normalizedDepth * 0.3));
    const opacity = orbitOpacity * (1 - settleT) + 1 * settleT;

    return { x, y, z, rotX, rotY, rotZ, scale, opacity };
  };

  const translateX = useTransform(scrollProgress, (p) => compute3DState(p).x);
  const translateY = useTransform(scrollProgress, (p) => compute3DState(p).y);
  const translateZ = useTransform(scrollProgress, (p) => compute3DState(p).z);
  const rotateX = useTransform(scrollProgress, (p) => compute3DState(p).rotX);
  const rotateY = useTransform(scrollProgress, (p) => compute3DState(p).rotY);
  const rotateZ = useTransform(scrollProgress, (p) => compute3DState(p).rotZ);
  const scale = useTransform(scrollProgress, (p) => compute3DState(p).scale);
  const opacity = useTransform(scrollProgress, (p) => compute3DState(p).opacity);

  return (
    <div
      ref={slotAnchorRef}
      style={{ transformStyle: 'preserve-3d' }}
      className="relative flex w-full justify-center"
    >
      <motion.div
        style={{
          x: translateX,
          y: translateY,
          z: translateZ,
          rotateX,
          rotateY,
          rotateZ,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full will-change-transform"
      >
        <SkillCardSurface skill={skill} hovered={hovered} setHovered={setHovered} Icon={Icon} />
      </motion.div>
    </div>
  );
}

/* ==========================================================================
   SHARED SKILL CARD SURFACE UI
   - Mobile (< sm): Compact 40px horizontal card so all 22 cards + 6 headers
     fit inside a single 100dvh pinned mobile viewport with zero overflow.
   - Tablet/Desktop (sm+): 74px–78px vertical card with icon + index header.
   ========================================================================== */

interface SkillCardSurfaceProps {
  skill: SkillEntry;
  hovered: boolean;
  setHovered: (v: boolean) => void;
  Icon: LucideIcon;
}

function SkillCardSurface({ skill, hovered, setHovered, Icon }: SkillCardSurfaceProps) {
  return (
    <div
      tabIndex={0}
      role="button"
      aria-label={`${skill.name} — ${skill.description}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onClick={() => setHovered(!hovered)}
      style={{
        clipPath:
          'polygon(6px 0%, calc(100% - 6px) 0%, 100% 6px, 100% calc(100% - 6px), calc(100% - 6px) 100%, 6px 100%, 0% calc(100% - 6px), 0% 6px)',
      }}
      className={`group relative flex h-[40px] w-full cursor-pointer flex-row items-center gap-1.5 border px-2 py-1 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#FFD600] sm:h-[76px] sm:flex-col sm:items-stretch sm:justify-between sm:gap-0 sm:px-3 sm:py-2.5 ${
        hovered
          ? '-translate-y-0.5 border-[#FFD600] bg-gradient-to-br from-[#201C08] via-[#151308] to-[#111111] shadow-[0_12px_28px_-6px_rgba(255,214,0,0.38)] sm:-translate-y-1'
          : 'border-[#FFD600]/35 bg-gradient-to-b from-[#151515] to-[#0D0D0D] shadow-[0_6px_18px_rgba(0,0,0,0.75)]'
      }`}
    >
      {/* Subtle Yellow Top Edge Lighting & Angular Corner Accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-[#FFD600]/65 to-transparent"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 h-1.5 w-1.5 border-t border-l transition-colors duration-200 sm:h-2 sm:w-2 ${
          hovered ? 'border-[#FFD600]' : 'border-[#FFD600]/55'
        }`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 h-1.5 w-1.5 border-r border-b transition-colors duration-200 sm:h-2 sm:w-2 ${
          hovered ? 'border-[#FFD600]' : 'border-[#FFD600]/55'
        }`}
      />

      {/* Icon + Index Header (compact on mobile, full top row on sm+) */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2">
        <span
          className={`flex h-5 w-5 shrink-0 items-center justify-center border transition-transform duration-200 sm:h-6 sm:w-6 ${
            hovered
              ? 'scale-105 border-[#FFD600] bg-[#FFD600] text-[#050505] sm:scale-110'
              : 'border-[#FFD600]/35 bg-[#050505] text-[#FFD600]'
          }`}
        >
          <Icon className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        </span>

        <span className="hidden items-center gap-1.5 sm:flex">
          <span className="font-mono text-[9px] text-[#999999] tabular-nums">
            {String(skill.index + 1).padStart(2, '0')}
          </span>
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 transition-colors duration-200 ${
              hovered
                ? 'bg-[#FFD600] shadow-[0_0_8px_#FFD600]'
                : 'bg-[#FFD600]/65'
            }`}
          />
        </span>
      </div>

      {/* Technology Name */}
      <div className="relative z-10 min-w-0 flex-1 sm:mt-1 sm:flex-initial">
        <p
          className={`line-clamp-2 font-mono text-[9px] leading-[1.12] font-semibold transition-colors duration-150 sm:text-[11px] sm:leading-[1.2] ${
            hovered ? 'text-[#FFD600]' : 'text-[#FFFFFF]'
          }`}
        >
          {skill.name}
        </p>
      </div>

      {/* Mobile tiny glowing corner dot */}
      <span
        aria-hidden="true"
        className={`h-1 w-1 shrink-0 sm:hidden ${
          hovered ? 'bg-[#FFD600] shadow-[0_0_6px_#FFD600]' : 'bg-[#FFD600]/55'
        }`}
      />

      {/* Hover / Tap Technology Description Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            role="tooltip"
            className="pointer-events-none absolute right-0 bottom-full left-0 z-50 mb-1.5 w-[185px] border border-[#FFD600] bg-[#050505]/98 p-2 shadow-[0_12px_30px_rgba(0,0,0,0.92)] sm:mb-2 sm:w-[205px] sm:p-2.5"
          >
            <p className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#FFD600] uppercase sm:text-[10px]">
              {skill.name}
            </p>
            <p className="mt-1 text-[10px] leading-[1.4] text-[#FFFFFF]/90 sm:text-[11px] sm:leading-[1.45]">
              {skill.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================================================
   MAIN EXPORT: TechEcosystem
   Unified Pinned Scroll-Driven 3D Orbital Experience on BOTH Mobile & Desktop
   ========================================================================== */

export function TechEcosystem() {
  const containerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [phaseLabel, setPhaseLabel] = useState('ENERGY CORE ACTIVE // SCROLL TO LAUNCH');
  const [percentReadout, setPercentReadout] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, 'change', (p) => {
    const pct = Math.round(Math.max(0, Math.min(1, p)) * 100);
    setPercentReadout(pct);

    if (p < 0.2) {
      setPhaseLabel('01 // ENERGY CORE ACTIVE — EMERGENCE INITIATED');
    } else if (p < 0.45) {
      setPhaseLabel('02 // OUTWARD TRAJECTORY & 3D ORBITAL EXPANSION');
    } else if (p < 0.7) {
      setPhaseLabel('03 // 3D ORBITAL ROTATION AROUND CENTRAL CORE');
    } else if (p < 0.9) {
      setPhaseLabel('04 // DECELERATING ORBIT — ASSEMBLING SKILL MATRIX');
    } else {
      setPhaseLabel('05 // TECHNICAL ARSENAL LOCKED — TAP OR HOVER TO INSPECT');
    }
  });

  const categoryHeaderOpacity = useTransform(smoothProgress, [0.7, 0.86], [0, 1]);
  const categoryHeaderY = useTransform(smoothProgress, [0.7, 0.86], [8, 0]);

  const sweepX = useTransform(smoothProgress, [0.89, 0.99], ['-110%', '120%']);
  const sweepOpacity = useTransform(
    smoothProgress,
    [0.88, 0.93, 0.98, 1],
    [0, 0.85, 0.85, 0]
  );

  const corePromptOpacity = useTransform(smoothProgress, [0, 0.14, 0.68, 0.82], [1, 0.9, 0.8, 0]);

  return (
    <section
      id="technology"
      ref={containerRef}
      className="relative h-[250vh] border-t border-[#FFD600]/30 bg-[#050505] lg:h-[310vh]"
    >
      {/* Sticky Pinned Full-Viewport 3D Stage (works on mobile 100dvh and desktop 100vh) */}
      <div className="sticky top-0 flex h-dvh w-full flex-col justify-between overflow-hidden py-3 sm:py-5 lg:py-7">
        {/* Preserved Fine Technical Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255, 214, 0, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 214, 0, 0.25) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Preserved Yellow Particle System & Central Energy Core Canvas */}
        <ParticleCoreCanvas scrollProgress={smoothProgress} />

        {/* TOP HEADER BAR */}
        <div className="relative z-20 mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-2 border-b border-[#FFD600]/25 pb-2.5 sm:flex-row sm:items-end sm:gap-4 sm:pb-3.5">
            <div className="flex items-center justify-between sm:block">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <span className="h-1.5 w-1.5 bg-[#FFD600] shadow-[0_0_8px_#FFD600]" />
                  <span className="font-mono text-[9.5px] font-semibold tracking-[0.2em] text-[#FFD600] uppercase sm:text-[11px] sm:tracking-[0.24em]">
                    02 / TECHNICAL EXPERTISE
                  </span>
                </motion.div>

                <h2
                  style={{ fontFamily: 'var(--font-cyber)' }}
                  className="mt-1 overflow-hidden text-lg leading-[1.06] font-extrabold tracking-[0.04em] text-[#FFFFFF] uppercase sm:mt-1.5 sm:text-[clamp(1.5rem,2.8vw,2.4rem)]"
                >
                  <motion.span
                    initial={{ y: '108%', opacity: 0 }}
                    whileInView={{ y: '0%', opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
                    className="block will-change-transform"
                  >
                    MY TECHNICAL <span className="text-[#FFD600]">ARSENAL.</span>
                  </motion.span>
                </h2>
              </div>

              {/* Mobile percentage badge */}
              <span className="border border-[#FFD600]/45 bg-[#111111] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FFD600] tabular-nums sm:hidden">
                {percentReadout}%
              </span>
            </div>

            {/* Live Scroll-Driven Timeline Indicator */}
            <div className="flex flex-col gap-1 sm:items-end sm:gap-1.5">
              <div className="flex items-center justify-between gap-2.5 font-mono text-[8.5px] tracking-[0.14em] uppercase sm:justify-end sm:text-[10px] sm:tracking-[0.16em]">
                <span className="truncate text-[#999999]">{phaseLabel}</span>
                <span className="hidden border border-[#FFD600]/45 bg-[#111111] px-2 py-0.5 font-semibold text-[#FFD600] tabular-nums sm:inline-block">
                  {percentReadout}%
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden bg-[#19170C] sm:w-64">
                <motion.div
                  style={{ scaleX: smoothProgress }}
                  className="h-full w-full origin-left bg-[#FFD600] shadow-[0_0_10px_#FFD600]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CENTER 3D PERSPECTIVE STAGE */}
        <div
          ref={stageRef}
          style={{
            perspective: '1100px',
            transformStyle: 'preserve-3d',
          }}
          className="relative z-10 mx-auto my-auto flex w-full max-w-[1320px] flex-1 items-center justify-center px-3.5 py-1 sm:px-8 sm:py-2 lg:px-10"
        >
          {/* 90–100% Scroll Yellow Light Sweep Across Settled Grid */}
          <motion.div
            aria-hidden="true"
            style={{ x: sweepX, opacity: sweepOpacity }}
            className="pointer-events-none absolute inset-y-2 left-0 z-30 w-32 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFD600]/25 to-transparent blur-md sm:inset-y-4 sm:w-44"
          />

          {/* Central Energy Core Reticle Ring during initial 0–75% orbital phase */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: corePromptOpacity }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-1/2 text-center"
          >
            <div className="h-32 w-32 rounded-full border border-dashed border-[#FFD600]/30 sm:h-44 sm:w-44" />
          </motion.div>

          {/* Balanced 12-Column Architectural Matrix (Fits 100dvh on Mobile, Tablet & Desktop) */}
          <div
            style={{ transformStyle: 'preserve-3d' }}
            className="grid w-full grid-cols-12 gap-x-2.5 gap-y-2 sm:gap-x-5 sm:gap-y-4 lg:gap-x-6 lg:gap-y-5"
          >
            {SKILL_CATEGORIES_DATA.map((categoryBlock) => (
              <div
                key={categoryBlock.title}
                style={{ transformStyle: 'preserve-3d' }}
                className={`flex flex-col space-y-1 sm:space-y-2 ${categoryBlock.desktopColSpan}`}
              >
                <motion.div
                  style={{ opacity: categoryHeaderOpacity, y: categoryHeaderY }}
                  className="flex items-center gap-1.5 border-b border-[#FFD600]/25 pb-0.5 sm:gap-2.5 sm:pb-1.5"
                >
                  <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#E6BD00] tabular-nums sm:text-[10px] sm:tracking-[0.16em]">
                    {categoryBlock.code}
                  </span>
                  <h3
                    style={{ fontFamily: 'var(--font-cyber)' }}
                    className="truncate font-mono text-[9px] font-bold tracking-[0.14em] text-[#FFD600] uppercase sm:text-[11px] sm:tracking-[0.18em]"
                  >
                    {categoryBlock.title}
                  </h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#FFD600]/20 to-transparent" />
                </motion.div>

                <div
                  style={{ transformStyle: 'preserve-3d' }}
                  className={`grid gap-1.5 sm:gap-2.5 ${categoryBlock.innerGridCols}`}
                >
                  {categoryBlock.skills.map((skill) => (
                    <Scroll3DSkillCard
                      key={skill.id}
                      skill={skill}
                      scrollProgress={smoothProgress}
                      stageRef={stageRef}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM SCROLL GUIDANCE BAR */}
        <div className="relative z-20 mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-2 border-t border-[#FFD600]/20 pt-1.5 font-mono text-[8.5px] tracking-[0.14em] text-[#999999] uppercase sm:pt-2.5 sm:text-[10px] sm:tracking-[0.18em]">
            <span>SCROLL DOWN TO ASSEMBLE // SCROLL UP TO REVERSE</span>
            <span className="shrink-0 text-[#FFD600]">22 SKILLS · 6 DOMAINS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

