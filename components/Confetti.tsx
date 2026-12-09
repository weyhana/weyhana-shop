"use client";

import { useEffect, useRef } from "react";

export default function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d")!;
    const w = (c.width = window.innerWidth), h = (c.height = window.innerHeight);
    const colors = ["#22e6ff", "#ff2bd6", "#8b5cff", "#b6ff3b", "#ffffff"];
    const parts = Array.from({ length: 160 }, () => ({
      x: w / 2, y: h * 0.35,
      vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 14 - 3,
      s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      col: colors[Math.floor(Math.random() * colors.length)],
    }));
    let raf = 0, frames = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      parts.forEach((p) => {
        p.vy += 0.3; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.col; ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6); ctx.restore();
      });
      if (++frames < 220) raf = requestAnimationFrame(loop);
      else ctx.clearRect(0, 0, w, h);
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-50" />;
}
