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

interface Footprint {
  x: number;
  depth: number;
  opacity: number;
  dir: 1 | -1;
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
    const height = (canvas.height = 112);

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
        return Math.max(12, 19 + wave1 + wave2 + wave3);
      });
    };

    let baseDrift = createBaseDrift(width);
    let drift = baseDrift.map((h) => h + Math.random() * 4);
    let footprints: Footprint[] = [];

    const bunny = {
      active: false,
      x: -40,
      y: height - 20,
      dir: 1 as 1 | -1,
      phase: 0,
      jumpAmp: 15,
      nextSpawn: performance.now() + 4000,
    };

    const getSnowHeightAt = (x: number) => {
      const col = Math.min(
        drift.length - 1,
        Math.max(0, Math.floor(x / step))
      );
      return drift[col] ?? 16;
    };

    const isPointOnBunny = (clientX: number, clientY: number) => {
      if (!bunny.active || !canvas) return false;
      const rect = canvas.getBoundingClientRect();
      const scaleX = width / rect.width;
      const scaleY = height / rect.height;
      const px = (clientX - rect.left) * scaleX;
      const py = (clientY - rect.top) * scaleY;
      return (
        Math.abs(px - bunny.x) <= 26 && Math.abs(py - (bunny.y - 12)) <= 24
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!isPointOnBunny(e.clientX, e.clientY)) return;
      bunny.dir = (bunny.dir * -1) as 1 | -1;
      bunny.phase = 0.05;
      bunny.jumpAmp = 38;
      if (bunny.x > 10 && bunny.x < width - 10) {
        footprints.push({
          x: bunny.x,
          depth: 6,
          opacity: 0.95,
          dir: bunny.dir,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!canvas) return;
      canvas.style.cursor = isPointOnBunny(e.clientX, e.clientY)
        ? "pointer"
        : "default";
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      baseDrift = createBaseDrift(width);
      drift = baseDrift.map((h) => h + Math.random() * 4);
      footprints = [];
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

      for (const fp of footprints) {
        if (Math.abs(fp.x - x) < 28) {
          fp.opacity -= 0.08;
        }
      }
    };

    const drawBunny = (
      x: number,
      y: number,
      dir: 1 | -1,
      hopSin: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);

      const tilt = (hopSin - 0.35) * -0.22;
      ctx.rotate(tilt);

      ctx.shadowColor = "rgba(130, 105, 78, 0.5)";
      ctx.shadowBlur = 7;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = "#ffffff";

      ctx.beginPath();
      ctx.arc(-13, -5, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-7 - hopSin * 4, -2 + hopSin * 2, 5.5, 2.6, -0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(-1, -7, 10.5 + hopSin * 1.5, 6.8 - hopSin * 0.8, -0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(8 + hopSin * 3, -3 + hopSin * 1.5, 4.2, 2.1, 0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(9, -13, 5.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(5 - hopSin * 2, -22, 2.1, 7.2, -0.28 - hopSin * 0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(8 - hopSin * 1.5, -23, 2.2, 7.5, -0.12 - hopSin * 0.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(85, 68, 52, 0.85)";
      ctx.beginPath();
      ctx.arc(11.2, -13.6, 1.05, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawFootprints = () => {
      for (const fp of footprints) {
        if (fp.opacity <= 0.01) continue;
        const snowH = getSnowHeightAt(fp.x);
        const y = height - snowH + fp.depth;

        ctx.save();
        ctx.translate(fp.x, y);
        ctx.scale(fp.dir, 1);
        ctx.fillStyle = `rgba(175, 152, 124, ${fp.opacity * 0.55})`;

        ctx.beginPath();
        ctx.ellipse(-4, 0, 3.8, 1.5, 0, 0, Math.PI * 2);
        ctx.ellipse(2, 1.8, 3.6, 1.4, 0, 0, Math.PI * 2);
        ctx.ellipse(7, -0.5, 2.2, 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000) * 60;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (Math.random() < 0.15 * dt) {
        addSnowToDrift(Math.random() * width, Math.random() * 4 + 3);
      }

      const meltRate = 0.015 * dt;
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

      for (const fp of footprints) {
        fp.opacity -= 0.0012 * dt;
      }
      footprints = footprints.filter((fp) => fp.opacity > 0.01);
      drawFootprints();

      if (!bunny.active && now >= bunny.nextSpawn) {
        bunny.active = true;
        bunny.dir = Math.random() < 0.5 ? 1 : -1;
        bunny.x = bunny.dir === 1 ? -30 : width + 30;
        bunny.phase = 0;
        bunny.jumpAmp = 15;
      }

      if (bunny.active) {
        const isHighJump = bunny.jumpAmp > 20;
        bunny.phase += (isHighJump ? 0.085 : 0.1) * dt;
        const hopSin = Math.sin(bunny.phase);
        const speed = ((isHighJump ? 1.55 : 1.1) + hopSin * 1.35) * dt;
        bunny.x += bunny.dir * speed;

        if (bunny.phase >= Math.PI) {
          bunny.phase = 0;
          bunny.jumpAmp = 15;
          if (bunny.x > 10 && bunny.x < width - 10) {
            footprints.push({
              x: bunny.x,
              depth: 4 + Math.random() * 3,
              opacity: 0.85,
              dir: bunny.dir,
            });
          }
        }

        const snowH = getSnowHeightAt(bunny.x);
        const jumpHeight = hopSin * bunny.jumpAmp;
        bunny.y = height - snowH + 2 - jumpHeight;

        drawBunny(bunny.x, bunny.y, bunny.dir, hopSin);

        if (
          (bunny.dir === 1 && bunny.x > width + 40) ||
          (bunny.dir === -1 && bunny.x < -40)
        ) {
          bunny.active = false;
          bunny.nextSpawn = now + 14000 + Math.random() * 16000;
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 w-full"
    />
  );
}
