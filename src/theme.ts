import { Easing, interpolate, spring } from "remotion";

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
  gridRail: "rgba(244, 244, 242, 0.22)",
  gridCrosshair: "rgba(244, 244, 242, 0.14)",
  // Warm-subtle editorial highlight sweep (strictly non-neon)
  highlightFill: "rgba(232, 212, 168, 0.15)",
  highlightRule: "rgba(232, 212, 168, 0.38)",
  // Realistic amateur BEFORE card palette (dull, flat, unremarkable — never cartoon neon)
  beforeSurface: "#E2E2DE",
  beforeSurfaceAlt: "#D7D7D2",
  beforeBorder: "#C5C5BF",
  beforeInk: "#222220",
  beforeMuted: "#5E5E59",
  beforeSubtle: "#7A7A74",
  beforeButton: "#4A4A46",
} as const;

/**
 * Tactile Warm Paper Editorial palette (Reel 02 — Eye Flow).
 * Strict visual discipline: warm bone stock + charcoal ink + 3 restrained semantic accents.
 */
export const WARM_PAPER = {
  canvas: "#EFECE6",
  surface: "#F7F5F0",
  surfaceBlock: "#EAE6DD",
  surfaceBlockInner: "#DFDAD0",
  ink: "#141414",
  muted: "#6E6A63",
  dim: "#948F86",
  border: "rgba(20, 20, 20, 0.14)",
  borderSubtle: "rgba(20, 20, 20, 0.08)",
  borderStrong: "rgba(20, 20, 20, 0.28)",
  highlight: "#E5C85C",
  terracotta: "#C84B31",
  olive: "#2E5E4E",
} as const;

export const REEL_SAFE = {
  width: 1080,
  height: 1920,
  top: 230, // >= 220px
  bottom: 390, // >= 380px (bottom safe edge = 1530px)
  left: 90, // >= 90px
  right: 140, // >= 130px (clears IG Reels action buttons)
  contentWidth: 1080 - 90 - 140, // 850px
  contentHeight: 1920 - 230 - 390, // 1300px
} as const;

export const COVER_SAFE = {
  width: 1080,
  height: 1350,
  marginX: 90, // >= 90px
  marginY: 96,
  contentWidth: 1080 - 90 * 2, // 900px
} as const;

/**
 * Silky cubic-out curve Easing.bezier(0.22, 1, 0.36, 1) clamped strictly to [0, 1].
 * Standard curve for all GPU-composited transitions and cross-morphs.
 */
export const smoothOut = (
  frame: number,
  startFrame: number,
  endFrame: number
): number => {
  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
};

/**
 * Alias preserved for backwards compatibility across toolbox components.
 */
export const expProgress = smoothOut;

/**
 * High-damping spring with zero bounce/overshoot for calm, precise editorial motion.
 */
export const calmSpring = (
  frame: number,
  fps: number,
  delay = 0,
  durationInFrames?: number
): number => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    durationInFrames,
    config: {
      damping: 200,
      stiffness: 120,
      mass: 1,
    },
  });
};

/**
 * Critically damped snappy spring (zero cartoon overshoot) for modular reveals.
 */
export const snappySpring = (
  frame: number,
  fps: number,
  delay = 0,
  durationInFrames?: number
): number => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    durationInFrames,
    config: {
      damping: 28,
      stiffness: 190,
      mass: 1,
    },
  });
};
