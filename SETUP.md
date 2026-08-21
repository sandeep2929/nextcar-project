# NEXTCAR — Figma-matched build

Standalone copy of `sandeep2929/next-car` at commit `8b5b024` ("fix css") **plus**
the Figma-matching work. Runs on its own — nothing to merge, no patch to apply.

## Run it

Requires Node 18.18+.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

If port 3000 is taken by your other copy, use `npm run dev -- -p 3001`.

## What is different from your `main`

| File | Change |
| --- | --- |
| `public/images/*` | Hero car, delivery car and transporter, extracted from the Figma frames. The truck's background is keyed out (flood-fill from the borders) so it composites over the backdrop rings instead of sitting on a visible dark plate. |
| `src/lib/media.ts` | **New.** Asset paths and intrinsic sizes in one place, the same content-is-data rule as `lib/content.ts`. |
| `src/components/stage/HeroCar.tsx` | Real photograph in the disc. Your bloom, `boxShadow` and lens vignette are kept as-is. The beam is extracted into a `Beam` component — see the note below. |
| `src/components/stage/Delivery.tsx` | Transporter photo with the car circle beside it, matching the delivery frame. |
| `src/components/stage/JourneyTimeline.tsx` | Photo marker on the track; the milestone card now travels with the car instead of teleporting ahead of it mid-transition. |
| `src/app/page.tsx` | `lg:min-h-[720px]` and a scrollable Y axis instead of `h-[100dvh] overflow-hidden`. |

Your `globals.css`, `Backdrop.tsx` and `LapTrack.tsx` from `8b5b024` are
untouched — the token set, the edge falloff and the stepped road profile were
already closer to the design than the versions they replaced.

## A second pass on the detail crops

Measured against the close-up frames rather than eyeballed:

- **Rail and header buttons** are lit spheres, not flat chips — radial fill,
  inset rim highlight over an inset floor shadow, diffuse outer halo. Tokens
  (`--orb`, `--orb-rim`, `--orb-shadow`) so light mode dials the whole
  treatment down.
- **Tooltip** gains the accent outline and a pointer.
- **Milestone card** is a flat `#4B4B4B` plane — border and gradient dropped in
  favour of `--milestone`. Measured back at `rgb(73,73,74)` against the
  reference's `rgb(75,75,75)`.
- **Road glow** was the worst offender. Painting `--accent` at low alpha over
  black gives `rgb(50,2,1)` — green and blue pinned at zero, which reads as
  neon. The frames sample near `rgb(49,24,21)`, a smoky maroon. `--road-glow`
  lifts green and blue, the falloff below the road is steeper, and the bloom's
  centre moved right to follow the climb.
- **Lap markers** carry a rim highlight so they read as spheres; the timeline
  car gets the bright ring and light pool from the frames.

## Two real bugs fixed

**The spotlight cone.** `HeroCar` had `clipPath` and `filter: blur(9px)` on the
same element. CSS applies `filter` **before** `clip-path`, so the clip trimmed
the blurred edge straight back off and the cone rendered with hard sides. The
blur now lives on a wrapper and the clip on the child. Same values, actually
soft.

**The active-rail state never rendered.** `IconButton` set it with a `ring-*`
utility, which compiles to `box-shadow` — and the orb halo is an inline
`boxShadow` on the same element, so the inline style won and the ring was
silently dropped. The outline is now its own layer.

## Two things to know

**The images came from prototype screenshots**, so `hero-car.png` is 458 px
square — fine at its rendered size, soft on a 2x display. Export the originals
from Figma, drop them into `public/images/` under the same names, and update
`width`/`height` in `src/lib/media.ts` if the dimensions differ. Nothing else
changes.

**"VEICHLE DELIVERY"** is baked into the truck artwork, so the delivery frame
ships the typo as the design has it. The two strings that *are* under code
control — `Vehicle Pickup` and `Artist Assign` — stay corrected in
`src/lib/content.ts`.

## Moving this into your real repo

```bash
cd /path/to/next-car
git checkout -b figma-match
cp -R /path/to/nextcar-figma/public/images public/
cp /path/to/nextcar-figma/src/lib/media.ts src/lib/
cp /path/to/nextcar-figma/src/components/stage/{HeroCar,Delivery,JourneyTimeline}.tsx src/components/stage/
cp /path/to/nextcar-figma/src/app/page.tsx src/app/
git add -A && git commit -m "Match the Figma frames"
git push -u origin figma-match
```

Copy `README.md` too if you want the updated decision notes.
