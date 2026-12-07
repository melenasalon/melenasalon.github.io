import type { CSSProperties } from "react";

export function GlowTitle({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <h1 className={className} aria-label={text}>
      {Array.from(text).map((char, index) => {
        if (char === " ") {
          return <span key={index}> </span>;
        }
        const delay = ((index * 1.9 + (index % 3) * 0.7) % 6.5).toFixed(1);
        const duration = (5.2 + (index % 4) * 1.1).toFixed(1);

        return (
          <span
            key={index}
            aria-hidden="true"
            style={
              {
                "--l-delay": `${delay}s`,
                "--l-dur": `${duration}s`,
              } as CSSProperties
            }
            className="glow-letter"
          >
            {char}
          </span>
        );
      })}
    </h1>
  );
}
