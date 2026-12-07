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

    const step = 4; // шаг сетки рельефа сугроба в пикселях
    const maxDrift = 16; // максимальная высота сугроба, чтобы не перекрывать текст внизу

    const createInitialDrift = (w: number) => {
      const cols = Math.ceil(w / step) + 2;
      return Array.from({ length: cols }, (_, i) => {
        const wave1 = Math.sin(i * 0.08) * 2.5;
        const wave2 = Math.cos(i * 0.21) * 1.5;
        return Math.max(3, 6.5 + wave1 + wave2);
      });
    };

    let drift = createInitialDrift(width);

    const count = width < 640 ? 28 : 50;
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
      drift = createInitialDrift(width);
    };
    window.addEventListener("resize", onResize);

    const addSnowToDrift = (x: number, size: number) => {
      const centerCol = Math.floor(x / step);
      const radius = 5; // ширина мягкого бугорка от одной снежинки
      const amount = size * 0.22;

      for (let offset = -radius; offset <= radius; offset++) {
        const col = centerCol + offset;
        if (col >= 0 && col < drift.length) {
          const weight = Math.cos((offset / radius) * (Math.PI / 2));
          drift[col] = Math.min(maxDrift, drift[col] + amount * weight);
        }
      }
    };

    const updateDrift = () => {
      // Скорость таяния пропорциональна количеству и средней скорости снежинок
      const avgSpeed =
        flakes.reduce((acc, f) => acc + f.speedY, 0) / flakes.length;
      const meltRate = (flakes.length * avgSpeed) / (width * 1.45);

      const nextDrift = [...drift];
      for (let i = 0; i < drift.length; i++) {
        const prev = drift[i > 0 ? i - 1 : i];
        const next = drift[i < drift.length - 1 ? i + 1 : i];
        // Плавное сглаживание краёв + равномерное таяние
        const smoothed = drift[i] * 0.94 + (prev + next) * 0.03;
        nextDrift[i] = Math.max(2.5, smoothed - meltRate);
      }
      drift = nextDrift;
    };

    const drawDrift = () => {
      if (drift.length < 2) return;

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

      ctx.shadowColor = "rgba(180, 155, 120, 0.35)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = -1;

      const grad = ctx.createLinearGradient(0, height - maxDrift, 0, height);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      grad.addColorStop(1, "rgba(248, 244, 238, 0.96)");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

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

      updateDrift();
      drawDrift();

      for (const f of flakes) {
        drawCrystal(f.x, f.y, f.size, f.angle, f.opacity);

        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.01) * 0.3;
        f.angle += f.spin;

        const col = Math.min(
          drift.length - 1,
          Math.max(0, Math.floor(f.x / step))
        );
        const groundY = height - (drift[col] ?? 4);

        if (f.y >= groundY) {
          addSnowToDrift(f.x, f.size);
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
