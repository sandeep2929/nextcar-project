import { HERO } from "@/lib/content";

/** Fixed masthead that stays on screen through every stage of the flow. */
export function Headline() {
  return (
    <div className="relative z-10 text-center">
      <h1
        className={
          "font-display text-[clamp(1.5rem,3.9vw,4.1rem)] font-black italic uppercase " +
          "leading-[0.92] tracking-[-0.015em] text-ink"
        }
      >
        {HERO.headline}{" "}
        <span className="text-accent">{HERO.headlineAccent}</span>
      </h1>

      <p className="mt-[clamp(0.5rem,1.1vh,1rem)] text-[clamp(0.72rem,1.05vw,1.06rem)] font-normal tracking-[0.01em] text-ink-muted">
        {HERO.tagline}
      </p>

      <span
        aria-hidden="true"
        className="mx-auto mt-[clamp(0.5rem,1.1vh,0.9rem)] block h-[3px] w-8 rounded-full bg-accent"
      />
    </div>
  );
}
