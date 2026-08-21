# NEXTCAR — Frontend Assignment

A responsive, themeable recreation of the **NEXTCAR "Engineered for Passion"** Figma prototype, built with Next.js and Tailwind CSS.

The Figma file is a fifteen-frame prototype rather than fifteen separate pages: one screen whose centre stage changes as you move through the flow (hero → performance → ownership timeline → delivery → thank you). The app is built the same way — a stable shell (masthead, side rails, lap track) wrapped around a stage that swaps content.

Design reference: [Figma prototype](https://www.figma.com/proto/Y5NIfTpeqcXXSTXBoLBYhP/Frontend-Assignment--Copy-?node-id=2037-4378&starting-point-node-id=2001%3A2)

---

## Screenshots

| | |
| --- | --- |
| ![Home, dark](docs/screenshots/01-home-dark.jpg) | ![Performance, dark](docs/screenshots/02-performance-dark.jpg) |
| ![Ownership timeline](docs/screenshots/03-timeline-dark.jpg) | ![Home, light](docs/screenshots/04-home-light.jpg) |

---

## Running the project

Requires Node 18.18 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

---

## Tech stack

| Choice | Why |
| --- | --- |
| **Next.js 15** (App Router) | Asked for in the brief. The App Router also lets the shell stay on the server and keeps only the interactive parts as client components. |
| **React 19** | Bundled with Next 15. |
| **TypeScript** | Every prop, stage name and content record is typed, so a bad stage string or a missing field fails at build time rather than in the browser. |
| **Tailwind CSS v4** | Utility-first styling with a `@theme` block that maps semantic tokens (`bg-surface`, `text-ink`, `border-hairline`) onto CSS custom properties. Theming is then a single attribute swap. |
| **No animation library** | Everything the design needs is CSS keyframes plus a few transitions. Framer Motion would have cost around 35 kB for no visual gain. |
| **No icon library** | The design uses ten icons. They live in `src/components/icons` as inline SVG, which keeps the bundle small and lets them inherit `currentColor`. |

First load JS is roughly **112 kB** and the page is statically prerendered.

---

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx           fonts, metadata, no-flash theme bootstrap
│  ├─ page.tsx             wires state to the shell (the only stateful file)
│  └─ globals.css          design tokens for both themes + keyframes
├─ components/
│  ├─ layout/              Backdrop, Header, SideRail, LapTrack
│  ├─ stage/               Headline, HeroCar, SpecsOverlay, JourneyTimeline,
│  │                       Delivery, ThankYou, Pricing, Stage (switcher)
│  ├─ panels/              EnquiryForm, DocumentList
│  ├─ ui/                  IconButton, ThemeToggle, SidePanel, Toast
│  └─ icons/               inline SVG icons, logo, car and truck artwork
├─ hooks/
│  ├─ useTheme.ts          persisted light/dark preference
│  └─ useJourney.ts        the stage machine + back stack
└─ lib/
   ├─ content.ts           every string and number shown on screen
   └─ cn.ts                class-name joiner
```

Two rules kept the structure from sprawling:

1. **Content is data, not JSX.** Specs, timeline steps, laps and pricing all live in `lib/content.ts`. Swapping in an API response later means changing one file.
2. **One place owns the flow.** `useJourney` is the only thing that knows which stage is active, which milestone the car is on, and how the back button behaves. Components take props and render.

---

## Light and dark themes

`globals.css` declares the full palette twice — once on `:root` (light) and once under `[data-theme="dark"]` — and `@theme inline` exposes those variables as Tailwind utilities. Components never branch on the theme; they use `bg-surface` / `text-ink` and the right colour follows.

- The initial theme comes from `localStorage`, falling back to `prefers-color-scheme`.
- A small inline script in `layout.tsx` sets `data-theme` **before first paint**, so there is no flash of the wrong theme on reload.
- If the user has never chosen manually, the page follows the OS if it changes mid-session.

Dark is the design's native mode. Light is a reinterpretation rather than an inversion: the hero circle flips to a dark disc so the car keeps its contrast, and the red floor glow is dialled back so it reads as a highlight instead of a wash.

---

## Responsiveness

The Figma frame is 1894 × 968 — a wide single screen. Rather than scaling that down, the layout re-flows:

| Breakpoint | Behaviour |
| --- | --- |
| `lg` and up | Full design: both arc rails at the edges, specs flanking the hero circle, horizontal timeline. |
| tablet | Rails collapse into one pill above the lap track; specs move to a two-column grid under the car. |
| mobile | Timeline becomes a vertical, tappable step list; pricing tiers stack; lap-track zone names drop away, leaving the lap numbers. |

Vertical space is handled too — padding, the hero circle and the lap track all use `clamp()` against `vh`, so the design still fits a 600 px-tall laptop window without scrolling.

---

## Accessibility

- Every icon button has an `aria-label`, and the visible tooltip reuses the same string so there is one source of truth.
- Timeline milestones are real `<button>`s with `aria-current="step"`, so the flow can be driven from the keyboard instead of waiting for the animation.
- The theme control is a `role="switch"` with `aria-checked`.
- The side panel handles `Escape`, is marked `aria-modal`, and its contents leave the tab order while closed.
- `prefers-reduced-motion` disables the driving, twinkling and fade animations.
- Focus rings are visible for keyboard users and suppressed for pointer users via `:focus-visible`.

---

## Decisions and assumptions

**Interactions I inferred.** The prototype's fifteen frames are keyframes of an animation, not discrete pages. I read them as one flow and rebuilt it as a state machine: the hero holds, the rail buttons switch stages, and the timeline auto-plays through its four milestones before handing over to delivery and the thank-you screen. Every milestone is also clickable, so a reviewer can inspect any frame directly instead of waiting.

**The lap track is wired up.** In the Figma it is decorative and always shows LAP 03. Since it already looks like a progress meter, I bound it to the journey so it fills as you advance. This is the one place I deliberately moved away from a literal frame-for-frame match.

**Typos in the source design.** The Figma reads "VEICHLE DELIVERY" and "Arstist assign". I corrected both to "Vehicle Delivery" and "Artist Assign" — shipping a misspelling because the mock had one seemed like the wrong call. Both strings are in `lib/content.ts` if you want them back.

**Pricing screen.** The left rail has a rupee icon with no target frame in the prototype. Rather than leave a dead button, I added a small pricing panel built only from tokens the design already defines (the slanted card, the red accent, the muted caption). It is one component and one data array — easy to delete.

**Photography.** The hero circle, the timeline marker and the delivery truck now use the photography from the Figma frames, extracted and matted into `public/images`. The truck has its background keyed out (rather than feathered) so it composites over the backdrop rings instead of sitting on a visible dark plate. Paths and intrinsic sizes live in `lib/media.ts`, so swapping in higher-resolution originals is a one-file change; the earlier SVG stand-ins are still in `components/icons` as a no-binary fallback.

One caveat worth naming: the assets were recovered from prototype screenshots, so the hero circle is roughly 458 px square — fine at its rendered size, soft on a 2× display. Drop in the original exports when you have them.

**"VEICHLE DELIVERY".** The typo is baked into the truck artwork itself, so the delivery frame ships it as the design does. The two strings I *can* control are still corrected in `lib/content.ts` (see below).

**Fonts.** The display face in the Figma is not a Google font. Archivo is the closest freely available match — it ships a real italic axis at weight 900, so the heavy italic masthead needs no synthetic slant; body copy is Inter. Both load through `next/font`, so there is no layout shift and no external stylesheet request.

**Why Next.js and not plain React.** The brief allows either. Next gives the static prerender, `next/font` and the asset pipeline for free, and it is the stack named in the job description. Nothing here needs a server, so the whole page builds as static output.

---

## Known limitations

- No test suite. For a one-to-two-day UI assignment I put the time into the design match and accessibility instead; the pieces worth testing (`useJourney`, `resolveActiveLap`) are already pure and isolated.
- The enquiry form validates and shows a success state but has no backend.
- Below roughly 360 px the headline gets tight — it stays on one line by design, matching the Figma.
