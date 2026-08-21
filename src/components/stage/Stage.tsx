"use client";

import { Delivery } from "@/components/stage/Delivery";
import { HeroCar } from "@/components/stage/HeroCar";
import { JourneyTimeline } from "@/components/stage/JourneyTimeline";
import { Pricing } from "@/components/stage/Pricing";
import { SpecsOverlay } from "@/components/stage/SpecsOverlay";
import { ThankYou } from "@/components/stage/ThankYou";
import type { Stage as StageName } from "@/lib/content";

type StageProps = {
  stage: StageName;
  stepIndex: number;
  onSelectStep: (index: number) => void;
  onHome: () => void;
};

/**
 * Everything that changes between the fifteen Figma frames happens here. The
 * chrome around it (headline, rails, lap track) is deliberately stable.
 */
export function Stage({ stage, stepIndex, onSelectStep, onHome }: StageProps) {
  switch (stage) {
    case "specs":
      return <SpecsOverlay />;

    case "pricing":
      return <Pricing />;

    case "timeline":
      return (
        <JourneyTimeline stepIndex={stepIndex} onSelectStep={onSelectStep} />
      );

    case "delivery":
      return <Delivery />;

    case "thanks":
      return <ThankYou onHome={onHome} />;

    case "home":
    default:
      return <HeroCar />;
  }
}
