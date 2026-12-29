import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const CUBE_VERTICES: Point3D[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

// FOUR PR hashtag bars rendered as 3D structural beams
const HASH_BEAMS: [Point3D, Point3D][] = [
  // Vertical beams
  [{ x: -0.45, y: -1.45, z: 0 }, { x: -0.22, y: 1.45, z: 0 }],
  [{ x: 0.22, y: -1.45, z: 0 }, { x: 0.45, y: 1.45, z: 0 }],
  // Horizontal beams
  [{ x: -1.45, y: -0.34, z: 0 }, { x: 1.45, y: -0.52, z: 0 }],
  [{ x: -1.45, y: 0.52, z: 0 }, { x: 1.45, y: 0.34, z: 0 }],
];

function rotatePoint(p: Point3D, rx: number, ry: number, rz: number): Point3D {
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const y1 = p.y * cosX - p.z * sinX;
  const z1 = p.y * sinX + p.z * cosX;

  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const x2 = p.x * cosY + z1 * sinY;
  const z2 = -p.x * sinY + z1 * cosY;

  const cosZ = Math.cos(rz), sinZ = Math.sin(rz);
  return {
    x: x2 * cosZ - y1 * sinZ,
    y: x2 * sinZ + y1 * cosZ,
    z: z2,
  };
}

function project(p: Point3D, cx: number, cy: number, scale: number, fov: number) {
  const factor = fov / (fov + p.z + 3.2);
  return {
    x: cx + p.x * scale * factor,
    y: cy + p.y * scale * factor,
    depth: p.z,
    factor,
  };
}

export function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;

    // Orbiting lattice particles
    const nodes = Array.from({ length: 34 }, (_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / 34);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const r = 1.65 + (idx % 3) * 0.24;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: idx % 4 === 0 ? 3.2 : 1.9,
      };
    });

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(260, rect.width);
      height = Math.max(260, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00042;
      currentX += (pointerX - currentX) * 0.05;
      currentY += (pointerY - currentY) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseScale = Math.min(width, height) * 0.34;
      const fov = 3.8;

      // Ambient volumetric emerald aura
      const aura = ctx.createRadialGradient(cx, cy, baseScale * 0.05, cx, cy, baseScale * 2.25);
      aura.addColorStop(0, 'rgba(5, 193, 139, 0.28)');
      aura.addColorStop(0.38, 'rgba(6, 61, 46, 0.22)');
      aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, baseScale * 2.25, 0, Math.PI * 2);
      ctx.fill();

      // Subtle tilted orbital rings
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        ctx.save();
        ctx.translate(cx, cy);
        const tilt = (rIdx * Math.PI) / 3 + t * (rIdx % 2 === 0 ? 0.45 : -0.35);
        ctx.rotate(tilt * 0.45 + currentX * 0.2);
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          baseScale * (1.58 + rIdx * 0.16),
          baseScale * (0.48 + rIdx * 0.18),
          0,
          0,
          Math.PI * 2
        );
        ctx.strokeStyle =
          rIdx === 1
            ? 'rgba(166, 245, 217, 0.22)'
            : 'rgba(5, 193, 139, 0.16)';
        ctx.lineWidth = rIdx === 1 ? 1.25 : 1;
        ctx.stroke();
        ctx.restore();
      }

      // Outer glass wireframe cube
      const outerRx = 0.42 + t * 0.55 + currentY;
      const outerRy = 0.65 + t * 0.8 + currentX;
      const outerRz = 0.12;
      const projectedOuter = CUBE_VERTICES.map((v) =>
        project(
          rotatePoint({ x: v.x * 1.18, y: v.y * 1.18, z: v.z * 1.18 }, outerRx, outerRy, outerRz),
          cx,
          cy,
          baseScale,
          fov
        )
      );

      for (const [i, j] of CUBE_EDGES) {
        const a = projectedOuter[i];
        const b = projectedOuter[j];
        const depthAlpha = Math.max(0.14, Math.min(0.65, 0.44 - (a.depth + b.depth) * 0.14));
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(5, 193, 139, ${depthAlpha})`);
        grad.addColorStop(1, `rgba(166, 245, 217, ${depthAlpha * 0.72})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Inner counter-rotating emerald core
      const innerRx = -0.35 - t * 0.9 + currentY * 0.7;
      const innerRy = 0.4 - t * 1.15 + currentX * 0.7;
      const projectedInner = CUBE_VERTICES.map((v) =>
        project(
          rotatePoint({ x: v.x * 0.58, y: v.y * 0.58, z: v.z * 0.58 }, innerRx, innerRy, 0.3),
          cx,
          cy,
          baseScale,
          fov
        )
      );

      ctx.strokeStyle = 'rgba(166, 245, 217, 0.45)';
      ctx.lineWidth = 1;
      for (const [i, j] of CUBE_EDGES) {
        const a = projectedInner[i];
        const b = projectedInner[j];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Signature 3D glowing FOUR PR hash-beams tilted at the front core
      ctx.save();
      ctx.lineCap = 'round';
      for (const [p1, p2] of HASH_BEAMS) {
        const a = project(
          rotatePoint(
            { x: p1.x * 0.62, y: p1.y * 0.62, z: p1.z * 0.62 },
            0.22 + currentY * 0.5 + Math.sin(t) * 0.14,
            -0.25 + currentX * 0.6 + Math.cos(t * 0.85) * 0.22,
            -0.18
          ),
          cx,
          cy,
          baseScale,
          fov
        );
        const b = project(
          rotatePoint(
            { x: p2.x * 0.62, y: p2.y * 0.62, z: p2.z * 0.62 },
            0.22 + currentY * 0.5 + Math.sin(t) * 0.14,
            -0.25 + currentX * 0.6 + Math.cos(t * 0.85) * 0.22,
            -0.18
          ),
          cx,
          cy,
          baseScale,
          fov
        );
        ctx.strokeStyle = 'rgba(5, 193, 139, 0.26)';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        const beamGrad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        beamGrad.addColorStop(0, '#05C18B');
        beamGrad.addColorStop(0.5, '#A6F5D9');
        beamGrad.addColorStop(1, '#05C18B');
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.restore();

      // Orbiting geometric nodes
      for (const n of nodes) {
        const pt = project(
          rotatePoint(n, t * 0.35 + currentY * 0.5, t * 0.6 + currentX * 0.5, 0.25),
          cx,
          cy,
          baseScale,
          fov
        );
        const alpha = Math.max(0.18, Math.min(0.95, 0.65 - pt.depth * 0.22));
        ctx.fillStyle = pt.depth < 0 ? `rgba(166, 245, 217, ${alpha})` : `rgba(5, 193, 139, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, n.size * pt.factor, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer vertex highlights
      for (const p of projectedOuter) {
        ctx.fillStyle = 'rgba(166, 245, 217, 0.9)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8 * p.factor, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawFrame(1800);
    } else {
      const loop = (now: number) => {
        drawFrame(now);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center"
      data-testid="hero-3d-visual"
    >
      {/* Layered geometric floating frames */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute right-[8%] top-[10%] h-24 w-24 rotate-12 border border-emerald-brand/30 bg-gradient-to-br from-emerald-brand/15 to-transparent backdrop-blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none absolute bottom-[12%] left-[6%] h-20 w-20 -rotate-12 border border-emerald-light/25 bg-gradient-to-tr from-emerald-deep/45 to-transparent backdrop-blur-[2px]"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute bottom-[18%] right-[14%] h-10 w-10 rotate-45 border border-emerald-brand/50 bg-emerald-brand/10"
        style={{ animationDelay: '1.6s' }}
      />

      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D geometric emerald sculpture inspired by FOUR PR Media"
        className="relative z-10 h-full w-full"
      />
    </div>
  );
}
