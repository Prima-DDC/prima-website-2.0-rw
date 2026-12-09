import type { CSSProperties } from "react";

/**
 * Deterministic pseudo-random in [0, 1): the flakes must come out the same
 * on the server and in the browser, so Math.random is not an option.
 */
function rand(i: number, salt: number): number {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

const FLAKES = Array.from({ length: 55 }, (_, i) => ({
  left: rand(i, 1) * 100,
  size: 3 + rand(i, 2) * 6,
  duration: 10 + rand(i, 3) * 14,
  // Negative delays start the fall mid-flight, so no empty first screen.
  delay: -rand(i, 4) * 24,
  drift: Math.round((rand(i, 5) - 0.5) * 140),
  opacity: 0.4 + rand(i, 6) * 0.5,
}));

/** Snow drifting down the whole page, behind the header and never clickable. */
export function Snowfall() {
  return (
    <div
      aria-hidden
      className="snowfall pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              left: `${f.left.toFixed(3)}%`,
              width: `${f.size.toFixed(2)}px`,
              height: `${f.size.toFixed(2)}px`,
              opacity: f.opacity.toFixed(3),
              animationDuration: `${f.duration.toFixed(2)}s`,
              animationDelay: `${f.delay.toFixed(2)}s`,
              "--drift": `${f.drift}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
