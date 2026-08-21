import { HeroCar } from "@/components/stage/HeroCar";
import { SPECS } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Six performance readouts flanking the hero circle, as in the Figma. Below
 * `lg` the two columns collapse into a grid underneath the car so nothing
 * competes with the side rails.
 */
export function SpecsOverlay() {
  const left = SPECS.filter((spec) => spec.side === "left");
  const right = SPECS.filter((spec) => spec.side === "right");

  return (
    <div className="relative flex w-full flex-col items-center">
      <div className="flex items-stretch justify-center gap-[3vw] xl:gap-[4vw]">
        <Column specs={left} align="right" className="hidden lg:flex" />
        <HeroCar compact />
        <Column specs={right} align="left" className="hidden lg:flex" />
      </div>

      <dl className="z-10 mt-8 grid w-full max-w-md grid-cols-2 gap-x-8 gap-y-5 lg:hidden">
        {SPECS.map((spec, index) => (
          <SpecItem key={spec.id} {...spec} align="left" index={index} />
        ))}
      </dl>
    </div>
  );
}

function Column({
  specs,
  align,
  className,
}: {
  specs: typeof SPECS;
  align: "left" | "right";
  className?: string;
}) {
  return (
    <dl className={cn("flex flex-col justify-between py-[3%]", className)}>
      {specs.map((spec, index) => (
        <SpecItem key={spec.id} {...spec} align={align} index={index} />
      ))}
    </dl>
  );
}

function SpecItem({
  value,
  label,
  align,
  index,
}: {
  value: string;
  label: string;
  align: "left" | "right";
  index: number;
}) {
  return (
    <div
      className={cn(
        "nc-fade-up whitespace-nowrap",
        align === "right" ? "text-right" : "text-left",
      )}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <dd className="text-[clamp(1.3rem,2.15vw,2rem)] font-bold leading-none text-ink">
        {value}
      </dd>
      <dt className="mt-1.5 text-[clamp(0.66rem,0.85vw,0.82rem)] text-ink-muted">
        {label}
      </dt>
    </div>
  );
}
