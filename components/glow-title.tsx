import type { CSSProperties } from "react";

const SPARKLES = [
  { top: "14%", left: "3%", size: 11, delay: "0.2s", dur: "3.4s" },
  { top: "78%", left: "11%", size: 9, delay: "1.5s", dur: "4.1s" },
  { top: "22%", left: "24%", size: 10, delay: "2.6s", dur: "3.7s" },
  { top: "82%", left: "33%", size: 12, delay: "0.9s", dur: "4.4s" },
  { top: "16%", left: "44%", size: 9, delay: "3.1s", dur: "3.5s" },
  { top: "74%", left: "53%", size: 11, delay: "1.8s", dur: "4.0s" },
  { top: "20%", left: "63%", size: 10, delay: "0.5s", dur: "3.8s" },
  { top: "12%", left: "73%", size: 13, delay: "2.2s", dur: "3.3s" },
  { top: "80%", left: "79%", size: 10, delay: "1.1s", dur: "4.2s" },
  { top: "18%", left: "88%", size: 12, delay: "2.9s", dur: "3.6s" },
  { top: "76%", left: "96%", size: 10, delay: "0.7s", dur: "3.9s" },
  { top: "46%", left: "69%", size: 9, delay: "3.4s", dur: "4.3s" },
];

export function GlowTitle({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <h1 className={`relative inline-block ${className}`}>
      {text}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {SPARKLES.map((s, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            width={s.size}
            height={s.size}
            style={
              {
                top: s.top,
                left: s.left,
                "--s-delay": s.delay,
                "--s-dur": s.dur,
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
