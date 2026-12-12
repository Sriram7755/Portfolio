import React, { useEffect, useRef, useState, useCallback } from 'react';
import './WelcomeLightTrails.css';

const TOTAL_DURATION_MS = 3000;
const EXIT_START_MS = 2500;
const INFINITY_END_SEC = 1.85;

let hasWelcomePlayed = false;

const getIsLightTheme = () =>
  typeof document !== 'undefined' &&
  document.documentElement.getAttribute('data-theme') === 'light';

// Three 'left' trails (dir: +1) finish in the left loop at 1.85s then shoot across to the RIGHT edge;
// Three 'right' trails (dir: -1) finish in the right loop at 1.85s then shoot across to the LEFT edge.
const createInfinityTrails = () => [
  { exitTo: 'right', dir: 1, scaleOffset: 1.0, phaseOffset: 0.0, speedMul: 1.0, span: 1.55, width: 3.1, colorKey: 'emeraldBright' },
  { exitTo: 'right', dir: 1, scaleOffset: 0.94, phaseOffset: 0.14, speedMul: 0.96, span: 1.35, width: 2.3, colorKey: 'teal' },
  { exitTo: 'right', dir: 1, scaleOffset: 1.06, phaseOffset: -0.14, speedMul: 1.04, span: 1.35, width: 2.1, colorKey: 'lime' },
  { exitTo: 'left', dir: -1, scaleOffset: 1.0, phaseOffset: 0.0, speedMul: 1.0, span: 1.55, width: 3.1, colorKey: 'emerald' },
  { exitTo: 'left', dir: -1, scaleOffset: 0.94, phaseOffset: -0.14, speedMul: 0.96, span: 1.35, width: 2.3, colorKey: 'teal' },
  { exitTo: 'left', dir: -1, scaleOffset: 1.06, phaseOffset: 0.14, speedMul: 1.04, span: 1.35, width: 2.1, colorKey: 'emeraldBright' },
];

// Synchronized centroid curve: starts small at center (0.12), overshoots big (1.14), settles cleanly (1.0)
const getCentroidScale = (elapsedSec) => {
  if (elapsedSec < 0.95) {
    const t = elapsedSec / 0.95;
    const eased = 1 - Math.pow(1 - t, 3);
    return 0.12 + (1.14 - 0.12) * eased;
  }
  if (elapsedSec < 1.75) {
    const t = (elapsedSec - 0.95) / 0.8;
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    return 1.14 - (1.14 - 1.0) * eased;
  }
  return 1.0;
};

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeInCubic = (t) => t * t * t;

const getInfinityPoint = (theta, cx, cy, rx, ry) => {
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const denom = 1 + sinT * sinT;
  return {
    x: cx + (rx * cosT) / denom,
    y: cy + (ry * sinT * cosT) / denom,
  };
};

const WelcomeLightTrails = ({ onComplete }) => {
  const [shouldRender, setShouldRender] = useState(() => {
    if (typeof window === 'undefined' || hasWelcomePlayed) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      hasWelcomePlayed = true;
      return false;
    }
    return true;
  });
  const [isExiting, setIsExiting] = useState(false);

  const canvasRef = useRef(null);
  const completedRef = useRef(false);

  const finishWelcome = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    hasWelcomePlayed = true;
    setIsExiting(true);

    window.setTimeout(() => {
      setShouldRender(false);
      onComplete?.();
    }, 500);
  }, [onComplete]);

  useEffect(() => {
    if (!shouldRender) {
      onComplete?.();
    }
  }, [shouldRender, onComplete]);

  useEffect(() => {
    if (!shouldRender) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        finishWelcome();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const exitTimer = window.setTimeout(finishWelcome, EXIT_START_MS);
    const hardStopTimer = window.setTimeout(() => {
      hasWelcomePlayed = true;
      setShouldRender(false);
      onComplete?.();
    }, TOTAL_DURATION_MS + 100);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hardStopTimer);
    };
  }, [shouldRender, finishWelcome, onComplete]);

  useEffect(() => {
    if (!shouldRender) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const trails = createInfinityTrails();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    const startTime = performance.now();
    // Base angular speed so 1.85s spans 2.5*PI: full infinity loop + landing cleanly in left/right loop tips
    const baseOmega = (2.5 * Math.PI) / INFINITY_END_SEC;

    const drawFrame = (now) => {
      const elapsedSec = (now - startTime) / 1000;
      const isLight = getIsLightTheme();

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scaleFactor = getCentroidScale(elapsedSec);
      const baseRx = Math.min(width * 0.4, 460) * scaleFactor;
      const baseRy = Math.min(height * 0.56, baseRx * 1.15);

      const palette = isLight
        ? {
            emerald: '0, 143, 107',
            emeraldBright: '0, 178, 134',
            teal: '13, 137, 152',
            lime: '99, 155, 50',
          }
        : {
            emerald: '0, 214, 159',
            emeraldBright: '84, 250, 205',
            teal: '38, 198, 218',
            lime: '139, 195, 74',
          };

      const fadeInAlpha = Math.min(1, elapsedSec / 0.22);
      const fadeOutAlpha =
        elapsedSec > 2.52 ? Math.max(0, 1 - (elapsedSec - 2.52) / 0.48) : 1;
      const globalAlpha = fadeInAlpha * fadeOutAlpha;

      const splitElapsed = Math.max(0, elapsedSec - INFINITY_END_SEC);
      const tSplit = Math.min(1, splitElapsed / 1.05);

      // Subtle emerald infinity guide curve fades cleanly when trails shoot across to opposite edges
      const guideFade = 1 - Math.min(1, tSplit * 1.5);
      if (guideFade > 0.01) {
        ctx.save();
        ctx.beginPath();
        const guideSteps = 96;
        for (let i = 0; i <= guideSteps; i += 1) {
          const theta = (i / guideSteps) * Math.PI * 2;
          const pt = getInfinityPoint(theta, cx, cy, baseRx, baseRy);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.closePath();
        ctx.strokeStyle = isLight
          ? `rgba(0, 143, 107, ${(0.12 * globalAlpha * guideFade).toFixed(3)})`
          : `rgba(0, 214, 159, ${(0.14 * globalAlpha * guideFade).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      }

      const activeLoopSec = Math.min(elapsedSec, INFINITY_END_SEC);

      trails.forEach((trail) => {
        const rgb = palette[trail.colorKey];
        const rx = baseRx * trail.scaleOffset;
        const ry = baseRy * trail.scaleOffset;

        const travel = activeLoopSec * baseOmega * trail.speedMul;
        const effectiveSpan = Math.min(trail.span, Math.max(0.18, travel));
        const headTheta = Math.PI / 2 + trail.phaseOffset + trail.dir * travel;
        const tailTheta = headTheta - trail.dir * effectiveSpan;

        const segments = 44;
        const points = [];

        // Cross-screen exit sweep: head streaks fast ahead of tail toward the opposite edge
        const headExit = tSplit > 0 ? easeInOutCubic(Math.min(1, tSplit * 1.15)) : 0;
        const tailExit = tSplit > 0.14 ? easeInCubic((tSplit - 0.14) / 0.86) : 0;
        const targetEndX = trail.exitTo === 'right' ? width + 180 : -180;

        for (let i = 0; i <= segments; i += 1) {
          const segFrac = i / segments;
          const theta = tailTheta + (headTheta - tailTheta) * segFrac;
          const basePt = getInfinityPoint(theta, cx, cy, rx, ry);

          if (tSplit === 0) {
            points.push(basePt);
          } else {
            // Each segment progresses smoothly from its infinity position toward the opposite edge
            const segProgress = tailExit + (headExit - tailExit) * segFrac;
            const x = basePt.x + (targetEndX - basePt.x) * segProgress;
            const ribbonWave =
              Math.sin(segProgress * Math.PI * 1.3 + trail.phaseOffset * 2) *
              (34 * (trail.dir) * (1 - segProgress * 0.4));
            const flattenedY = cy + (basePt.y - cy) * (1 - segProgress * 0.65) + ribbonWave;
            points.push({ x, y: flattenedY });
          }
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = `rgba(${rgb}, ${(isLight ? 0.35 : 0.72) * globalAlpha})`;
        ctx.shadowBlur = isLight ? 7 : 13;

        for (let i = 1; i < points.length; i += 1) {
          const progress = i / (points.length - 1);
          const segAlpha = Math.pow(progress, 1.8) * (isLight ? 0.74 : 0.95) * globalAlpha;
          ctx.beginPath();
          ctx.moveTo(points[i - 1].x, points[i - 1].y);
          ctx.lineTo(points[i].x, points[i].y);
          ctx.strokeStyle = `rgba(${rgb}, ${segAlpha.toFixed(3)})`;
          ctx.lineWidth = trail.width * (0.35 + 0.75 * progress);
          ctx.stroke();
        }

        const head = points[points.length - 1];
        if (head.x >= -24 && head.x <= width + 24) {
          const headGlow = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 12);
          headGlow.addColorStop(0, `rgba(${rgb}, ${(0.95 * globalAlpha).toFixed(3)})`);
          headGlow.addColorStop(0.45, `rgba(${rgb}, ${(0.38 * globalAlpha).toFixed(3)})`);
          headGlow.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = headGlow;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 12, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [shouldRender]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      className={`welcome-overlay ${isExiting ? 'is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome intro"
    >
      <div className="welcome-grid-backdrop" aria-hidden="true" />
      <div className="welcome-radial-glow" aria-hidden="true" />
      <canvas ref={canvasRef} className="welcome-trails-canvas" aria-hidden="true" />

      <div className="welcome-content">
        <p className="welcome-eyebrow">
          <span>SRIRAM S</span>
          <span className="welcome-eyebrow-sep" aria-hidden="true">/</span>
          <span>PORTFOLIO</span>
        </p>

        <h1 className="welcome-title">
          Welcome<span className="welcome-title-dot">.</span>
        </h1>

        <p className="welcome-subtitle">
          Software Engineer &mdash; AI &amp; Machine Learning
        </p>

        <div className="welcome-progress-track" aria-hidden="true">
          <span className="welcome-progress-fill" />
        </div>
      </div>

      <button
        type="button"
        className="welcome-skip-btn"
        onClick={finishWelcome}
      >
        Skip intro
      </button>
    </div>
  );
};

export default WelcomeLightTrails;
