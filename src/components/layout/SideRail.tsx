"use client";

import type { ReactNode } from "react";

import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/cn";

export type RailItem = {
  id: string;
  label: string;
  icon: ReactNode;
  onSelect: () => void;
  active?: boolean;
};

type SideRailProps = {
  side: "left" | "right";
  items: RailItem[];
};

/**
 * Vertical rail of circular controls sitting on a dashed arc, mirrored on
 * both edges of the stage. On narrow screens the rails collapse into a single
 * horizontal bar (see `MobileRail`) so nothing overlaps the content.
 */
export function SideRail({ side, items }: SideRailProps) {
  const isLeft = side === "left";

  return (
    <nav
      aria-label={`${isLeft ? "Primary" : "Secondary"} navigation`}
      className={cn(
        "absolute top-1/2 z-20 hidden -translate-y-1/2 lg:block",
        isLeft ? "left-[6.5%] xl:left-[9%]" : "right-[6.5%] xl:right-[9%]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1/2 h-[300px] w-[62px] -translate-y-1/2",
          isLeft ? "-left-12" : "-right-12",
        )}
      >
        <svg viewBox="0 0 62 300" className="h-full w-full">
          <path
            d={isLeft ? "M58 6C6 66 6 234 58 294" : "M4 6C56 66 56 234 4 294"}
            fill="none"
            stroke="var(--hairline)"
            strokeWidth="1.3"
            strokeDasharray="7 9"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <ul className="relative flex flex-col gap-4 xl:gap-5">
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cn(
              "flex",
              index === 1 && (isLeft ? "-translate-x-2.5" : "translate-x-2.5"),
            )}
          >
            <IconButton
              label={item.label}
              icon={item.icon}
              size="lg"
              active={item.active}
              onClick={item.onSelect}
              tooltip={`Click for ${item.label}`}
              tooltipSide={isLeft ? "right" : "left"}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Compact version of both rails, shown below the lg breakpoint. */
export function MobileRail({ items }: { items: RailItem[] }) {
  return (
    <nav
      aria-label="Navigation"
      className="relative z-20 flex shrink-0 justify-center px-4 pb-3 lg:hidden"
    >
      <ul className="flex items-center gap-2 rounded-full border border-chip-border bg-chip px-2 py-2 backdrop-blur-md">
        {items.map((item) => (
          <li key={item.id}>
            <IconButton
              label={item.label}
              icon={item.icon}
              size="md"
              active={item.active}
              onClick={item.onSelect}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
