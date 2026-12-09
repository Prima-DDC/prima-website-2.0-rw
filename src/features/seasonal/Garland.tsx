import type { CSSProperties } from "react";

// Navy is out: it vanishes against the navy hero the garland hangs over.
const COLOURS = ["#d12b2b", "#e0a526", "#018f55", "#8fb8de"];

// Every sixth light is a bauble on a longer string, for a little variety.
const LIGHTS = Array.from({ length: 31 }, (_, i) => ({
  colour: COLOURS[i % COLOURS.length],
  bauble: i % 6 === 3,
}));

/**
 * A string of lights hanging under the header. Decorative only: it sits
 * outside the tab order and ignores the pointer.
 */
export function Garland() {
  return (
    <div className="garland" aria-hidden>
      {LIGHTS.map((light, i) => (
        <span
          key={i}
          className={light.bauble ? "garland-bulb garland-bauble" : "garland-bulb"}
          style={
            {
              background: light.colour,
              boxShadow: `0 0 7px ${light.colour}`,
              animationDelay: `${((i * 137) % 2600) / 1000}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
