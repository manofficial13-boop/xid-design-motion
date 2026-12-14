# Xid Editorial Motion — Component Toolbox Reference

**Rule: Toolbox, Not Checklist.** Only pull components that actively serve the reel's narrative (max 3 visual focuses on screen). All animated layers must use GPU-composited properties (`transform: translate3d`, `scale`, `opacity`, `clipPath`) with `willChange: "transform, opacity"`.

## Always-Clean Structural Primitives
* `<GeistEditorialGrid>` — Ultra-subtle 1px architectural grid + `+` intersection crosshairs (`opacity <= 0.08`). Omit column labels (`C01–C04`) unless a grid-column tutorial explicitly requires them.
* `<BlurReveal>` — GPU `translate3d` + `opacity` + brief gaussian blur clear (`0px` at rest) using `Easing.bezier(0.22, 1, 0.36, 1)`.
* `<HighlightSweep>` — Warm-subtle matte highlight sweep (`transform: scaleX(...)` on GPU, zero neon).
* `<DrawLine>` & `<DimensionGuides>` — Procedural SVG `strokeDashoffset` for 1px axis lines, `48px` padding brackets, and minimalist architectural guides. Always fade out cleanly after making their point.
* `<MicroGrainOverlay>` — Static ultra-light matte dot texture (`opacity <= 0.04`).

## Optional Toolbox Components (Use Selectively)
* `<TerminalInsert>` — Minimal `#161619` command/metadata bar. Use ONLY when a reel specifically demonstrates code/CLI workflows.
* `<BentoMetricCard>` & `<AnimatedCounter>` — Flat matte metric cards (`#1E1E22`, zero glow). Use ONLY for data/KPI comparison scenes, never stacked underneath layout-audit wipes.
