"use client";

import { useEffect, useRef } from "react";

type StarColor = { r: number; g: number; b: number };

type Star = {
  x: number;
  y: number;
  size: number;
  a: number;
  phase: number;
  speed: number;
  angle: number;
  kind: "point" | "bokeh" | "galaxy";
  color: StarColor;
  softColor: StarColor;
};

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function pickColor(rand: () => number): { color: StarColor; soft: StarColor } {
  const roll = rand();
  if (roll < 0.2) {
    return {
      color: { r: 255, g: 175 + Math.floor(rand() * 35), b: 105 + Math.floor(rand() * 30) },
      soft: { r: 255, g: 150, b: 80 },
    };
  }
  if (roll < 0.32) {
    return {
      color: { r: 255, g: 125 + Math.floor(rand() * 40), b: 95 + Math.floor(rand() * 25) },
      soft: { r: 235, g: 100, b: 75 },
    };
  }
  if (roll < 0.52) {
    return {
      color: { r: 165 + Math.floor(rand() * 45), g: 200 + Math.floor(rand() * 35), b: 255 },
      soft: { r: 120, g: 170, b: 255 },
    };
  }
  if (roll < 0.66) {
    return {
      color: { r: 255, g: 225 + Math.floor(rand() * 20), b: 160 + Math.floor(rand() * 35) },
      soft: { r: 255, g: 205, b: 130 },
    };
  }
  if (roll < 0.84) {
    return {
      color: { r: 235 + Math.floor(rand() * 20), g: 240 + Math.floor(rand() * 15), b: 255 },
      soft: { r: 185, g: 205, b: 255 },
    };
  }
  return {
    color: { r: 255, g: 255, b: 255 },
    soft: { r: 220, g: 230, b: 255 },
  };
}

function rgba(c: StarColor, a: number) {
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${Math.max(0, Math.min(1, a))})`;
}

export function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let stars: Star[] = [];
    let frame = 0;
    let raf = 0;
    let width = 0;
    let height = 0;
    let reducedMotion = false;

    const buildStars = () => {
      const rand = seededRandom(131);
      const count = Math.min(900, Math.floor((width * height) / 1400));
      stars = Array.from({ length: count }, () => {
        const roll = rand();
        const picked = pickColor(rand);
        const kind: Star["kind"] = roll > 0.92 ? "galaxy" : roll > 0.78 ? "bokeh" : "point";
        return {
          x: rand() * width,
          y: rand() * height,
          size:
            kind === "galaxy"
              ? 1.6 + rand() * 3
              : kind === "bokeh"
                ? 1.2 + rand() * 2.2
                : 0.4 + rand() * 1.2,
          a: kind === "point" ? 0.55 + rand() * 0.45 : 0.4 + rand() * 0.45,
          phase: rand() * Math.PI * 2,
          speed: 0.008 + rand() * 0.022,
          angle: rand() * Math.PI,
          kind,
          color: picked.color,
          softColor: picked.soft,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    };

    const starAlpha = (star: Star, t: number) =>
      star.a * (0.55 + 0.45 * Math.sin(t * star.speed + star.phase));

    const draw = () => {
      frame += 1;
      const t = frame;

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      const veil = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.8,
      );
      veil.addColorStop(0, "rgba(10, 14, 28, 0.28)");
      veil.addColorStop(0.6, "rgba(0, 0, 0, 0.08)");
      veil.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, width, height);

      for (const star of stars) {
        const alpha = reducedMotion ? star.a * 0.85 : starAlpha(star, t);
        if (alpha < 0.03) continue;

        if (star.kind === "galaxy") {
          ctx.save();
          ctx.translate(star.x, star.y);
          ctx.rotate(star.angle);
          ctx.scale(1, 0.45);
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, star.size * 2.2);
          glow.addColorStop(0, rgba(star.color, alpha * 0.9));
          glow.addColorStop(0.35, rgba(star.softColor, alpha * 0.35));
          glow.addColorStop(1, rgba(star.softColor, 0));
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, star.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          continue;
        }

        if (star.kind === "bokeh") {
          ctx.beginPath();
          ctx.fillStyle = rgba(star.softColor, alpha * 0.28);
          ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.fillStyle = rgba(star.color, alpha);
          ctx.arc(star.x, star.y, star.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        const radius = Math.max(0.55, star.size * 0.55);
        if (star.size > 0.9) {
          ctx.beginPath();
          ctx.fillStyle = rgba(star.softColor, alpha * 0.18);
          ctx.arc(star.x, star.y, radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.fillStyle = rgba(star.color, alpha);
        ctx.arc(star.x, star.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reducedMotion = motionQuery.matches;
    };
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    window.addEventListener("resize", resize);

    resize();
    draw();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      motionQuery.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
