"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";

export function MasterPortrait() {
  const [isSnegurochka, setIsSnegurochka] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleToggle = () => {
    setIsSnegurochka((prev) => !prev);
    setBurstKey((k) => k + 1);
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
      className="group relative mx-auto block aspect-[3/4] w-full max-w-sm cursor-pointer overflow-hidden rounded-[2rem] border border-primary/35 bg-card shadow-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      {/* Обычное фото Елены */}
      <Image
        src="/assets/MElena.jpg"
        alt="Елена Миненкова — мастер студии красоты МЕлена"
        fill
        priority
        sizes="(max-width: 768px) 90vw, 384px"
        className={`object-cover transition-all duration-1000 ease-out ${
          isSnegurochka
            ? "scale-105 opacity-0 blur-[3px]"
            : "scale-100 opacity-100 blur-0 group-hover:scale-[1.02]"
        }`}
      />

      {/* Фото Снегурочки от Nano Banana */}
      <Image
        src="/assets/MElena-snegurochka.jpg"
        alt="Елена Миненкова в образе Снегурочки — студия красоты МЕлена"
        fill
        sizes="(max-width: 768px) 90vw, 384px"
        className={`object-cover transition-all duration-1000 ease-out ${
          isSnegurochka
            ? "scale-100 opacity-100 blur-0 group-hover:scale-[1.02]"
            : "scale-95 opacity-0 blur-[4px]"
        }`}
      />

      {/* Вспышка волшебного сияния в момент превращения */}
      {burstKey > 0 && (
        <span
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-out fade-out duration-1000 bg-radial from-white/80 via-primary/30 to-transparent"
        />
      )}

      {/* Ненавязчивый значок-подсказка в углу */}
      <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-foreground/65 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
        <Sparkles className="size-3.5 text-primary" />
        {isSnegurochka ? "Обычный образ" : "Новогоднее чудо"}
      </span>
    </button>
  );
}
