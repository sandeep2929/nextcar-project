"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Size = "sm" | "md" | "lg";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon: ReactNode;
  size?: Size;
  active?: boolean;
  tone?: "default" | "accent";
  tooltipSide?: "left" | "right" | "bottom" | "bottom-end" | "none";
  /** Defaults to `label`; the rails use the longer "Click for …" wording. */
  tooltip?: string;
};

const SIZES: Record<Size, string> = {
  sm: "h-8 w-8 [&_svg]:h-3.5 [&_svg]:w-3.5",
  md: "h-10 w-10 [&_svg]:h-4 [&_svg]:w-4 sm:h-11 sm:w-11 sm:[&_svg]:h-[18px] sm:[&_svg]:w-[18px]",
  lg: "h-12 w-12 [&_svg]:h-[18px] [&_svg]:w-[18px] xl:h-14 xl:w-14 xl:[&_svg]:h-5 xl:[&_svg]:w-5",
};

const TOOLTIP_POSITION = {
  left: "right-full top-1/2 mr-3.5 -translate-y-1/2",
  right: "left-full top-1/2 ml-3.5 -translate-y-1/2",
  bottom: "left-1/2 top-full mt-3 -translate-x-1/2",
  "bottom-end": "right-0 top-full mt-3",
  none: "",
};

/**
 * Which edge the pointer sits on, given where the bubble is — plus which two
 * of its sides get the outline. The nub is a square rotated 45°, so only the
 * two edges meeting at the outward-pointing corner should be stroked; the
 * other two sit under the bubble and must stay bare, otherwise the outline
 * closes into a visible diamond.
 */
const TAIL_POSITION = {
  left: "left-full top-1/2 -translate-x-1/2 -translate-y-1/2 border-t border-r",
  right:
    "right-full top-1/2 translate-x-1/2 -translate-y-1/2 border-b border-l",
  bottom:
    "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2 border-t border-l",
  "bottom-end": "bottom-full right-5 translate-y-1/2 border-t border-l",
  none: "",
};

/**
 * The circular control used all over the design: side rails, header actions
 * and the milestone dots. The label doubles as the accessible name and as the
 * hover tooltip so there is a single source of truth.
 *
 * The Figma draws these as small glass spheres rather than flat chips — lit
 * from above, with a bright rim across the top and a diffuse halo bleeding
 * into the background. That is three layers: a radial fill, an inset rim
 * highlight paired with an inset floor shadow, and an outer glow. All three
 * are theme tokens so light mode can dial the whole treatment down.
 *
 * `tone="accent"` is the filled red button (the confirm action). `active` is
 * the quieter "you are here" state the rails use — an accent outline over the
 * usual sphere, as in the Figma.
 */
export function IconButton({
  label,
  icon,
  size = "md",
  active = false,
  tone = "default",
  tooltipSide = "none",
  tooltip,
  className,
  ...rest
}: IconButtonProps) {
  const isPlain = tone !== "accent";

  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-label={label}
        aria-pressed={active || undefined}
        className={cn(
          "relative inline-flex items-center justify-center rounded-full transition-all duration-200",
          "hover:-translate-y-0.5",
          SIZES[size],
          tone === "accent"
            ? "bg-accent text-accent-ink shadow-[0_10px_24px_-8px_var(--accent-glow),0_0_26px_-6px_var(--accent-glow)]"
            : "text-ink",
          className,
        )}
        style={
          isPlain
            ? { background: "var(--orb)", boxShadow: "var(--orb-shadow)" }
            : undefined
        }
        {...rest}
      >
        {/* Rim light. Its own layer so hover can brighten it without touching
            the fill, and so the icon still paints above it. */}
        {isPlain && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full opacity-90 transition-opacity duration-200 group-hover:opacity-100"
            style={{ boxShadow: "var(--orb-rim)" }}
          />
        )}
        {/* "You are here" outline. A layer rather than `ring-*`, because the
            orb's halo is an inline `boxShadow` and a ring utility on the same
            element would be overwritten by it. */}
        {isPlain && active && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-full border border-accent"
          />
        )}
        <span className="relative inline-flex">{icon}</span>
      </button>

      {tooltipSide !== "none" && (
        <span
          role="tooltip"
          className={cn(
            "pointer-events-none absolute z-30 whitespace-nowrap rounded-full",
            "border border-accent/70 px-4 py-2.5 text-[13px] font-medium text-ink",
            "opacity-0 shadow-[var(--shadow-lift)] backdrop-blur-md",
            "transition-opacity duration-200",
            "group-hover:opacity-100 group-focus-within:opacity-100",
            TOOLTIP_POSITION[tooltipSide],
          )}
          style={{ background: "var(--tooltip)" }}
        >
          {/* Pointer: a rotated square carrying the same fill and border. The
              bubble paints over its two inner edges, leaving a clean nub. */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute h-[9px] w-[9px] rotate-45 rounded-[1px] border-accent/70",
              TAIL_POSITION[tooltipSide],
            )}
            style={{ background: "var(--tooltip)" }}
          />
          <span className="relative">{tooltip ?? label}</span>
        </span>
      )}
    </span>
  );
}
