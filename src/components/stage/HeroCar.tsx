import Image from "next/image";

import { HERO_PHOTO } from "@/lib/media";

/**
 * The spotlit circle from the hero. The beam drops from the top of the screen
 * — passing behind the masthead, as in the Figma — and flares out to the width
 * of the circle. Everything is sized from `--car-size` so the beam, the glow
 * and the disc stay in proportion at every breakpoint. `compact` shrinks the
 * whole group to make room for the spec readouts.
 */
export function HeroCar({ compact = false }: { compact?: boolean }) {
  const size = compact
    ? "clamp(120px, min(15.5vw, 26vh), 240px)"
    : "clamp(150px, min(18.5vw, 34vh), 340px)";

  return (
    <div
      className="relative grid place-items-center"
      style={{ ["--car-size" as string]: size }}
    >
      {/* Light beam. Sits behind the disc, so the two overlap the way the
          spotlight does in the design. */}
      <Beam />

      {/* Soft bloom where the beam lands. */}
      <span
        aria-hidden="true"
        className="absolute h-[calc(var(--car-size)*1.7)] w-[calc(var(--car-size)*1.7)] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--spotlight) 0%, transparent 62%)",
          opacity: 0.45,
        }}
      />

      <div
        className="relative aspect-square w-[var(--car-size)] overflow-hidden rounded-full"
        style={{
          background:
            "radial-gradient(125% 95% at 50% -12%, var(--photo-sky) 0%, var(--photo-from) 40%, var(--photo-to) 100%)",
          boxShadow:
            "0 0 90px -6px var(--spotlight), 0 30px 60px -25px rgba(0,0,0,0.8)",
        }}
      >
        <Image
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          fill
          priority
          sizes="(max-width: 640px) 60vw, 340px"
          className="object-cover"
        />

        {/* Lens vignette so the disc reads as a photograph, not a swatch. The
            gradient behind the image stays as the decode-time backdrop. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow:
              "inset 0 -44px 60px -30px rgba(0,0,0,0.75), inset 0 12px 40px -20px rgba(255,255,255,0.28)",
          }}
        />
      </div>
    </div>
  );
}

/**
 * The cone itself. The blur lives on the wrapper and the clip on the child
 * because CSS applies `filter` before `clip-path` — blurring a clipped element
 * directly just gets the soft edge trimmed straight back off, which is what
 * left the beam with visible hard sides.
 */
function Beam() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[42%] left-1/2 h-[68vh] w-[calc(var(--car-size)*1.25)] -translate-x-1/2"
      style={{ filter: "blur(9px)" }}
    >
      <span
        className="block h-full w-full"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--beam) 35%, transparent) 30%, var(--beam) 100%)",
          clipPath: "polygon(46.5% 0, 53.5% 0, 100% 100%, 0 100%)",
        }}
      />
    </span>
  );
}
