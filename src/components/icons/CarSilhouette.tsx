import type { CSSProperties } from "react";

/**
 * Stand-in for the photography used in the Figma hero: a low, fastback coupe
 * seen in profile. Drawn as an SVG so the project ships without binary assets
 * and still reads correctly in both themes. Drop a real photo into /public and
 * swap this out if needed.
 */
export function CarSilhouette({
  className,
  style,
  gradientId = "ncCarBody",
}: {
  className?: string;
  style?: CSSProperties;
  /** Unique per instance so two silhouettes can share a page safely. */
  gradientId?: string;
}) {
  return (
    <svg
      viewBox="0 0 244 76"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="55%" stopColor="currentColor" stopOpacity="0.78" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Body: long nose, raked screen, fastback tail, arches cut out for the
          wheels so the two shapes read as one car. */}
      <path
        d="M6 58C6 51 9 47 16 45L36 41C46 28 62 19 84 16C108 12 136 13 158 18L192 31L220 38C231 40 236 45 236 53L236 59C236 61 235 62 233 62L208 62A18 18 0 0 0 172 62L84 62A18 18 0 0 0 48 62L9 62C7 62 6 61 6 59Z"
        fill={`url(#${gradientId})`}
      />

      {/* Greenhouse */}
      <path
        d="M70 39L96 20C118 16 140 17 156 21L178 36Z"
        fill="currentColor"
        opacity="0.22"
      />
      {/* Highlight along the shoulder line */}
      <path
        d="M40 40C52 27 66 19 86 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />

      <circle cx="66" cy="62" r="17" fill="currentColor" opacity="0.92" />
      <circle cx="66" cy="62" r="8" fill="currentColor" opacity="0.3" />
      <circle cx="190" cy="62" r="17" fill="currentColor" opacity="0.92" />
      <circle cx="190" cy="62" r="8" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
