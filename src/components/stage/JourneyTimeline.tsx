"use client";

import Image from "next/image";

import { JOURNEY_STEPS } from "@/lib/content";
import { JOURNEY_PHOTO } from "@/lib/media";
import { cn } from "@/lib/cn";

/** Horizontal position of each milestone, in percent of the track width. */
const MILESTONE_X = [18, 38, 58, 78];

/**
 * Where the dotted track begins and ends. Measured off the frames it spans
 * roughly 28%–90% of the crop, which lands on "start at the first milestone,
 * overrun the last by about half a gap".
 */
const TRACK_START = MILESTONE_X[0];
const TRACK_END = MILESTONE_X[MILESTONE_X.length - 1] + 10;

type JourneyTimelineProps = {
  stepIndex: number;
  onSelectStep: (index: number) => void;
};

/**
 * The ownership timeline: a dotted red track the car drives along, with a
 * slanted card that swaps content at every milestone. Milestones are real
 * buttons so the flow can be replayed or inspected out of order.
 */
export function JourneyTimeline({
  stepIndex,
  onSelectStep,
}: JourneyTimelineProps) {
  const step = JOURNEY_STEPS[stepIndex];
  const carX = MILESTONE_X[stepIndex];

  return (
    <div className="relative z-10 w-full">
      {/* Desktop and tablet: horizontal track */}
      <div className="relative hidden h-[220px] w-full sm:block">
        {/* The wrapper travels with the car on the same easing/duration; only
            the inner content is keyed, so the card never teleports ahead of
            the marker mid-transition. */}
        <div
          className="absolute bottom-[59%] w-[210px] transition-[left] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: `${carX}%`, marginLeft: "-105px" }}
        >
          <div key={step.id} className="nc-pop-in">
            <MilestoneCard title={step.title} caption={step.caption} />
          </div>
        </div>

        {/* The track is bounded, not full-bleed. In the frames it begins at the
            first milestone and runs out a little past the last, so it reads as
            a route with two ends rather than a rule crossing the whole screen.
            Both edges are derived from MILESTONE_X so they can never drift. */}
        <div
          className="absolute top-1/2 -translate-y-1/2"
          style={{ left: `${TRACK_START}%`, right: `${100 - TRACK_END}%` }}
        >
          <span className="block h-px w-full bg-hairline" />
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 block h-[2px] -translate-y-1/2 border-t-2 border-dotted border-accent/85"
          />
          {/* Round cap on the leading end, as in the design. */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-1/2 h-[9px] w-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
          />
        </div>

        <ol className="absolute inset-x-0 top-1/2 -translate-y-1/2">
          {JOURNEY_STEPS.map((milestone, index) => (
            <li
              key={milestone.id}
              className="absolute -translate-x-1/2"
              style={{ left: `${MILESTONE_X[index]}%` }}
            >
              <button
                type="button"
                onClick={() => onSelectStep(index)}
                aria-current={index === stepIndex ? "step" : undefined}
                aria-label={`${milestone.title} — ${milestone.caption}`}
                className={cn(
                  "grid h-4 w-4 place-items-center rounded-full transition-all duration-300",
                  "hover:scale-125",
                  index <= stepIndex
                    ? "bg-accent shadow-[0_0_14px_var(--accent-glow)]"
                    : "bg-ink/25",
                )}
              />
            </li>
          ))}
        </ol>

        <div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ left: `${carX}%` }}
        >
          <CarMarker />
        </div>
      </div>

      {/* Mobile: the same steps stacked vertically */}
      <ol className="flex w-full flex-col gap-3 sm:hidden">
        {JOURNEY_STEPS.map((milestone, index) => (
          <li key={milestone.id}>
            <button
              type="button"
              onClick={() => onSelectStep(index)}
              aria-current={index === stepIndex ? "step" : undefined}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors",
                index === stepIndex
                  ? "border-accent/60 bg-card"
                  : "border-card-border bg-card/40",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2.5 w-2.5 shrink-0 rounded-full",
                  index <= stepIndex ? "bg-accent" : "bg-ink/25",
                )}
              />
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {milestone.title}
                </span>
                <span className="block text-xs text-ink-muted">
                  {milestone.caption}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function MilestoneCard({
  title,
  caption,
}: {
  title: string;
  caption: string;
}) {
  return (
    // No border in the Figma — the card is a flat grey plane with a slightly
    // brighter leading edge, which the gradient supplies. A border here reads
    // as a chip and flattens the parallelogram.
    <div
      className="nc-skew px-7 py-4"
      style={{ background: "var(--milestone)" }}
    >
      <div className="nc-unskew text-center">
        <p className="text-[15px] font-bold leading-tight text-ink">{title}</p>
        <p className="mt-1.5 text-[13px] leading-tight text-ink/75">
          {caption}
        </p>
      </div>
    </div>
  );
}

function CarMarker() {
  return (
    <span className="relative grid h-12 w-12 place-items-center">
      {/* The car sits in its own pool of light in the design: a wide, soft
          glow biased downward onto the track rather than a flat halo. */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[58%] h-[42px] w-[76px] -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, var(--spotlight) 0%, transparent 72%)",
          filter: "blur(6px)",
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--spotlight) 0%, transparent 70%)",
        }}
      />
      <span className="relative block h-11 w-11 overflow-hidden rounded-full ring-2 ring-white/60 shadow-[0_0_18px_-2px_var(--spotlight)]">
        <Image
          src={JOURNEY_PHOTO.src}
          alt={JOURNEY_PHOTO.alt}
          fill
          sizes="44px"
          className="object-cover"
        />
      </span>
    </span>
  );
}
