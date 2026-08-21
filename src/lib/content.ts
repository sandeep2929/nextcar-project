/**
 * Every piece of copy and data shown on screen lives here so that the
 * components stay presentational and the content can be swapped for a CMS
 * or an API response later without touching the layout.
 */

export type Stage =
  | "home"
  | "specs"
  | "pricing"
  | "timeline"
  | "delivery"
  | "thanks";

export type Spec = {
  id: string;
  value: string;
  label: string;
  /** Which column the stat sits in on the desktop layout. */
  side: "left" | "right";
};

export const SPECS: Spec[] = [
  { id: "top-speed", value: "352", label: "Top Speed", side: "left" },
  { id: "power", value: "620", label: "Power (HP)", side: "left" },
  { id: "torque", value: "780", label: "Torque", side: "left" },
  { id: "sprint", value: "3.2 Sec", label: "0-100 KM/H", side: "right" },
  { id: "service", value: "2,450 KM", label: "Oil Change", side: "right" },
  { id: "range", value: "520 KM", label: "Range", side: "right" },
];

export type JourneyStep = {
  id: string;
  title: string;
  caption: string;
};

/** The four milestones the car drives through on the ownership timeline. */
export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: "registration",
    title: "Registration",
    caption: "Fill form for submission",
  },
  { id: "consultation", title: "Consultation", caption: "Planning and pricing" },
  { id: "artist", title: "Artist Assign", caption: "According to task" },
  { id: "pickup", title: "Vehicle Pickup", caption: "Payment & dropoff" },
];

export type Lap = {
  id: string;
  name: string;
  zone: string;
};

/** Bottom progress rail. Reads as a race track, doubles as a step indicator. */
export const LAPS: Lap[] = [
  { id: "lap-01", name: "LAP 01", zone: "Speed Zone" },
  { id: "lap-02", name: "LAP 02", zone: "Acceleration Zone" },
  { id: "lap-03", name: "LAP 03", zone: "Technical Section" },
  { id: "lap-04", name: "LAP 04", zone: "High Speed Zone" },
  { id: "lap-05", name: "LAP 05", zone: "Final Corner" },
];

export type PriceTier = {
  id: string;
  name: string;
  price: string;
  emi: string;
  highlights: string[];
  featured?: boolean;
};

/**
 * The Figma has a rupee icon in the left rail but no pricing frame, so this
 * panel is built from tokens that already exist in the design (parallelogram
 * card, red accent, muted caption) rather than inventing a new visual style.
 */
export const PRICE_TIERS: PriceTier[] = [
  {
    id: "core",
    name: "Core",
    price: "₹ 82.5 L",
    emi: "₹ 1,42,000 / mo",
    highlights: ["620 HP tune", "19\" forged wheels", "3 year warranty"],
  },
  {
    id: "track",
    name: "Track",
    price: "₹ 96.0 L",
    emi: "₹ 1,64,500 / mo",
    highlights: ["Carbon aero kit", "Ceramic brakes", "Track telemetry"],
    featured: true,
  },
  {
    id: "signature",
    name: "Signature",
    price: "₹ 1.18 Cr",
    emi: "₹ 2,02,000 / mo",
    highlights: ["Bespoke paint", "Alcantara cabin", "Lifetime service"],
  },
];

export const HERO = {
  headline: "ENGINEERED FOR",
  headlineAccent: "PASSION",
  tagline: "Precision. Power. Performance",
} as const;
