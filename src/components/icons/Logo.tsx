import { cn } from "@/lib/cn";

/**
 * Wordmark from the Figma: a red roofline swoosh with a small tail flick, the
 * "NEXTCAR" lock-up in the heavy display italic, and a letter-spaced
 * "DRIVE NEXT" strapline sitting on a hairline rule.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("select-none", className)}>
      <svg
        viewBox="0 0 240 40"
        aria-hidden="true"
        className="h-[13px] w-[108px] text-accent sm:h-[15px] sm:w-[126px]"
      >
        {/* Roofline: rises out of the left fender, over the cabin, and runs
            out to the right past the rear haunch. */}
        <path
          d="M4 34C22 22 46 12 84 7c40-5 82-1 116 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M196 12c14 4 27 9 40 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>

      <div className="-mt-[3px] flex items-baseline font-display text-[17px] font-black italic leading-none tracking-[-0.01em] sm:text-[21px]">
        <span className="text-ink">NEXT</span>
        <span className="text-accent">CAR</span>
      </div>

      <div className="mt-[3px] flex items-center gap-1.5">
        <span className="h-px w-2 bg-accent/70" />
        <span className="text-[7px] font-medium uppercase tracking-[0.4em] text-ink-muted sm:text-[8px]">
          Drive Next
        </span>
        <span className="h-px flex-1 bg-accent/70" />
      </div>
    </div>
  );
}
