import { PRICE_TIERS } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Not present in the Figma — the rupee icon in the left rail had no target
 * frame, so this reuses the slanted card, the red accent and the muted caption
 * already defined by the design rather than introducing a new style.
 */
export function Pricing() {
  return (
    <div className="relative z-10 grid w-full max-w-4xl gap-4 px-2 sm:grid-cols-3 sm:gap-5">
      {PRICE_TIERS.map((tier, index) => (
        <article
          key={tier.id}
          className={cn(
            "nc-fade-up sm:nc-skew rounded-[3px] border bg-card px-6 py-6 backdrop-blur-md",
            tier.featured
              ? "border-accent/60 shadow-[0_20px_50px_-30px_var(--accent-glow)]"
              : "border-card-border",
          )}
          style={{ animationDelay: `${index * 110}ms` }}
        >
          <div className="sm:nc-unskew">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-ink-faint">
              {tier.name}
            </p>
            <p className="mt-3 text-2xl font-bold text-ink">{tier.price}</p>
            <p className="mt-1 text-xs text-ink-muted">{tier.emi}</p>

            <ul className="mt-5 space-y-2">
              {tier.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 text-xs text-ink-muted"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-3 shrink-0 rounded-full bg-accent"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
