"use client";

import { useEffect, useRef } from "react";
import { snowUntil } from "@/lib/site";

/**
 * Falling snow on a canvas that fills its parent. `density` is flakes per 10,000 square pixels.
 * It pauses off screen, holds still for visitors who prefer reduced motion, and stops after the season.
 */
export function Snow({ className, density, size = 2.4, speed = 1 }: { className?: string; density: number; size?: number; speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g || Date.now() > Date.parse(snowUntil)) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const random = (a: number, b: number) => a + Math.random() * (b - a);
    let flakes: { x: number; y: number; r: number; v: number; sway: number; phase: number; alpha: number }[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    const draw = (t: number, dt: number) => {
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#fff";
      for (const f of flakes) {
        f.y += f.v * dt;
        if (f.y > h + f.r) {
          f.y = -f.r;
          f.x = random(0, w);
        }
        g.globalAlpha = f.alpha;
        g.beginPath();
        g.arc(f.x + Math.sin(t / 1000 + f.phase) * f.sway, f.y, f.r, 0, 7);
        g.fill();
      }
    };
    const fit = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
      g.setTransform(d, 0, 0, d, 0, 0);
      // Bigger flakes are nearer: they fall faster and look brighter
      flakes = Array.from({ length: Math.round((w * h * density) / 10000) }, () => {
        const near = Math.random() ** 2;
        return { x: random(0, w), y: random(0, h), r: size * (0.3 + near * 0.7), v: (16 + near * 34) * speed, sway: random(2, 9), phase: random(0, 7), alpha: 0.35 + near * 0.6 };
      });
      draw(0, 0);
    };
    const loop = (t: number) => {
      draw(t, Math.min((t - last) / 1000, 0.05));
      last = t;
      raf = requestAnimationFrame(loop);
    };
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, size, speed]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
