import { useMemo } from "react";

const COUNT = 46;

function seeded(index) {
  const value = Math.sin((index + 1) * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

export default function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, index) => {
        const a = seeded(index);
        const b = seeded(index + 31);
        const c = seeded(index + 67);
        const size = 2.2 + a * 4.2;
        const duration = 15 + b * 15;
        const delay = -(c * duration);
        const drift = (a - 0.5) * 90;
        const opacity = 0.22 + b * 0.34;
        return {
          left: `${(seeded(index + 97) * 100).toFixed(2)}%`,
          size: `${size.toFixed(2)}px`,
          duration: `${duration.toFixed(2)}s`,
          delay: `${delay.toFixed(2)}s`,
          drift: `${drift.toFixed(1)}px`,
          opacity: opacity.toFixed(2),
        };
      }),
    []
  );

  return (
    <div className="aw-snowfall" aria-hidden="true">
      {flakes.map((flake, index) => (
        <i
          key={index}
          style={{
            "--x": flake.left,
            "--s": flake.size,
            "--d": flake.duration,
            "--dl": flake.delay,
            "--drift": flake.drift,
            "--o": flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
