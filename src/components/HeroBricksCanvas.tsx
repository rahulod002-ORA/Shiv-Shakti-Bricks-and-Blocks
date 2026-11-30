import { useEffect, useRef } from 'react';

interface IsometricDrop {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  tilt: number;
  wobblePhase: number;
  depthFactor: number;
  isBlock: boolean;
  isAccent: boolean;
}

const BASE_ALPHA = 0.25;

/**
 * Hero-only isometric terracotta brick and hollow slate block rain backdrop.
 * Uses bounded DPR (max 2), pauses via IntersectionObserver/visibilitychange,
 * attenuates alpha over the left copy zone for crisp WCAG text contrast,
 * and falls back to a calm static composition when reduced motion is preferred.
 */
export function HeroBricksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let isVisible = true;
    let width = Math.max(320, Math.floor(parent.clientWidth));
    let height = Math.max(360, Math.floor(parent.clientHeight));
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let drops: IsometricDrop[] = [];
    let rafId = 0;
    let lastTs = 0;

    const createDrop = (randomY: boolean, laneIdx = 0, totalLanes = 1): IsometricDrop => {
      const isBlock = laneIdx % 2 === 0;
      const isCompact = width < 768;
      const scale = (isCompact ? 0.82 : 1.08) * (isBlock ? 1.15 : 0.94 + Math.random() * 0.22);
      const minX = width < 768 ? 20 : 28;
      const maxX = Math.max(minX + 60, width - 32);
      const span = maxX - minX;
      const laneCenter = minX + ((laneIdx + 0.5) / Math.max(1, totalLanes)) * span;
      const jitter = (Math.random() - 0.5) * Math.min(72, span / Math.max(2, totalLanes));
      const x = Math.min(maxX, Math.max(minX, laneCenter + jitter));
      return {
        x,
        y: randomY ? ((laneIdx * 0.37 + Math.random() * 0.25) % 1) * height : -48 - Math.random() * 70,
        w: (isBlock ? 42 : 34) * scale,
        h: (isBlock ? 22 : 16) * scale,
        speed: 20 + Math.random() * 20,
        tilt: (Math.random() - 0.5) * 0.16,
        wobblePhase: Math.random() * Math.PI * 2,
        depthFactor: 0.76 + Math.random() * 0.48,
        isBlock,
        isAccent: !isBlock,
      };
    };

    const seedDrops = () => {
      const targetCount = width >= 1024 ? 20 : width >= 640 ? 12 : 8;
      drops = Array.from({ length: targetCount }, (_, i) => createDrop(true, i, targetCount));
    };

    const drawIsometricBrick = (d: IsometricDrop, zoneAlphaMult: number) => {
      const w = d.w;
      const h = d.h * 0.66;
      const depth = Math.max(7, Math.round(w * 0.28));
      const skewY = Math.round(depth * 0.52);

      const edgeFade =
        d.y < 36
          ? Math.max(0.15, d.y / 36)
          : d.y > height - 42
            ? Math.max(0.12, (height - d.y) / 42)
            : 1;

      const finalAlpha = Math.min(0.88, BASE_ALPHA * d.depthFactor * 2.55 * edgeFade * zoneAlphaMult);
      if (finalAlpha <= 0.01) return;

      ctx.save();
      const sway = d.tilt + Math.sin(d.y * 0.014 + d.wobblePhase) * 0.06;
      ctx.translate(d.x, d.y);
      ctx.rotate(sway);
      ctx.translate(-w / 2, -h / 2);
      ctx.globalAlpha = finalAlpha;

      // Terracotta kiln bricks + dark slate concrete blocks matching Shivshakti emblem
      const topFill = d.isAccent ? '#EA5847' : '#D4D7DC';
      const frontFill = d.isAccent ? '#B91C1C' : '#3F4650';
      const sideFill = d.isAccent ? '#7F1D1D' : '#1E242B';
      const edgeStroke = d.isAccent ? '#5F1111' : '#111418';
      const highlightStroke = d.isAccent ? 'rgba(255,235,230,0.5)' : 'rgba(255,255,255,0.55)';

      // Ambient ground-depth shadow
      ctx.fillStyle = 'rgba(21, 23, 25, 0.14)';
      ctx.fillRect(4, 4, w + depth * 0.75, h + 3);

      // Top lit face
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(depth, -skewY);
      ctx.lineTo(w + depth, -skewY);
      ctx.lineTo(w, 0);
      ctx.closePath();
      ctx.fillStyle = topFill;
      ctx.fill();
      ctx.strokeStyle = edgeStroke;
      ctx.lineWidth = 1.15;
      ctx.stroke();

      // Top bevel highlight
      ctx.beginPath();
      ctx.moveTo(1.5, -0.5);
      ctx.lineTo(w - 1, -0.5);
      ctx.strokeStyle = highlightStroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Twin hollow core pockets on concrete blocks OR brick frog groove
      if (d.isBlock) {
        ctx.fillStyle = '#222A31';
        const holeW = w * 0.24;
        const holeDx = depth * 0.48;
        const holeDy = -skewY * 0.48;
        for (const rx of [0.18, 0.56]) {
          const hx = w * rx + depth * 0.24;
          const hy = -skewY * 0.24;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx + holeDx, hy + holeDy);
          ctx.lineTo(hx + holeW + holeDx, hy + holeDy);
          ctx.lineTo(hx + holeW, hy);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        ctx.fillStyle = d.isAccent ? '#991B1B' : '#9CA3AF';
        const fx = w * 0.25 + depth * 0.28;
        const fy = -skewY * 0.28;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + depth * 0.42, fy - skewY * 0.42);
        ctx.lineTo(fx + w * 0.45 + depth * 0.42, fy - skewY * 0.42);
        ctx.lineTo(fx + w * 0.45, fy);
        ctx.closePath();
        ctx.fill();
      }

      // Front face
      ctx.fillStyle = frontFill;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = edgeStroke;
      ctx.lineWidth = 1.15;
      ctx.strokeRect(0, 0, w, h);

      // Extruded right side face
      ctx.beginPath();
      ctx.moveTo(w, 0);
      ctx.lineTo(w + depth, -skewY);
      ctx.lineTo(w + depth, h - skewY);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = sideFill;
      ctx.fill();
      ctx.strokeStyle = edgeStroke;
      ctx.stroke();

      ctx.restore();
    };

    const computeReadabilityZoneMultiplier = (d: IsometricDrop): number => {
      if (width >= 1024) {
        // Soften opacity over the left headline zone without heavy CSS gradient overlays
        if (d.x < width * 0.48) {
          const t = Math.max(0, (d.x - width * 0.06) / (width * 0.42));
          return 0.14 + 0.86 * t * t;
        }
        return 1;
      }
      // On stacked mobile viewports, keep copy header extra quiet near upper top text
      if (d.y < height * 0.46) {
        return 0.22;
      }
      return 0.72;
    };

    const renderFrame = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (!reducedMotion && dt > 0) {
          d.y += d.speed * d.depthFactor * dt;
          if (d.y > height + 44) {
            drops[i] = createDrop(false, i, drops.length);
          }
        }
        const zoneMult = computeReadabilityZoneMultiplier(d);
        drawIsometricBrick(d, zoneMult);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    };

    const startLoop = () => {
      if (reducedMotion || !isVisible || document.hidden || rafId) return;
      const tick = (ts: number) => {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;
        renderFrame(dt);
        if (!reducedMotion && isVisible && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const syncCanvasSize = (reseed: boolean) => {
      const nextWidth = Math.max(300, Math.floor(parent.clientWidth));
      const nextHeight = Math.max(300, Math.floor(parent.clientHeight));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (reseed || Math.abs(nextWidth - width) > 40 || Math.abs(nextHeight - height) > 40) {
        width = nextWidth;
        height = nextHeight;
        dpr = nextDpr;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seedDrops();
        renderFrame(0);
      }
    };

    syncCanvasSize(true);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => syncCanvasSize(false))
        : null;
    resizeObserver?.observe(parent);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible) {
                renderFrame(0);
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.02 }
          )
        : null;
    intersectionObserver?.observe(parent);

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const handleMotionPref = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        renderFrame(0);
      } else {
        startLoop();
      }
    };
    motionQuery.addEventListener?.('change', handleMotionPref);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      motionQuery.removeEventListener?.('change', handleMotionPref);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 h-full w-full'
    />
  );
}
