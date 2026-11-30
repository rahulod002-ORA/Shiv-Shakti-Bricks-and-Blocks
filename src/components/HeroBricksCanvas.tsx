import { useEffect, useRef } from 'react';

interface IsometricBody {
  x: number;
  /** Y position tracked in viewport/screen space so bricks obey physics instead of sticking to page scroll */
  screenY: number;
  vx: number;
  vy: number;
  angle: number;
  omega: number;
  w: number;
  h: number;
  radius: number;
  mass: number;
  depthFactor: number;
  bouncesLeft: number;
  isBlock: boolean;
  isAccent: boolean;
}

const BASE_ALPHA = 0.26;
const GRAVITY_PX_S2 = 210;
const LINEAR_AIR_DRAG = 0.992;
const ANGULAR_DRAG = 0.985;
const BRICK_RESTITUTION = 0.46;
const FLOOR_RESTITUTION = 0.42;

/**
 * Hero-only 2D rigid-body isometric brick & concrete block physics engine.
 * Bricks simulate mass, gravity acceleration, rotational momentum, brick-to-brick
 * collisions, and scroll-decoupled viewport inertia + rising-floor rebounds so
 * scrolling imparts real physical reactions rather than scrolling bricks like wallpaper.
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
    let heroOffsetY = parent.getBoundingClientRect().top;
    let prevHeroOffsetY = heroOffsetY;
    let bodies: IsometricBody[] = [];
    let rafId = 0;
    let lastTs = 0;

    const createBody = (randomY: boolean, laneIdx = 0, totalLanes = 1): IsometricBody => {
      const isBlock = laneIdx % 2 === 0;
      const isCompact = width < 768;
      const depthFactor = 0.78 + Math.random() * 0.44;
      const scale = (isCompact ? 0.82 : 1.08) * (isBlock ? 1.14 : 0.94 + Math.random() * 0.2);
      const w = (isBlock ? 42 : 34) * scale;
      const h = (isBlock ? 22 : 16) * scale;
      const radius = Math.hypot(w * 0.52, h * 0.45);
      const mass = isBlock ? 2.1 : 1.0;

      const minX = width < 768 ? 22 : 28;
      const maxX = Math.max(minX + 60, width - 32);
      const span = maxX - minX;
      const laneCenter = minX + ((laneIdx + 0.5) / Math.max(1, totalLanes)) * span;
      const jitter = (Math.random() - 0.5) * Math.min(68, span / Math.max(2, totalLanes));
      const x = Math.min(maxX, Math.max(minX, laneCenter + jitter));

      const visibleTop = Math.max(heroOffsetY, 0);
      const visibleBottom = Math.min(heroOffsetY + height, window.innerHeight || height);
      const usableSpan = Math.max(260, visibleBottom - visibleTop);

      return {
        x,
        screenY: randomY
          ? visibleTop + ((laneIdx * 0.37 + Math.random() * 0.28) % 1) * usableSpan
          : visibleTop - 42 - Math.random() * 64,
        vx: (Math.random() - 0.5) * 14,
        vy: 35 + Math.random() * 45,
        angle: (Math.random() - 0.5) * 0.24,
        omega: (Math.random() - 0.5) * 0.55,
        w,
        h,
        radius,
        mass,
        depthFactor,
        bouncesLeft: 1,
        isBlock,
        isAccent: !isBlock,
      };
    };

    const seedBodies = () => {
      heroOffsetY = parent.getBoundingClientRect().top;
      prevHeroOffsetY = heroOffsetY;
      const targetCount = width >= 1024 ? 18 : width >= 640 ? 12 : 8;
      bodies = Array.from({ length: targetCount }, (_, i) => createBody(true, i, targetCount));
    };

    const computeReadabilityZoneMultiplier = (b: IsometricBody, localY: number): number => {
      if (width >= 1024) {
        if (b.x < width * 0.48) {
          const t = Math.max(0, (b.x - width * 0.06) / (width * 0.42));
          return 0.16 + 0.84 * t * t;
        }
        return 1;
      }
      if (localY < height * 0.46) {
        return 0.22;
      }
      return 0.74;
    };

    const drawIsometricBody = (b: IsometricBody, localY: number, zoneAlphaMult: number) => {
      const w = b.w;
      const h = b.h * 0.66;
      const depth = Math.max(7, Math.round(w * 0.28));
      const skewY = Math.round(depth * 0.52);

      const edgeFade =
        localY < 28
          ? Math.max(0.14, localY / 28)
          : localY > height - 24
            ? Math.max(0.18, (height - localY) / 24)
            : 1;

      const finalAlpha = Math.min(0.9, BASE_ALPHA * b.depthFactor * 2.55 * edgeFade * zoneAlphaMult);
      if (finalAlpha <= 0.01) return;

      ctx.save();
      ctx.translate(b.x, localY);
      ctx.rotate(b.angle);
      ctx.translate(-w / 2, -h / 2);
      ctx.globalAlpha = finalAlpha;

      const topFill = b.isAccent ? '#EA5847' : '#D4D7DC';
      const frontFill = b.isAccent ? '#B91C1C' : '#3F4650';
      const sideFill = b.isAccent ? '#7F1D1D' : '#1E242B';
      const edgeStroke = b.isAccent ? '#5F1111' : '#111418';
      const highlightStroke = b.isAccent ? 'rgba(255,235,230,0.5)' : 'rgba(255,255,255,0.55)';

      // Ambient shadow
      ctx.fillStyle = 'rgba(21, 23, 25, 0.14)';
      ctx.fillRect(4, 4, w + depth * 0.75, h + 3);

      // Top face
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

      // Top chamfer highlight
      ctx.beginPath();
      ctx.moveTo(1.5, -0.5);
      ctx.lineTo(w - 1, -0.5);
      ctx.strokeStyle = highlightStroke;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (b.isBlock) {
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
        ctx.fillStyle = b.isAccent ? '#991B1B' : '#9CA3AF';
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

      // Right extruded depth face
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

    const resolveCollisions = () => {
      const n = bodies.length;
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.screenY - a.screenY;
          const minDist = a.radius + b.radius;
          const distSq = dx * dx + dy * dy;
          if (distSq >= minDist * minDist || distSq < 0.0001) continue;

          const dist = Math.sqrt(distSq);
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = minDist - dist;

          // Mass-weighted positional separation
          const totalMass = a.mass + b.mass;
          const aShare = b.mass / totalMass;
          const bShare = a.mass / totalMass;
          a.x -= nx * overlap * aShare;
          a.screenY -= ny * overlap * aShare;
          b.x += nx * overlap * bShare;
          b.screenY += ny * overlap * bShare;

          // Relative velocity along collision normal
          const rvx = b.vx - a.vx;
          const rvy = b.vy - a.vy;
          const velAlongNormal = rvx * nx + rvy * ny;
          if (velAlongNormal > 0) continue;

          const jImpulse = (-(1 + BRICK_RESTITUTION) * velAlongNormal) / (1 / a.mass + 1 / b.mass);
          const ix = jImpulse * nx;
          const iy = jImpulse * ny;

          a.vx -= ix / a.mass;
          a.vy -= iy / a.mass;
          b.vx += ix / b.mass;
          b.vy += iy / b.mass;

          // Tangential shear adds natural rotational spin on grazing contact
          const tx = -ny;
          const ty = nx;
          const tangentVel = rvx * tx + rvy * ty;
          a.omega += (tangentVel * 0.014) / a.mass;
          b.omega -= (tangentVel * 0.014) / b.mass;
        }
      }
    };

    const stepPhysics = (dt: number) => {
      heroOffsetY = parent.getBoundingClientRect().top;
      // Negative deltaHeroTop means the user scrolled down and page moved upward on screen
      const rawDeltaTop = heroOffsetY - prevHeroOffsetY;
      prevHeroOffsetY = heroOffsetY;

      // Bounded scroll velocity impulse so fast flicks feel tactile without exploding bounds
      const clampedDeltaTop = Math.max(-90, Math.min(90, rawDeltaTop));
      const heroFloorVelocity = dt > 0.001 ? clampedDeltaTop / dt : 0;
      const scrollInertiaX = clampedDeltaTop * 0.35;

      const worldBottomScreenY = heroOffsetY + height - 10;
      const maxTerminalVy = 155;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];

        // Gravity acceleration scaled lightly by depth & air resistance
        b.vy += GRAVITY_PX_S2 * b.depthFactor * dt;

        // Subtle aerodynamic turbulence & lateral reaction when user scrolls down/up
        if (Math.abs(clampedDeltaTop) > 0.5) {
          const dirSign = i % 2 === 0 ? 1 : -1;
          b.vx += dirSign * Math.abs(scrollInertiaX) * (0.35 / b.mass);
          b.vy += (clampedDeltaTop * 1.15) / b.mass;
          b.omega += dirSign * clampedDeltaTop * 0.016;
        }

        // Terminal velocity & damping
        const dragPow = Math.pow(LINEAR_AIR_DRAG, dt * 60);
        b.vx *= dragPow;
        b.vy = Math.min(maxTerminalVy * b.depthFactor + 90, b.vy);
        b.omega *= Math.pow(ANGULAR_DRAG, dt * 60);

        b.x += b.vx * dt;
        b.screenY += b.vy * dt;
        b.angle += b.omega * dt;

        // Soft horizontal boundary rebound
        const padX = b.w * 0.6;
        if (b.x < padX) {
          b.x = padX;
          b.vx = Math.abs(b.vx) * 0.65;
          b.omega += 0.4;
        } else if (b.x > width - padX) {
          b.x = width - padX;
          b.vx = -Math.abs(b.vx) * 0.65;
          b.omega -= 0.4;
        }

        // Hero bottom border acts as a physical rising/moving ledge when scrolling down
        if (b.screenY >= worldBottomScreenY && b.bouncesLeft > 0) {
          b.screenY = worldBottomScreenY;
          const upwardKick = Math.min(0, heroFloorVelocity * 0.45);
          b.vy = -Math.max(45, Math.abs(b.vy) * FLOOR_RESTITUTION) + upwardKick;
          b.vx += (Math.random() - 0.5) * 44;
          b.omega += (b.x % 2 > 1 ? 1 : -1) * 1.4;
          b.bouncesLeft -= 1;
        }

        // Recycle smoothly once exited past bottom floor or scrolled well above visible Hero top
        const localY = b.screenY - heroOffsetY;
        const visibleTop = Math.max(heroOffsetY, 0);
        if (localY > height + 54 || b.screenY < visibleTop - 160) {
          bodies[i] = createBody(false, i, bodies.length);
        }
      }

      resolveCollisions();
    };

    const renderFrame = (dt: number) => {
      if (!reducedMotion && dt > 0) {
        stepPhysics(dt);
      } else {
        heroOffsetY = parent.getBoundingClientRect().top;
        prevHeroOffsetY = heroOffsetY;
      }

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const localY = b.screenY - heroOffsetY;
        if (localY < -60 || localY > height + 60) continue;
        const zoneMult = computeReadabilityZoneMultiplier(b, localY);
        drawIsometricBody(b, localY, zoneMult);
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
      // Reset previous scroll baseline so re-entering Hero doesn't apply stale jump impulse
      heroOffsetY = parent.getBoundingClientRect().top;
      prevHeroOffsetY = heroOffsetY;
      const tick = (ts: number) => {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.04, (ts - lastTs) / 1000);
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
        seedBodies();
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
                heroOffsetY = parent.getBoundingClientRect().top;
                prevHeroOffsetY = heroOffsetY;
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
