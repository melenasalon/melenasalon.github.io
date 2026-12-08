"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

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

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-radial from-white/75 via-white/25 to-transparent transition-opacity duration-700 ${
          isFlashing ? "opacity-100" : "opacity-0"
        }`}
      />
    </button>
  );
}
