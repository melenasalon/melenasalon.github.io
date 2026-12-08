"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";

interface FlashSpark {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: number;
  dur: number;
}

function generateSparks(): FlashSpark[] {
  return Array.from({ length: 14 }, (_, i) => ({
    id: i,
    top: `${(Math.random() * 86 + 7).toFixed(1)}%`,
    left: `${(Math.random() * 86 + 7).toFixed(1)}%`,
    size: Math.floor(Math.random() * 14) + 12, // 12–25 px
    delay: Math.floor(Math.random() * 420), // старт вразнобой в первые 0.42 сек
    dur: Math.floor(Math.random() * 140) + 340, // быстрая вспышка 0.34–0.48 сек
  }));
}

export function MasterPortrait() {
  const [isSnegurochka, setIsSnegurochka] = useState(false);
  const [sparks, setSparks] = useState<FlashSpark[]>([]);
  const [burstId, setBurstId] = useState(0);

  useEffect(() => {
    if (burstId === 0) return;
    const timer = setTimeout(() => setSparks([]), 950);
    return () => clearTimeout(timer);
  }, [burstId]);

  const handleToggle = () => {
    setIsSnegurochka((prev) => !prev);
    setSparks(generateSparks());
    setBurstId((prev) => prev + 1);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isSnegurochka}
      aria-label="Фотография Елены Миненковой"
      className="relative block aspect-[3/4] w-full cursor-default overflow-hidden bg-secondary/50 text-left focus-visible:outline-none"
    >
      <Image
        src="/assets/MElena.jpg"
        alt="Елена Миненкова — мастер студии красоты МЕлена"
        fill
        priority
        unoptimized
        sizes="(max-width: 768px) 90vw, 420px"
        className={`object-cover transition-all duration-1000 ease-out ${
          isSnegurochka
            ? "scale-105 opacity-0 blur-[3px]"
            : "scale-100 opacity-100 blur-0"
        }`}
      />

      <Image
        src="/assets/MElena-snegurochka.jpg"
        alt="Елена Миненкова в образе Снегурочки — студия красоты МЕлена"
        fill
        priority
        unoptimized
        sizes="(max-width: 768px) 90vw, 420px"
        className={`object-cover transition-all duration-1000 ease-out ${
          isSnegurochka
            ? "scale-100 opacity-100 blur-0"
            : "scale-95 opacity-0 blur-[4px]"
        }`}
      />

      {sparks.length > 0 && (
        <span
          key={burstId}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {sparks.map((s) => (
            <svg
              key={s.id}
              viewBox="0 0 24 24"
              width={s.size}
              height={s.size}
              style={
                {
                  top: s.top,
                  left: s.left,
                  "--p-delay": `${s.delay}ms`,
                  "--p-dur": `${s.dur}ms`,
                } as CSSProperties
              }
              className="portrait-sparkle"
            >
              <path
                fill="currentColor"
                d="M12 0C12.4 7.8 16.2 11.6 24 12C16.2 12.4 12.4 16.2 12 24C11.6 16.2 7.8 12.4 0 12C7.8 11.6 11.6 7.8 12 0Z"
              />
            </svg>
          ))}
        </span>
      )}
    </button>
  );
}
