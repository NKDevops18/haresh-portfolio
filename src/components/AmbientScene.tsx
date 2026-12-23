import React, { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

const rotateX = (p: Point3D, a: number): Point3D => ({
  x: p.x,
  y: p.y * Math.cos(a) - p.z * Math.sin(a),
  z: p.y * Math.sin(a) + p.z * Math.cos(a),
});

const rotateY = (p: Point3D, a: number): Point3D => ({
  x: p.x * Math.cos(a) + p.z * Math.sin(a),
  y: p.y,
  z: -p.x * Math.sin(a) + p.z * Math.cos(a),
});

const rotateZ = (p: Point3D, a: number): Point3D => ({
  x: p.x * Math.cos(a) - p.y * Math.sin(a),
  y: p.x * Math.sin(a) + p.y * Math.cos(a),
  z: p.z,
});

// Build octahedron vertices and edges
const OCT_VERTS: Point3D[] = [
  { x: 0, y: 1, z: 0 },
  { x: 0, y: -1, z: 0 },
  { x: 1, y: 0, z: 0 },
  { x: -1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 0, z: -1 },
];
const OCT_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

// Build icosahedron vertices and edges
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS: Point3D[] = [
  { x: -1, y: PHI, z: 0 }, { x: 1, y: PHI, z: 0 }, { x: -1, y: -PHI, z: 0 }, { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI }, { x: 0, y: 1, z: PHI }, { x: 0, y: -1, z: -PHI }, { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 }, { x: PHI, y: 0, z: 1 }, { x: -PHI, y: 0, z: -1 }, { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const d = Math.hypot(
      ICO_VERTS[i].x - ICO_VERTS[j].x,
      ICO_VERTS[i].y - ICO_VERTS[j].y,
      ICO_VERTS[i].z - ICO_VERTS[j].z
    );
    if (d < 1.15) ICO_EDGES.push([i, j]);
  }
}

/**
 * Hardware-accelerated 3D-projected Canvas ambient layer:
 * - Subtle golden orbital rings
 * - Rotating wireframe icosahedron & octahedron
 * - Floating champagne gold dust particles
 * - Smooth mouse & scroll parallax
 */
export const AmbientScene: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 55 : 115;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.3 + Math.random() * 0.9,
      vy: 0.14 + Math.random() * 0.28,
      radius: 0.8 + Math.random() * 1.9,
      alpha: 0.16 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
    }));

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY;

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / width - 0.5) * 2;
      mouse.ty = (e.clientY / height - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const project = (
      p: Point3D,
      cx: number,
      cy: number,
      scale: number,
      fov = 5.5
    ) => {
      const z = p.z + fov;
      const factor = fov / Math.max(z, 0.5);
      return {
        x: cx + p.x * scale * factor,
        y: cy + p.y * scale * factor,
      };
    };

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      rx: number,
      ry: number,
      rz: number,
      color: string,
      lineWidth: number
    ) => {
      ctx.beginPath();
      const segments = 96;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        let p: Point3D = { x: Math.cos(theta), y: Math.sin(theta), z: 0 };
        p = rotateX(p, rx);
        p = rotateY(p, ry);
        p = rotateZ(p, rz);
        const pt = project(p, cx, cy, radius, 5.2);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const drawWireframe = (
      verts: Point3D[],
      edges: [number, number][],
      cx: number,
      cy: number,
      scale: number,
      rx: number,
      ry: number,
      rz: number,
      color: string
    ) => {
      const projected = verts.map((v) => {
        let p = rotateX(v, rx);
        p = rotateY(p, ry);
        p = rotateZ(p, rz);
        return project(p, cx, cy, scale, 4.8);
      });
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(projected[a].x, projected[a].y);
        ctx.lineTo(projected[b].x, projected[b].y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    let t = 0;
    let rafId = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      if (!prefersReducedMotion) t += 0.0045;

      const scrollShift = Math.min(scrollY / 2400, 1);
      const centerX = width * 0.5 + mouse.x * 26;
      const centerY = height * 0.46 + mouse.y * 18 - scrollShift * 90;
      const baseScale = Math.min(width, height) * 0.42;

      // Subtle concentric golden orbital rings
      drawRing(
        centerX,
        centerY,
        baseScale * 1.15,
        1.15 + mouse.y * 0.14,
        0.22 + mouse.x * 0.18,
        t * 0.35 + scrollShift * 0.8,
        'rgba(212, 175, 55, 0.12)',
        1
      );
      drawRing(
        centerX,
        centerY,
        baseScale * 0.86,
        -0.85 + mouse.y * 0.1,
        -0.4 + t * 0.25,
        0.45 + mouse.x * 0.12,
        'rgba(242, 213, 138, 0.09)',
        0.85
      );

      // Side 3D wireframe polyhedra
      if (width >= 768) {
        drawWireframe(
          ICO_VERTS,
          ICO_EDGES,
          width * 0.88 - mouse.x * 18,
          height * 0.28 - scrollShift * 140,
          Math.min(width, height) * 0.11,
          t * 0.8,
          t * 1.05,
          t * 0.25,
          'rgba(212, 175, 55, 0.12)'
        );
        drawWireframe(
          OCT_VERTS,
          OCT_EDGES,
          width * 0.11 + mouse.x * 14,
          height * 0.72 - scrollShift * 80,
          Math.min(width, height) * 0.085,
          -t * 0.7,
          t * 0.9,
          -t * 0.4,
          'rgba(120, 170, 230, 0.13)'
        );
      }

      // Floating champagne gold dust particles
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y -= p.vy * p.z;
          p.x += Math.sin(t * 2 + p.phase) * 0.12;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
        }
        const twinkle = 0.72 + Math.sin(t * 3.5 + p.phase) * 0.28;
        const px = p.x + mouse.x * 14 * p.z;
        const py = p.y + mouse.y * 10 * p.z;
        ctx.beginPath();
        ctx.arc(px, py, p.radius * p.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 213, 138, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
};
