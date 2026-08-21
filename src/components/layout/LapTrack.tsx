"use client";

import { LAPS } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Horizontal position of each marker, in percent of the track width, and the
 * height of the road under it, in percent of the track height. Both the dots
 * and the SVG path below are driven by these numbers, so a marker can never
 * drift off the road.
 */
const MARKER_X = [10.7, 29, 48, 68, 86.5];
const MARKER_Y = [53, 43, 36, 28, 8];

/**
 * The road: a flat run under each marker joined by a short rise, matching the
 * stepped profile in the design. Because the SVG is drawn with a `0 0 1000
 * 100` viewBox and `preserveAspectRatio="none"`, one Y unit is one percent of
 * the track height — the same units as `MARKER_Y`.
 */
const ROAD =
  "M0 56 C 40 56 62 53 107 53 C 172 53 218 43 290 43 " +
  "C 362 43 408 36 480 36 C 560 36 604 28 680 28 " +
  "C 762 28 802 8 865 8 L1000 6";

/** Where the dotted leader lines stop, just above the labels. */
const LABEL_TOP = 70;

type LapTrackProps = {
  activeLap: number;
};

/**
 * The rising dashed "road" along the bottom of the design. It is decorative in
 * the Figma; here it doubles as a progress meter for the whole journey.
 */
export function LapTrack({ activeLap }: LapTrackProps) {
  return (
    <div className="relative z-10 h-[clamp(112px,21vh,196px)] w-full shrink-0">
      <svg
        viewBox="0 0 1000 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          {/* The wash under the road is a smoky maroon in the design, not a
              saturated red: sampled off the frames it sits near rgb(49,24,21),
              so green and blue are lifted well off zero. Painting `--accent`
              at low alpha over black instead gives rgb(50,2,1), which reads as
              neon. `--road-glow` carries the desaturated colour.

              It also leans right, following the road as it climbs, rather than
              pooling in the centre. */}
          <linearGradient id="ncRoadGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--road-glow)" stopOpacity="1" />
            <stop offset="32%" stopColor="var(--road-glow)" stopOpacity="0.4" />
            <stop offset="70%" stopColor="var(--road-glow)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--road-glow)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={`${ROAD} L1000 100 L0 100 Z`} fill="url(#ncRoadGlow)" />
        <path
          d={ROAD}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeDasharray="11 9"
          strokeLinecap="round"
          className="nc-track-dash"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="absolute inset-0">
        {LAPS.map((lap, index) => {
          const isActive = index === activeLap;
          const isDone = index < activeLap;

          return (
            <li
              key={lap.id}
              className="absolute inset-y-0 -translate-x-1/2"
              style={{ left: `${MARKER_X[index]}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute left-1/2 w-px -translate-x-1/2 border-l border-dashed border-hairline"
                style={{
                  top: `${MARKER_Y[index]}%`,
                  height: `${LABEL_TOP - MARKER_Y[index]}%`,
                }}
              />

              <span
                aria-hidden="true"
                className={cn(
                  // Markers read as small spheres in the design: a lighter rim
                  // ring around a darker centre, and a glow on the live one.
                  "absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500",
                  "ring-1 ring-inset",
                  isActive
                    ? "h-[18px] w-[18px] bg-accent ring-white/25 shadow-[0_0_20px_2px_var(--accent-glow)]"
                    : isDone
                      ? "h-4 w-4 bg-accent/50 ring-white/15"
                      : "h-4 w-4 bg-ink/30 ring-ink/25",
                )}
                style={{
                  top: `${MARKER_Y[index]}%`,
                  boxShadow: isActive
                    ? undefined
                    : "inset 0 1px 0 color-mix(in srgb, var(--ink) 30%, transparent)",
                }}
              />

              <div className="absolute left-1/2 w-[18vw] max-w-[150px] -translate-x-1/2 text-center" style={{ top: `${LABEL_TOP + 4}%` }}>
                <p
                  className={cn(
                    "text-[10px] tracking-[0.06em] transition-colors sm:text-[12px] lg:text-[13px]",
                    isActive
                      ? "font-bold text-ink"
                      : "font-semibold text-ink-faint",
                  )}
                >
                  {lap.name}
                </p>
                <p
                  className={cn(
                    "mt-1 hidden text-[10px] transition-colors sm:block sm:text-[11px] lg:text-[12.5px]",
                    isActive ? "text-ink" : "text-ink-faint",
                  )}
                >
                  {lap.zone}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
