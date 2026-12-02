import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface HalftonePortraitProps {
  src: string;
  alt: string;
}

interface DotSample {
  x: number;
  y: number;
  lum: number;
  isEdgeYellow: boolean;
  isRimHighlight: boolean;
  phase: number;
  inFaceZone: boolean;
  gapFactor: number;
}

/**
 * Renders the user's real portrait (`/assets/aistudio/image_fc2d058e.png`)
 * with decreased raw photo visibility and a dominant, dense halftone / pixel-dot
 * matrix matching the OMNIRA reference aesthetic:
 * - High-contrast shadows drop cleanly into `#050505` black
 * - Distinct black spacing between every pixel-dot so the dot matrix dominates
 * - Selective neon yellow (`#FFD600`) and gold (`#E6BD00`) dots along edges & midtones
 * - Preserves facial identity (glasses, eyes, beard, moustache, hairstyle, white shirt)
 */
export function HalftonePortrait({ src, alt }: HalftonePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    let rafId = 0;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (isCancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = 720;
      const H = 920;
      canvas.width = W;
      canvas.height = H;

      const offscreen = document.createElement('canvas');
      offscreen.width = W;
      offscreen.height = H;
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      const imgAspect = img.width / img.height;
      const targetAspect = W / H;
      let drawW = W;
      let drawH = H;
      let offsetX = 0;
      let offsetY = 0;

      if (imgAspect > targetAspect) {
        drawH = H;
        drawW = H * imgAspect;
        offsetX = (W - drawW) * 0.5;
      } else {
        drawW = W;
        drawH = W / imgAspect;
        offsetY = (H - drawH) * 0.15;
      }

      offCtx.fillStyle = '#050505';
      offCtx.fillRect(0, 0, W, H);
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, W, H);
      const data = imageData.data;

      // Very subtle ghost under-layer ONLY for facial features (decreased photo visibility to ~12%)
      const monoCanvas = document.createElement('canvas');
      monoCanvas.width = W;
      monoCanvas.height = H;
      const monoCtx = monoCanvas.getContext('2d');
      if (!monoCtx) return;
      const monoImgData = monoCtx.createImageData(W, H);
      const monoPixels = monoImgData.data;

      const lumField = new Float32Array(W * H);

      for (let y = 0; y < H; y++) {
        const ny = y / H;
        for (let x = 0; x < W; x++) {
          const nx = x / W;
          const idx = (y * W + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const headDist = Math.hypot((nx - 0.495) / 0.21, (ny - 0.23) / 0.21);
          const torsoDist = Math.hypot((nx - 0.52) / 0.39, (ny - 0.62) / 0.42);
          const personDist = Math.min(headDist, torsoDist);

          let spatialMask = 1;
          if (personDist > 0.88) {
            spatialMask = Math.max(0, 1 - (personDist - 0.88) / 0.2);
          }

          // Remove background left neon tube & studio plant
          if (nx < 0.165) {
            spatialMask = 0;
          } else if (nx < 0.21 && ny > 0.22 && ny < 0.72) {
            spatialMask *= Math.max(0, (nx - 0.165) / 0.045);
          }

          // Deeper bottom vignette into #050505
          let bottomFade = 1;
          if (ny > 0.66) {
            bottomFade = Math.max(0, 1 - (ny - 0.66) / 0.28);
          }

          const rawLum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const blueCast = (b - Math.max(r, g)) / 255;
          let bgSuppression = 1;
          if (rawLum < 0.21 && blueCast > -0.02) {
            const inHeadCore = headDist < 0.8;
            const inTorsoCore = torsoDist < 0.8 && ny > 0.36;
            if (!inHeadCore && !inTorsoCore) {
              bgSuppression = Math.max(0, (rawLum - 0.13) / 0.08);
            }
          }

          // Dramatic high-contrast chiaroscuro curve like the OMNIRA reference:
          // Deep shadows crush to pure black, midtones & highlights separate into crisp dots
          let cLum = Math.max(0, (rawLum - 0.14) / 0.82);
          cLum = Math.min(1, Math.pow(cLum, 1.48));

          // Attenuate bright white shirt slightly so individual dots and black gaps remain clearly visible
          const isShirtArea = ny > 0.34;
          if (isShirtArea) {
            cLum *= 0.74;
          }

          const finalLum = cLum * spatialMask * bottomFade * bgSuppression;
          lumField[y * W + x] = finalLum;

          // Minimal 12% ghost under-layer strictly around eyes/glasses so dots carry 90%+ of the image
          const faceFocus = Math.max(
            0,
            1 - Math.hypot((nx - 0.495) / 0.16, (ny - 0.23) / 0.15)
          );
          const baseAlpha = faceFocus * 0.13 * Math.min(1, finalLum * 1.6);

          const grayVal = Math.round(finalLum * 190);
          monoPixels[idx] = grayVal;
          monoPixels[idx + 1] = grayVal;
          monoPixels[idx + 2] = grayVal;
          monoPixels[idx + 3] = Math.round(baseAlpha * 255);
        }
      }

      monoCtx.putImageData(monoImgData, 0, 0);

      // Dense, high-definition pixel-dot halftone matrix
      // STEP = 4 gives ~40,000+ crisp micro-dots with clear dark spacing between every dot
      const STEP = 4;
      const dots: DotSample[] = [];

      for (let y = STEP; y < H - STEP; y += STEP) {
        const ny = y / H;
        for (let x = STEP; x < W - STEP; x += STEP) {
          const nx = x / W;
          const lum = lumField[y * W + x];
          if (lum < 0.04) continue;

          const lumLeft = lumField[y * W + Math.max(0, x - STEP)];
          const lumRight = lumField[y * W + Math.min(W - 1, x + STEP)];
          const lumUp = lumField[Math.max(0, y - STEP) * W + x];
          const lumDown = lumField[Math.min(H - 1, y + STEP) * W + x];
          const grad =
            Math.abs(lumRight - lumLeft) + Math.abs(lumDown - lumUp) * 0.6;

          const inFaceZone =
            Math.hypot((nx - 0.495) / 0.165, (ny - 0.232) / 0.155) < 1;

          // Deterministic dither / texture modulation so flat shirt areas break into organic pixel clusters
          const hash =
            Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 -
            Math.floor(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453);

          // Organic halftone cluster modulation on shirt/body
          const clusterWave =
            0.78 +
            0.22 *
              Math.sin(x * 0.065 + y * 0.045) *
              Math.cos(x * 0.035 - y * 0.07);
          const texturedLum = inFaceZone
            ? lum
            : lum * clusterWave * (0.72 + 0.34 * hash);

          if (texturedLum < 0.045) continue;

          // Increased selective neon yellow & gold dots along contours, rim, and shirt folds
          const isRimHighlight =
            (grad > 0.11 && hash > 0.24) ||
            (inFaceZone && grad > 0.14 && hash > 0.35);
          const isEdgeYellow =
            (grad > 0.065 && hash > 0.44) ||
            (texturedLum > 0.18 && texturedLum < 0.62 && hash > 0.81);

          dots.push({
            x,
            y,
            lum: Math.min(1, texturedLum),
            isEdgeYellow,
            isRimHighlight,
            phase: hash * Math.PI * 2,
            inFaceZone,
            gapFactor: inFaceZone ? 0.72 : 0.68, // leaves ~30% black gap between dots so dots never merge into a solid photo
          });
        }
      }

      setLoaded(true);

      const renderFrame = (time: number) => {
        if (isCancelled) return;
        ctx.clearRect(0, 0, W, H);

        // 1. Subtle golden-yellow ambient rim glow behind silhouette
        const radial = ctx.createRadialGradient(
          W * 0.51,
          H * 0.28,
          14,
          W * 0.51,
          H * 0.34,
          W * 0.42
        );
        radial.addColorStop(0, 'rgba(255, 214, 0, 0.08)');
        radial.addColorStop(0.55, 'rgba(230, 189, 0, 0.025)');
        radial.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, W, H);

        // 2. Very subtle 12% ghost facial anchor
        ctx.drawImage(monoCanvas, 0, 0);

        // 3. Dominant Pixel-Dot / Halftone Matrix
        const t = time * 0.002;
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const shimmer = prefersReducedMotion
            ? 1
            : 0.88 + 0.12 * Math.sin(t + d.phase);

          // Strict maximum dot size < STEP ensures visible black grid lines between every single dot
          const maxDotSize = STEP * d.gapFactor;
          const size = Math.max(
            0.95,
            Math.min(maxDotSize, (0.22 + d.lum * 0.88) * maxDotSize * shimmer)
          );

          if (d.isRimHighlight) {
            ctx.fillStyle = `rgba(255, 214, 0, ${Math.min(0.96, 0.35 + d.lum * 0.85)})`;
          } else if (d.isEdgeYellow) {
            ctx.fillStyle = `rgba(230, 189, 0, ${Math.min(0.88, 0.25 + d.lum * 0.78)})`;
          } else {
            // Monochrome white/silver/charcoal dots
            const v = Math.min(250, Math.round(135 + d.lum * 115));
            const alpha = Math.min(0.92, 0.22 + d.lum * 0.76);
            ctx.fillStyle = `rgba(${v}, ${v}, ${v}, ${alpha})`;
          }

          ctx.fillRect(d.x - size * 0.5, d.y - size * 0.5, size, size);
        }

        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame(0);
    };

    return () => {
      isCancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [src, prefersReducedMotion]);

  return (
    <div className="relative flex h-full w-full items-end justify-center select-none">
      {/* Subtle floating cyber-yellow particles around silhouette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { top: '14%', left: '22%', size: 3, delay: 0 },
          { top: '22%', left: '78%', size: 2.5, delay: 0.8 },
          { top: '36%', left: '16%', size: 2, delay: 1.5 },
          { top: '46%', left: '84%', size: 3, delay: 0.4 },
          { top: '60%', left: '20%', size: 2, delay: 1.9 },
          { top: '56%', left: '81%', size: 2.5, delay: 1.1 },
          { top: '30%', left: '73%', size: 2, delay: 0.6 },
          { top: '48%', left: '25%', size: 2, delay: 1.3 },
        ].map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0.15 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.45 }
                : { opacity: [0.2, 0.9, 0.2], y: [0, -6, 0] }
            }
            transition={{
              duration: 3.4 + idx * 0.35,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            className="absolute bg-[#FFD600] shadow-[0_0_8px_#FFD600]"
          />
        ))}
      </div>

      {/* Halftone / Pixel-Dot Portrait Canvas */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, filter: 'blur(6px)' }}
        animate={
          loaded
            ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
            : { opacity: 0, scale: 0.97 }
        }
        transition={{ duration: 0.95, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex w-full max-w-[540px] items-end justify-center lg:max-w-[600px]"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={alt}
          className="h-auto max-h-[68vh] w-full object-contain object-bottom lg:max-h-[78vh]"
        />

        {/* Bottom seamless vignette blend into #050505 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent"
        />
      </motion.div>
    </div>
  );
}
