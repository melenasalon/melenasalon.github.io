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
  kind: "bunny" | "santa";
}

interface DroppedSack {
  x: number;
  dir: 1 | -1;
  opacity: number;
  dropProgress: number;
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
    const height = (canvas.height = 116);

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
    let droppedSacks: DroppedSack[] = [];

    const bunny = {
      active: false,
      x: -40,
      y: height - 20,
      dir: 1 as 1 | -1,
      phase: 0,
      jumpAmp: 15,
    };

    const santa = {
      active: false,
      x: -50,
      y: height - 20,
      dir: 1 as 1 | -1,
      phase: 0,
      hasSack: true,
      fleeing: false,
      lastStepHalf: -1,
    };

    let nextCharacter: "bunny" | "santa" = "bunny";
    let nextSpawnTime = performance.now() + 3500;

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
      const px = ((clientX - rect.left) * width) / rect.width;
      const py = ((clientY - rect.top) * height) / rect.height;
      return (
        Math.abs(px - bunny.x) <= 26 && Math.abs(py - (bunny.y - 12)) <= 24
      );
    };

    const isPointOnSanta = (clientX: number, clientY: number) => {
      if (!santa.active || !canvas) return false;
      const rect = canvas.getBoundingClientRect();
      const px = ((clientX - rect.left) * width) / rect.width;
      const py = ((clientY - rect.top) * height) / rect.height;
      return (
        Math.abs(px - santa.x) <= 26 && Math.abs(py - (santa.y - 22)) <= 28
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isPointOnBunny(e.clientX, e.clientY)) {
        bunny.dir = (bunny.dir * -1) as 1 | -1;
        bunny.phase = 0.05;
        bunny.jumpAmp = 38;
        if (bunny.x > 10 && bunny.x < width - 10) {
          footprints.push({
            x: bunny.x,
            depth: 6,
            opacity: 0.95,
            dir: bunny.dir,
            kind: "bunny",
          });
        }
        return;
      }

      if (isPointOnSanta(e.clientX, e.clientY) && !santa.fleeing) {
        santa.fleeing = true;
        if (santa.hasSack) {
          santa.hasSack = false;
          droppedSacks.push({
            x: santa.x - santa.dir * 10,
            dir: santa.dir,
            opacity: 1,
            dropProgress: 0,
          });
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!canvas) return;
      const hover =
        isPointOnBunny(e.clientX, e.clientY) ||
        (isPointOnSanta(e.clientX, e.clientY) && !santa.fleeing);
      canvas.style.cursor = hover ? "pointer" : "default";
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      baseDrift = createBaseDrift(width);
      drift = baseDrift.map((h) => h + Math.random() * 4);
      footprints = [];
      droppedSacks = [];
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
        if (Math.abs(fp.x - x) < 28) fp.opacity -= 0.08;
      }
      for (const sack of droppedSacks) {
        if (Math.abs(sack.x - x) < 32 && sack.dropProgress >= 1) {
          sack.opacity -= 0.025;
        }
      }
    };

    const drawBunny = (x: number, y: number, dir: 1 | -1, hopSin: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.rotate((hopSin - 0.35) * -0.22);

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
    const drawSackShape = (
      x: number,
      y: number,
      dir: 1 | -1,
      opacity: number,
      tilt = -0.25
    ) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, opacity);
      ctx.translate(x, y);
      ctx.scale(dir, 1);
      ctx.rotate(tilt);

      ctx.shadowColor = "rgba(90, 60, 45, 0.4)";
      ctx.shadowBlur = 5;

      ctx.fillStyle = "#b91c1c";
      ctx.beginPath();
      ctx.ellipse(0, 0, 8.5, 10.5, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#991b1b";
      ctx.beginPath();
      ctx.moveTo(-3.5, -9);
      ctx.lineTo(3.5, -9);
      ctx.lineTo(5, -13.5);
      ctx.lineTo(-5, -13.5);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#f5d08a";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, -9.2);
      ctx.lineTo(4, -9.2);
      ctx.stroke();

      ctx.restore();
    };

    const drawSanta = (
      x: number,
      y: number,
      dir: 1 | -1,
      phase: number,
      hasSack: boolean,
      fleeing: boolean
    ) => {
      const stride = Math.sin(phase);
      const bob = Math.abs(stride) * (fleeing ? 3.5 : 1.8);

      ctx.save();
      ctx.translate(x, y - bob);
      ctx.scale(dir, 1);
      if (fleeing) ctx.rotate(0.14);

      if (hasSack) {
        drawSackShape(-11, -22 + Math.cos(phase * 2) * 1.2, 1, 1, -0.35);
      }

      ctx.shadowColor = "rgba(95, 70, 50, 0.45)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 2;

      ctx.fillStyle = "#3b2f2a";
      ctx.beginPath();
      ctx.ellipse(-3 + stride * 5, -2.5, 4.2, 2.3, 0, 0, Math.PI * 2);
      ctx.ellipse(3 - stride * 5, -2.5, 4.2, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#c81e1e";
      ctx.beginPath();
      ctx.moveTo(-10, -4);
      ctx.lineTo(10, -4);
      ctx.lineTo(7, -27);
      ctx.lineTo(-7, -27);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-10.5, -6.5, 21, 3.2);
      ctx.fillRect(1.5, -26, 3, 20);

      ctx.fillStyle = "#7f1d1d";
      ctx.fillRect(-8, -17, 16, 2.6);
      ctx.fillStyle = "#f5d08a";
      ctx.fillRect(1, -17.4, 3.4, 3.4);

      ctx.strokeStyle = "#c81e1e";
      ctx.lineWidth = 4.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(2, -23);
      ctx.lineTo(8 - stride * 3, -16);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(8.5 - stride * 3, -15.5, 2.5, 0, Math.PI * 2);
      ctx.fill();

      if (!fleeing) {
        ctx.strokeStyle = "#e8c484";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(10 - stride * 3, -34);
        ctx.lineTo(10 - stride * 3, 1);
        ctx.stroke();
      }

      ctx.fillStyle = "#fde2cf";
      ctx.beginPath();
      ctx.arc(1, -31, 4.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-2, -30);
      ctx.quadraticCurveTo(8, -28, 7, -18);
      ctx.quadraticCurveTo(1, -15, -3, -22);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#c81e1e";
      ctx.beginPath();
      ctx.moveTo(-4, -33);
      ctx.lineTo(6, -33);
      ctx.lineTo(-4, -41);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-4.8, -35, 11.2, 2.8);
      ctx.beginPath();
      ctx.arc(-5, -41, 2.3, 0, Math.PI * 2);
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
        ctx.fillStyle = `rgba(175, 152, 124, ${fp.opacity * 0.58})`;

        if (fp.kind === "bunny") {
          ctx.beginPath();
          ctx.ellipse(-4, 0, 3.8, 1.5, 0, 0, Math.PI * 2);
          ctx.ellipse(2, 1.8, 3.6, 1.4, 0, 0, Math.PI * 2);
          ctx.ellipse(7, -0.5, 2.2, 1.1, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, 5.2, 2.1, 0, 0, Math.PI * 2);
          ctx.fill();
        }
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

      for (const fp of footprints) fp.opacity -= 0.0012 * dt;
      footprints = footprints.filter((fp) => fp.opacity > 0.01);
      drawFootprints();

      for (const sack of droppedSacks) {
        if (sack.dropProgress < 1) {
          sack.dropProgress = Math.min(1, sack.dropProgress + 0.08 * dt);
        } else {
          sack.opacity -= 0.0014 * dt;
        }
        const snowH = getSnowHeightAt(sack.x);
        const dropOffset = (1 - sack.dropProgress) * -18;
        const sackY = height - snowH - 4 + dropOffset;
        drawSackShape(sack.x, sackY, sack.dir, sack.opacity, 0.65);
      }
      droppedSacks = droppedSacks.filter((s) => s.opacity > 0.01);

      if (!bunny.active && !santa.active && now >= nextSpawnTime) {
        const dir = (Math.random() < 0.5 ? 1 : -1) as 1 | -1;
        if (nextCharacter === "bunny") {
          bunny.active = true;
          bunny.dir = dir;
          bunny.x = dir === 1 ? -30 : width + 30;
          bunny.phase = 0;
          bunny.jumpAmp = 15;
          nextCharacter = "santa";
        } else {
          santa.active = true;
          santa.dir = dir;
          santa.x = dir === 1 ? -45 : width + 45;
          santa.phase = 0;
          santa.hasSack = true;
          santa.fleeing = false;
          santa.lastStepHalf = -1;
          nextCharacter = "bunny";
        }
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
              kind: "bunny",
            });
          }
        }

        const snowH = getSnowHeightAt(bunny.x);
        bunny.y = height - snowH + 2 - hopSin * bunny.jumpAmp;
        drawBunny(bunny.x, bunny.y, bunny.dir, hopSin);

        if (
          (bunny.dir === 1 && bunny.x > width + 40) ||
          (bunny.dir === -1 && bunny.x < -40)
        ) {
          bunny.active = false;
          nextSpawnTime = now + 9000 + Math.random() * 9000;
        }
      }

      if (santa.active) {
        santa.phase += (santa.fleeing ? 0.24 : 0.09) * dt;
        const speed = (santa.fleeing ? 3.2 : 0.72) * dt;
        santa.x += santa.dir * speed;

        const halfStep = Math.floor(santa.phase / Math.PI);
        if (halfStep !== santa.lastStepHalf) {
          santa.lastStepHalf = halfStep;
          if (santa.x > 10 && santa.x < width - 10) {
            footprints.push({
              x: santa.x,
              depth: 5 + Math.random() * 2,
              opacity: 0.9,
              dir: santa.dir,
              kind: "santa",
            });
          }
        }

        const snowH = getSnowHeightAt(santa.x);
        santa.y = height - snowH + 3;
        drawSanta(
          santa.x,
          santa.y,
          santa.dir,
          santa.phase,
          santa.hasSack,
          santa.fleeing
        );

        if (
          (santa.dir === 1 && santa.x > width + 55) ||
          (santa.dir === -1 && santa.x < -55)
        ) {
          santa.active = false;
          nextSpawnTime = now + 9000 + Math.random() * 9000;
        }
      }

    let isVisible = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          lastTime = performance.now();
          if (!bunny.active && !santa.active) {
            nextSpawnTime = Math.min(nextSpawnTime, lastTime + 2000);
          }
          animationId = requestAnimationFrame(draw);
        } else if (!nowVisible && isVisible) {
          isVisible = false;
          cancelAnimationFrame(animationId);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <canvas
ref={canvasRef}
aria-hidden="true"
className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[116px] w-full"
/>
);
}
