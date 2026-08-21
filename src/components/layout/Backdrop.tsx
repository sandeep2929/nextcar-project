/**
 * Static scenery behind the stage: concentric rings, a thin arc above the
 * headline, a fixed starfield and the red floor glow. The stars are generated
 * once at module scope with a seeded sequence so the server and the client
 * always render the same dots.
 */

const RINGS = [0.42, 0.62, 0.86, 1.16, 1.52, 1.94];

const STARS = createStars(90);

function createStars(count: number) {
  let seed = 20250820;
  const random = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };

  return Array.from({ length: count }, (_, index) => ({
    id: index,
    x: `${(random() * 100).toFixed(2)}%`,
    y: `${(random() * 58).toFixed(2)}%`,
    r: random() > 0.85 ? 1.2 : 0.7,
    opacity: Number((0.35 + random() * 0.65).toFixed(2)),
  }));
}

export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--accent) 9%, transparent) 0%, transparent 45%), radial-gradient(90% 60% at 50% 105%, var(--accent-glow) 0%, transparent 60%)",
        }}
      />

      <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
        {RINGS.map((scale) => (
          <span
            key={scale}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
            style={{
              width: `${scale * 62}vmax`,
              height: `${scale * 62}vmax`,
              borderColor: "var(--ring-line)",
            }}
          />
        ))}
      </div>

      {/* One SVG layer rather than ninety animated nodes: same look, far
          cheaper for the compositor. */}
      <svg
        className="absolute inset-0 h-full w-full"
        style={{ animation: "ncTwinkle 7s ease-in-out infinite alternate" }}
      >
        {STARS.map((star) => (
          <circle
            key={star.id}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill="var(--star)"
            opacity={star.opacity}
          />
        ))}
      </svg>

      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        className="absolute left-1/2 top-[7%] h-[150px] w-[46vw] max-w-[760px] -translate-x-1/2"
      >
        <defs>
          <linearGradient id="ncArc" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--ink)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--ink)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M40 250C190 92 420 20 600 20s410 72 560 230"
          fill="none"
          stroke="url(#ncArc)"
          strokeWidth="1.4"
        />
      </svg>

      {/* Edge falloff: the design is almost black at the left and right
          margins, which is what keeps the spotlight reading as a spotlight. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, var(--edge-shade), transparent 22%, transparent 78%, var(--edge-shade))",
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background: "linear-gradient(to top, var(--vignette), transparent)",
        }}
      />

      <div
        className="absolute inset-x-0 bottom-0 h-[26%]"
        style={{
          background:
            "radial-gradient(85% 130% at 66% 118%, var(--road-glow) 0%, transparent 70%)",
          opacity: 0.5,
        }}
      />
    </div>
  );
}
