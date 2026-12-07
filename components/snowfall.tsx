"use client";

import { useEffect, useRef } from "react";

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = width < 640 ? 32 : 55;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 4 + 3,
      speedY: Math.random() * 0.75 + 0.35,
      speedX: Math.random() * 0.4 - 0.2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      opacity: Math.random() * 0.35 + 0.55,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const drawCrystal = (
      x: number,
      y: number,
      r: number,
      angle: number,
      opacity: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(180, 155, 120, 0.45)";
      ctx.shadowBlur = 4;

      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const f of flakes) {
        drawCrystal(f.x, f.y, f.size, f.angle, f.opacity);

        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.01) * 0.3;
        f.angle += f.spin;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}

export function FooterSnowdrift() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    const height = (canvas.height = 56);

    const step = 4;
    const maxDrift = 40;

    const createBaseDrift = (w: number) => {
      const cols = Math.ceil(w / step) + 2;
      const p1 = Math.random() * Math.PI * 2;
      const p2 = Math.random() * Math.PI * 2;
      const p3 = Math.random() * Math.PI * 2;

      return Array.from({ length: cols }, (_, i) => {
        const wave1 = Math.sin(i * 0.045 + p1) * 6;
        const wave2 = Math.cos(i * 0.11 + p2) * 3.5;
        const wave3 = Math.sin(i * 0.25 + p3) * 1.5;
        return Math.max(10, 17 + wave1 + wave2 + wave3);
      });
    };

    let baseDrift = createBaseDrift(width);
    let drift = baseDrift.map((h) => h + Math.random() * 4);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      baseDrift = createBaseDrift(width);
      drift = baseDrift.map((h) => h + Math.random() * 4);
    };
    window.addEventListener("resize", onResize);

    const addSnowToDrift = (x: number, size: number) => {
      const centerCol = Math.floor(x / step);
      const radius = 7;
      const amount = size * 0.45;

      for (let offset = -radius; offset <= radius; offset++) {
        const col = centerCol + offset;
        if (col >= 0 && col < drift.length) {
          const weight = Math.cos((offset / radius) * (Math.PI / 2));
          drift[col] = Math.min(maxDrift, drift[col] + amount * weight);
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Имитируем приземление снежинок в футер соразмерно интенсивности снегопада
      if (Math.random() < 0.14) {
        addSnowToDrift(Math.random() * width, Math.random() * 4 + 3);
      }

      const meltRate = 0.015;
      const nextDrift = [...drift];
      for (let i = 0; i < drift.length; i++) {
        const prev = drift[i > 0 ? i - 1 : i];
        const next = drift[i < drift.length - 1 ? i + 1 : i];
        const smoothed = drift[i] * 0.94 + (prev + next) * 0.03;
        const minLevel = baseDrift[i] ?? 14;
        nextDrift[i] = Math.max(minLevel, smoothed - meltRate);
      }
      drift = nextDrift;

      if (drift.length >= 2) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, height);
        ctx.lineTo(0, height - drift[0]);

        for (let i = 0; i < drift.length - 1; i++) {
          const x1 = i * step;
          const y1 = height - drift[i];
          const x2 = (i + 1) * step;
          const y2 = height - drift[i + 1];
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          ctx.quadraticCurveTo(x1, y1, midX, midY);
        }

        ctx.lineTo(width, height - drift[drift.length - 1]);
        ctx.lineTo(width, height);
        ctx.closePath();

        ctx.shadowColor = "rgba(155, 130, 98, 0.55)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = -2;

        const grad = ctx.createLinearGradient(0, height - maxDrift, 0, height);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.65, "rgba(255, 253, 250, 0.98)");
        grad.addColorStop(1, "rgba(245, 239, 231, 0.98)");
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-14 w-full"
    />
  );
}
