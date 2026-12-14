---
name: xid-editorial-motion
description: Custom Remotion motion design system for Xid Design (Dark Matte Editorial). Enforces "Toolbox, Not Checklist" visual restraint (max 3 focuses on screen), strict GPU-only Anti-Jitter/Cross-Morph animation rules, Vercel Geist dark architecture (45%), Liamrjohnston editorial restraint (25%), damped motion craft (15%), Remocn modular UI components (10%), and Deenukhan procedural SVG path drawing (5%). Use whenever creating, revising, or auditing Xid Design Reels, Covers, or editorial motion compositions in Remotion.
---

# Xid Editorial Motion — Custom Remotion Design Skill

This skill locks all Remotion video and cover outputs for **Xid Design** into a disciplined, ultra-clean **Dark Matte Editorial** visual language.

---

## 0. Golden Principle: "Toolbox, Not Checklist"

The modular components in `src/components/` are a **toolbox**, NOT a checklist to dump into every video.
* **Max 3 visual focuses on screen at any time**:
  1. Primary Headline (short, scannable)
  2. Primary Object (e.g., persistent card / artwork)
  3. At most **1 active helper element** (e.g., an SVG axis line *or* dimension guide *or* highlight sweep — never terminal + metrics + status badges + column labels all at once).
* **Negative space is the luxury**: Keep the canvas quiet and uncluttered. Helper annotations should enter briefly to explain a beat, then fade out cleanly so the primary object breathes.

---

## 1. Visual Identity Core (45% Geist + 25% Editorial)

### Palette (Strict Dark Matte — Zero Neon)
| Token | Value | Role |
| :--- | :--- | :--- |
| `COLORS.canvas` | `#0E0E10` | Primary matte canvas |
| `COLORS.cardMatte` | `#141416` | Primary elevated matte showcase card |
| `COLORS.surface` | `#1E1E22` | Secondary bento / elevated panel surface |
| `COLORS.surfaceSubtle` | `#161619` | Framed showcase / terminal surface |
| `COLORS.ink` | `#F4F4F2` | Primary high-contrast off-white ink |
| `COLORS.muted` | `#8A8A8E` | Secondary editorial contrast ink & subtitles |
| `COLORS.dim` | `#5C5C62` | Hairline indices, passive metadata |
| `COLORS.border` | `rgba(244, 244, 242, 0.10)` | Standard 1px architectural hairline border |
| `COLORS.borderStrong` | `rgba(244, 244, 242, 0.24)` | Active divider / hairline frame |
| `COLORS.gridLine` | `rgba(244, 244, 242, 0.045)` | Ultra-subtle 1px Geist background grid (`<= 0.08`) |
| `COLORS.gridCrosshair` | `rgba(244, 244, 242, 0.14)` | Subtle `+` intersection markers |
| `COLORS.highlightFill` | `rgba(232, 212, 168, 0.15)` | Warm-subtle editorial `<HighlightSweep>` tint |
| `COLORS.highlightRule` | `rgba(232, 212, 168, 0.38)` | Subtle underline accent for `<HighlightSweep>` |

### Realistic `BEFORE` Specimens
When building Before/After audit reels, **never make the BEFORE state look like a cartoonish neon joke** (no clashing purple/pink/yellow). Make it look **realistically amateur**: dull pale gray/off-white (`#E2E2DE`), centered text, generic system sans, almost identical font sizes across title/date/venue (flat hierarchy), cramped padding, and a plain utilitarian button.

### Typography
* **Display & Body (`Inter`)**: Tight tracking (`-0.03em` to `-0.04em`), crisp line-height (`0.96`–`1.20`). Pair `#F4F4F2` (primary) with `#8A8A8E` (secondary) for Geist tonal contrast.
* **Archive & Metadata (`JetBrains Mono`)**: Uppercase tracked tags (`letterSpacing: 0.14em–0.18em`) for compact archive indices (`001 / 2026`, `01 / GRID`, `AXIS X`, `48px`).
* Load fonts locally from `public/fonts/` via `FontFace` + `staticFile()` + `delayRender` so renders are 100% deterministic and offline-safe.

---

## 2. Anti-Jitter & Anti-Stutter Rules (MANDATORY — 15% Motion Craft)

Chromium subpixel layout rounding ruins editorial motion if layout properties are animated. Every composition MUST obey these 5 hard rules:

1. **NO CSS Layout Property Animations**: **NEVER** animate `fontSize`, `padding`, `margin`, `lineHeight`, `letterSpacing`, `width`, `height`, or `flexGrow` frame-by-frame. They trigger pixel-snapping / stair-stepping jitter in Chromium.
2. **NO Slow Micro-Zoom on Sharp Text**: **NEVER** apply continuous slow Ken Burns zoom (`scale 1.00 -> 1.025`) onto containers holding crisp typography — subpixel scaling causes visible letter shimmer. Once an element settles into place, keep it rock-solid still.
3. **GPU-Composited Transforms Only**: ALL animations MUST run strictly via GPU-composited properties:
   * `transform: translate3d(x, y, 0)` / `scale(...)`
   * `opacity`
   * `clipPath`
   * `filter: blur(...)` (brief transition softening only, `0px` at rest)
   * Always add `willChange: "transform, opacity"` on animated layers.
   * Use smooth `Easing.bezier(0.22, 1, 0.36, 1)` (silky cubic-out) or critically damped `spring()` with zero cartoon bounce.
4. **NO Hard-Swap Text/Layout Jumps — Use 2-Layer Cross-Morph**: Never swap 1-line text to 2-line text or change alignment/font weight in a single frame. Always render **two statically-laid-out layers** (old state & new state) and perform a **Cross-Morph**: simultaneous `opacity` cross-dissolve + gentle `translate3d(0, ±8..12px, 0)` glide + subtle `0px -> 4px -> 0px` blur.
5. **NO Hard-Cut Card Resets Across `<Sequence>`**: Never unmount/remount or reset the hero object's position between scenes. Keep **1 persistent card component** across the entire timeline and transition its visual state continuously, maintaining exact pixel-identical `width × height` across BEFORE and AFTER states.

### Texture & Compression Discipline
* **FORBIDDEN**: Colorful gradient meshes, radial neon glows, purple/blue SaaS blurs, heavy glassmorphism (`backdrop-filter: blur`), bounce springs (`damping < 20`), and per-frame random canvas noise.
* **Background Grid**: 1px grid + `+` crosshairs kept ultra-subtle (`opacity <= 0.08` overall feel) so negative space feels expensive.
* **Film Grain**: Optional static SVG dot-pattern via `<MicroGrainOverlay opacity={0.025} />` (`<= 0.04`) so H.264 file size stays lean.

---

## 3. Modular Component Toolbox (10% Remocn + 5% Code-Drawn)

Pick ONLY what serves the story (max 3 visual focuses on screen):

1. `<GeistEditorialGrid>` — Ultra-subtle 1px architectural grid + `+` intersection crosshairs (`opacity <= 0.08`).
2. `<BlurReveal>` *(Remocn-derived, de-glowed)* — GPU `translate3d` + `opacity` + subtle blur reveal for headlines.
3. `<HighlightSweep>` *(Editorial-derived)* — Warm-subtle matte highlight behind focal words (zero neon).
4. `<TerminalInsert>` *(Editorial-derived, optional toolbox item)* — Minimal matte metadata/command bar — use ONLY when code/CLI context is genuinely central to the reel.
5. `<BentoMetricCard>` + `<AnimatedCounter>` *(Remocn-derived, optional toolbox item)* — Flat matte metric tiles — use ONLY for data-driven reels, never forced onto layout-audit wipes.
6. `<DrawLine>` & `<DimensionGuides>` *(Deenukhan SVG `strokeDashoffset` ONLY)* — Procedural architectural axis lines, `48px` dimension guides, arrows, and minimal wireframes. **Never** use Chalkboard, Watercolor, or Pixel Art.
7. `<MicroGrainOverlay>` — Ultra-light static matte texture (`opacity <= 0.04`).

See [components.md](./references/components.md) for APIs and [design-tokens.md](./references/design-tokens.md) for exact tokens.

---

## 4. Xid Design Production Standards

### Formats & Strict Safe Zones
* **Reels (Default)**: `1080 × 1920`, `60 fps`
  * Safe Zone: `top >= 220px` (standard `230px`), `bottom >= 380px` (standard `390px`, max `y = 1530px`), `left >= 90px`, **`right >= 130px`** (standard `140px`, `contentWidth = 850px`, keeping clear of IG Reels action buttons).
* **Companion Cover**: `1080 × 1350` (4:5 static `<Still>`), horizontal margin `>= 90px` (`contentWidth = 900px`).

### Audio & `sfx-xid-48k` Manifest
* Source exclusively from `public/sfx/manifest.json` (`48000 Hz`, 16-bit stereo WAV), rendered via `<Audio>` from `@remotion/media` + `staticFile()`.
* Volume strictly `0.15 – 0.35`. Sync hero shutter (`smooth-camera-shutter.wav`) to the exact lock frame of the wipe reveal.
* See [sfx-manifest.md](./references/sfx-manifest.md).

### Verification Checklist
1. `npm run lint` (`eslint src && tsc`) — zero errors.
2. Render 720p 60fps preview (`--scale=0.6667`, `720×1280`) to verify true text sharpness and 60fps cross-morph smoothness without 540p compression artifacts.
3. Verify via `ffprobe` (resolution, 60fps, exact duration, 48kHz stereo audio) + inspect keyframe stills across all phases & mid-transition cross-morph frames.
