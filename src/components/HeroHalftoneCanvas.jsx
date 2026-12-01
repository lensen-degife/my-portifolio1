import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

import dev3packLogo from '../assets/logos/dev3pack.png';
import ishubLogo from '../assets/logos/ishub.png';
import visionVertexLogo from '../assets/logos/vision-vertex.png';
import aauLogo from '../assets/logos/aau.png';
import ideezaLogo from '../assets/logos/ideeza.svg';

const GRID_STEP = 20;
const BAR_PITCH = 4; // 5 halftone slices per 20px grid column

const LOGO_SLOTS = [
  {
    id: 'ishub',
    label: 'ISHUB',
    src: ishubLogo,
    xPct: 0.86,
    yPct: 0.26,
    size: 90,
    alpha: 0.88,
    phase: 0.0,
  },
  {
    id: 'dev3pack',
    label: 'Dev3pack Hackathon',
    src: dev3packLogo,
    xPct: 0.71,
    yPct: 0.4,
    size: 88,
    alpha: 0.88,
    phase: 1.2,
  },
  {
    id: 'aau',
    label: 'Addis Ababa University',
    src: aauLogo,
    xPct: 0.88,
    yPct: 0.52,
    size: 94,
    alpha: 0.88,
    phase: 2.3,
  },
  {
    id: 'vision-vertex',
    label: 'Vision Vertex',
    src: visionVertexLogo,
    xPct: 0.72,
    yPct: 0.66,
    size: 120,
    alpha: 0.88,
    phase: 3.5,
  },
  {
    id: 'ideeza',
    label: 'IDEEZA',
    src: ideezaLogo,
    xPct: 0.86,
    yPct: 0.8,
    size: 100,
    alpha: 0.88,
    phase: 4.7,
  },
];

const PULSE_CLUSTERS = [
  { colOffset: 0.04, yPct: 0.64, count: 6, color: '24, 24, 28', speed: 0.55, phase: 0.2 },
  { colOffset: 0.24, yPct: 0.18, count: 5, color: '24, 24, 28', speed: 0.65, phase: 1.7 },
  { colOffset: 0.52, yPct: 0.16, count: 7, color: '224, 30, 90', speed: 0.5, phase: 2.9 },
  { colOffset: 0.74, yPct: 0.44, count: 8, color: '240, 82, 42', speed: 0.6, phase: 4.1 },
  { colOffset: 0.94, yPct: 0.36, count: 6, color: '47, 91, 184', speed: 0.58, phase: 5.3 },
];

function drawHairlineGrid(ctx, width, height) {
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.032)';
  ctx.lineWidth = 1;
  for (let x = GRID_STEP; x < width; x += GRID_STEP) {
    const lineX = Math.round(x) + 0.5;
    ctx.beginPath();
    ctx.moveTo(lineX, 0);
    ctx.lineTo(lineX, height);
    ctx.stroke();
  }
}

function drawPulseClusters(ctx, width, height, t) {
  PULSE_CLUSTERS.forEach((cluster) => {
    const baseX = Math.round((width * cluster.colOffset) / GRID_STEP) * GRID_STEP;
    const baseY = height * cluster.yPct;

    for (let i = 0; i < cluster.count; i++) {
      const offsetIdx = i - Math.floor(cluster.count / 2);
      const x = baseX + offsetIdx * GRID_STEP;
      if (x < 8 || x > width - 8) continue;

      const wave = Math.sin(t * cluster.speed * 2 + cluster.phase + offsetIdx * 0.65);
      const norm = Math.max(0, (wave + 1) * 0.5);
      const barH = 26 + norm * 88;
      const barW = 1.5 + norm * 1.8;
      const driftY = Math.cos(t * cluster.speed + offsetIdx * 0.5) * 10;
      const leftDampen = x < width * 0.62 ? 0.32 : 0.72;
      const alpha = (0.08 + norm * 0.24) * leftDampen;

      ctx.fillStyle = `rgba(${cluster.color}, ${alpha.toFixed(3)})`;
      ctx.fillRect(x - barW * 0.5, baseY - barH * 0.5 + driftY, barW, barH);
    }
  });
}

function drawHalftoneLogos(ctx, width, height, elapsed, t, loadedLogos, shouldReduceMotion) {
  const isNarrow = width < 900;
  const mobileMargin = 90;
  const mobileTrackWidth = Math.max(LOGO_SLOTS.length * 136, width + mobileMargin * 2);
  const mobileStride = mobileTrackWidth / LOGO_SLOTS.length;
  const mobileSpeed = 40;
  const mobileBaseY = height - 66;

  LOGO_SLOTS.forEach((slot, idx) => {
    const asset = loadedLogos.get(slot.id);
    if (!asset) return;

    const growProgress = shouldReduceMotion
      ? 1
      : Math.min(1, Math.max(0, (elapsed - idx * (isNarrow ? 0.08 : 0.14)) / (isNarrow ? 0.6 : 0.75)));
    const easedGrow = 1 - Math.pow(1 - growProgress, 3);
    if (easedGrow <= 0.01) return;

    const targetMax = (isNarrow ? Math.min(slot.size * 0.64, 72) : slot.size) * easedGrow;
    const drawW = asset.aspect >= 1 ? targetMax : targetMax * asset.aspect;
    const drawH = asset.aspect >= 1 ? targetMax / asset.aspect : targetMax;

    let cx;
    let cy;
    let alpha;

    if (isNarrow) {
      if (shouldReduceMotion) {
        cx = ((idx + 0.5) / LOGO_SLOTS.length) * width;
        cy = mobileBaseY;
        alpha = slot.alpha * 0.9;
      } else {
        const rawOffset = (idx * mobileStride - t * mobileSpeed) % mobileTrackWidth;
        cx = ((rawOffset + mobileTrackWidth) % mobileTrackWidth) - mobileMargin;
        cy = mobileBaseY + Math.sin(t * 1.2 + slot.phase) * 3.5;

        const edgeFadeWidth = 44;
        const leftFade = Math.min(1, Math.max(0, (cx + drawW * 0.35) / edgeFadeWidth));
        const rightFade = Math.min(1, Math.max(0, (width - (cx - drawW * 0.35)) / edgeFadeWidth));
        const edgeAlpha = Math.min(leftFade, rightFade);
        if (edgeAlpha <= 0.01) return;

        alpha = slot.alpha * 0.92 * easedGrow * edgeAlpha;
      }
    } else {
      const driftX = shouldReduceMotion ? 0 : Math.sin(t * 0.7 + slot.phase) * 4;
      const driftY = shouldReduceMotion ? 0 : Math.cos(t * 0.85 + slot.phase) * 5;
      cx = slot.xPct * width + driftX;
      cy = slot.yPct * height + driftY;
      alpha = slot.alpha * easedGrow;
    }

    const startX = isNarrow
      ? cx - drawW * 0.5
      : Math.round((cx - drawW * 0.5) / BAR_PITCH) * BAR_PITCH;
    const topY = cy - drawH * 0.5;
    const numSlices = Math.max(1, Math.floor(drawW / BAR_PITCH));

    ctx.save();
    ctx.globalAlpha = alpha;

    for (let s = 0; s < numSlices; s++) {
      const normS = numSlices > 1 ? s / (numSlices - 1) : 0.5;
      const sx = (s / numSlices) * asset.canvas.width;
      const sw = Math.max(1, asset.canvas.width / numSlices);

      const sliceWave = shouldReduceMotion
        ? 0
        : Math.sin(t * 1.9 + slot.phase + normS * Math.PI * 2.2);
      const sliceW = Math.max(1.8, BAR_PITCH - 1.35 - Math.max(0, sliceWave) * 0.6);
      const sliceOffsetY = sliceWave * 1.6;
      const sliceScaleH = 1 + sliceWave * 0.04;
      const sliceH = drawH * sliceScaleH;
      const sliceY = topY + (drawH - sliceH) * 0.5 + sliceOffsetY;

      ctx.drawImage(
        asset.canvas,
        sx,
        0,
        sw,
        asset.canvas.height,
        startX + s * BAR_PITCH,
        sliceY,
        sliceW,
        sliceH
      );
    }

    ctx.restore();
  });
}

/**
 * HeroHalftoneCanvas
 * Renders an AfterQuery (data-partnerships) style background canvas for the Hero section:
 * - Vertical hairline grid across the hero
 * - Drifting/pulsing colored & ink halftone bar clusters
 * - Floating vertical-bar halftone-sliced logos for Dev3pack, ISHUB, Vision Vertex, AAU, and IDEEZA
 */
export default function HeroHalftoneCanvas() {
  const canvasRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let cancelled = false;
    let rafId = null;
    const loadedLogos = new Map();

    // Load all 5 logo assets into pre-rendered offscreen canvases
    LOGO_SLOTS.forEach((slot) => {
      const img = new Image();
      img.src = slot.src;
      img.onload = () => {
        if (cancelled) return;
        const aspect = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
        const maxDim = 220;
        const w = aspect >= 1 ? maxDim : Math.max(40, Math.round(maxDim * aspect));
        const h = aspect >= 1 ? Math.max(40, Math.round(maxDim / aspect)) : maxDim;

        const off = document.createElement('canvas');
        off.width = w;
        off.height = h;
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0, w, h);
        loadedLogos.set(slot.id, { canvas: off, aspect });
      };
    });

    const startTime = performance.now();

    const draw = (now) => {
      if (cancelled) return;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(320, Math.round(rect.width));
      const height = Math.max(400, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const elapsed = shouldReduceMotion ? 2 : (now - startTime) / 1000;
      const t = shouldReduceMotion ? 0 : elapsed;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      drawHairlineGrid(ctx, width, height);
      drawPulseClusters(ctx, width, height, t);
      drawHalftoneLogos(ctx, width, height, elapsed, t, loadedLogos, shouldReduceMotion);

      ctx.restore();

      if (!shouldReduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    const handleResize = () => {
      if (shouldReduceMotion) {
        requestAnimationFrame(draw);
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Halftone Grid + Flowing Logo Canvas masked softly at bottom */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, black 94%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 94%, transparent 100%)',
        }}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>

      {/* Soft radial wash behind left-side description so text remains crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(52% 64% at 30% 48%, rgba(248, 248, 243, 0.72) 0%, rgba(248, 248, 243, 0.35) 58%, transparent 100%)',
        }}
      />

      {/* AfterQuery Multi-Color Blurred Bottom Band */}
      <div
        className="absolute inset-x-0 bottom-0 h-36 sm:h-44 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 42%, black 78%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 42%, black 78%, transparent 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(28% 85% at 14% 72%, #5b5fc7 0%, transparent 72%), radial-gradient(24% 80% at 39% 78%, #ff7a59 0%, transparent 72%), radial-gradient(28% 85% at 66% 72%, #00a1e0 0%, transparent 72%), radial-gradient(26% 80% at 88% 76%, #e01e5a 0%, transparent 72%)',
          }}
        />
      </div>
    </div>
  );
}
