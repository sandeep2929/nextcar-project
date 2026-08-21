"use client";

type ThankYouProps = {
  onHome: () => void;
};

export function ThankYou({ onHome }: ThankYouProps) {
  return (
    <div className="nc-fade-up relative z-10 flex flex-col items-center">
      {/* Sized off the frames: THANK YOU sits at roughly 0.75x the masthead,
          not level with it. 7vw overshot it by about a third. */}
      <p className="font-display text-[clamp(1.7rem,5.2vw,3.4rem)] italic uppercase leading-none text-ink">
        Thank You
      </p>
      <p className="mt-4 max-w-sm text-center text-sm text-ink-muted">
        Your build is confirmed. We will be in touch with the delivery
        schedule shortly.
      </p>

      <button
        type="button"
        onClick={onHome}
        className="mt-8 rounded-full border border-chip-border bg-chip px-8 py-3 text-sm font-medium text-ink backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-chip-hover"
      >
        Home
      </button>
    </div>
  );
}
