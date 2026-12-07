"use client";

import { useEffect, useState, type CSSProperties } from "react";

interface SparkleItem {
  id: number;
  top: string;
  left: string;
  size: number;
  dur: number;
  key: number;
}

function createSparkle(id: number): SparkleItem {
  return {
    id,
    top: `${(Math.random() * 88 + 6).toFixed(1)}%`,
    left: `${(Math.random() * 94 + 3).toFixed(1)}%`,
    size: Math.floor(Math.random() * 4) + 9, // от 9 до 12 px
    dur: Number((Math.random() * 2.5 + 5.0).toFixed(2)), // медленно: от 5.0 до 7.5 сек
    key: Math.random(),
  };
}

export function GlowTitle({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [sparkles, setSparkles] = useState<SparkleItem[]>([]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const count = 5;

    for (let i = 0; i < count; i++) {
      const startDelay = Math.random() * 6000;
      const timer = setTimeout(() => {
        setSparkles((prev) => {
          const filtered = prev.filter((item) => item.id !== i);
          return [...filtered, createSparkle(i)];
        });
      }, startDelay);
      timers.push(timer);
    }

    return () => timers.forEach(clearTimeout);
  }, []);

  const handleCycleEnd = (id: number) => {
    setSparkles((prev) =>
      prev.map((item) => (item.id === id ? createSparkle(id) : item))
    );
  };

  return (
    <h1 className={`relative inline-block ${className}`}>
      {text}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {sparkles.map((s) => (
          <svg
            key={`${s.id}-${s.key}`}
            viewBox="0 0 24 24"
            width={s.size}
            height={s.size}
            onAnimationIteration={() => handleCycleEnd(s.id)}
            style={
              {
                top: s.top,
                left: s.left,
                "--s-delay": "0s",
                "--s-dur": `${s.dur}s`,
              } as CSSProperties
            }
            className="title-sparkle"
          >
            <path
              fill="currentColor"
              d="M12 0C12.4 7.8 16.2 11.6 24 12C16.2 12.4 12.4 16.2 12 24C11.6 16.2 7.8 12.4 0 12C7.8 11.6 11.6 7.8 12 0Z"
            />
          </svg>
        ))}
      </span>
    </h1>
  );
}
