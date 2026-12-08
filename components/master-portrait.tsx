"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export function MasterPortrait() {
  const [isSnegurochka, setIsSnegurochka] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  useEffect(() => {
    if (!isFlashing) return;
    const timer = setTimeout(() => setIsFlashing(false), 750);
    return () => clearTimeout(timer);
  }, [isFlashing]);

  const handleToggle = () => {
    setIsSnegurochka((prev) => !prev);
    setIsFlashing(true);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isSnegurochka}
      aria-label={
        isSnegurochka
          ? "Вернуть обычный портрет Елены"
          : "Нажмите, чтобы превратить Елену в Снегурочку"
      }
      className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden bg-secondary/50 text-left focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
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
            : "scale-100 opacity-100 blur-0 group-hover:scale-[1.02]"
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
            ? "scale-100 opacity-100 blur-0 group-hover:scale-[1.02]"
            : "scale-95 opacity-0 blur-[4px]"
        }`}
      />

      {/* Мягкая жемчужно-белая вспышка, которая полностью исчезает */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-radial from-white/75 via-white/25 to-transparent transition-opacity duration-700 ${
          isFlashing ? "opacity-100" : "opacity-0"
        }`}
      />

      <span className="pointer-events-none absolute right-3.5 bottom-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-foreground/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
        <Sparkles className="size-3.5 text-primary" />
        {isSnegurochka ? "Обычный образ" : "Новогоднее чудо"}
      </span>
    </button>
  );
}
