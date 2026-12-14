# Xid Editorial Motion — Design Tokens, Physics & Safe Zones

## Color Tokens (`src/theme.ts`)
```ts
export const COLORS = {
  canvas: "#0E0E10",
  cardMatte: "#141416",
  surface: "#1E1E22",
  surfaceSubtle: "#161619",
  ink: "#F4F4F2",
  muted: "#8A8A8E",
  dim: "#5C5C62",
  border: "rgba(244, 244, 242, 0.10)",
  borderStrong: "rgba(244, 244, 242, 0.24)",
  gridLine: "rgba(244, 244, 242, 0.045)",
  gridCrosshair: "rgba(244, 244, 242, 0.14)",
  highlightFill: "rgba(232, 212, 168, 0.15)",
  highlightRule: "rgba(232, 212, 168, 0.38)",
  // Realistic amateur BEFORE card palette (dull, flat, non-cartoon)
  beforeSurface: "#E2E2DE",
  beforeBorder: "#C6C6C0",
  beforeInk: "#222220",
  beforeMuted: "#5E5E5A",
  beforeButton: "#4A4A46",
} as const;
```

## GPU-Safe Motion Primitives (`60 fps`)
* `smoothOut(frame, start, end)`: `Easing.bezier(0.22, 1, 0.36, 1)` clamped strictly to `[0, 1]`.
* `calmSpring(frame, fps, delay, durationInFrames)`: `{ damping: 200, stiffness: 120, mass: 1 }` — zero overshoot.
* `snappySpring(frame, fps, delay)`: `{ damping: 28, stiffness: 190, mass: 1 }` — critically damped, zero bounce.
* **Cross-Morph Rule**: Transitions between card/text states MUST cross-dissolve two fixed-layout layers using ONLY `transform: translate3d(...)`, `opacity`, and `filter: blur(0..4px)`.
* **Rest Stability Rule**: Once settled, containers with sharp typography stay at exact `scale(1)` and integer/fixed transforms — NO slow continuous Ken Burns micro-zoom.

## Safe Zone Boundaries (`1080 × 1920` Reels)
* `top`: `230px` (`>= 220px`)
* `bottom`: `390px` (`>= 380px`, bottom safe edge `y = 1530px`)
* `left`: `90px` (`>= 90px`)
* `right`: `140px` (`>= 130px`, clears IG Reels right-side action buttons)
* `contentWidth`: `850px`

## Hard Rejects (Anti-Jitter & Anti-Clutter)
* Never animate `fontSize`, `padding`, `margin`, `lineHeight`, `letterSpacing`, `width`, `height`, or `flexGrow`.
* Never apply continuous slow `scale` drift onto text containers.
* Never hard-swap 1-line to 2-line typography in 1 frame.
* Never hard-cut/reset the hero card across `<Sequence>` boundaries.
* Never cram >3 visual focuses on screen at once (Toolbox, Not Checklist).
