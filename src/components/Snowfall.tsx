"use client";

/**
 * Soft decorative snowfall — CSS-only flakes, no JS animation loops.
 * Purely visual; does not affect interaction.
 */
export function Snowfall() {
  const flakes = Array.from({ length: 16 }, (_, i) => i);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {flakes.map((i) => {
        const left = ((i * 37) % 100) + (i % 7) * 0.3;
        const delay = (i * 0.7) % 12;
        const duration = 16 + (i % 8);
        const size = 2 + (i % 3);
        const opacity = 0.1 + (i % 4) * 0.04;

        return (
          <span
            key={i}
            className="snowflake"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
}
