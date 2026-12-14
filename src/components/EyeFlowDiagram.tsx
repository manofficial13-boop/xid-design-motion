import React from "react";
import { interpolate } from "remotion";
import { WARM_PAPER, smoothOut } from "../theme";
import { FONTS } from "../fonts";

type Point = readonly [number, number];

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const cubicPoint = (
  p0: Point,
  c1: Point,
  c2: Point,
  p3: Point,
  t: number
): Point => {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x =
    mt2 * mt * p0[0] +
    3 * mt2 * t * c1[0] +
    3 * mt * t2 * c2[0] +
    t2 * t * p3[0];
  const y =
    mt2 * mt * p0[1] +
    3 * mt2 * t * c1[1] +
    3 * mt * t2 * c2[1] +
    t2 * t * p3[1];
  return [x, y];
};

const cubicArcLength = (
  p0: Point,
  c1: Point,
  c2: Point,
  p3: Point,
  steps = 40
): number => {
  let len = 0;
  let prev = p0;
  for (let i = 1; i <= steps; i++) {
    const cur = cubicPoint(p0, c1, c2, p3, i / steps);
    len += Math.hypot(cur[0] - prev[0], cur[1] - prev[1]);
    prev = cur;
  }
  return len;
};

// --- Geometry Constants for Persistent 850x760 Canvas ---
const CHAOS_WAYPOINTS: readonly Point[] = [
  [174, 178], // Start inside Block 1 (f134)
  [622, 198], // Bounce 1: Block 2 Top-Right (f145 click)
  [222, 548], // Bounce 2: Block 3 Bottom-Left (f170 click)
  [248, 224], // Bounce 3: Block 1 Top-Left (f195 click)
  [628, 544], // Bounce 4: Block 4 Bottom-Right (f220 click)
  [446, 266], // Stalled confused mid-upper bounce (distinct angle, crisp dashes)
];

const CHAOS_SEG_LENGTHS = [
  Math.hypot(
    CHAOS_WAYPOINTS[1][0] - CHAOS_WAYPOINTS[0][0],
    CHAOS_WAYPOINTS[1][1] - CHAOS_WAYPOINTS[0][1]
  ),
  Math.hypot(
    CHAOS_WAYPOINTS[2][0] - CHAOS_WAYPOINTS[1][0],
    CHAOS_WAYPOINTS[2][1] - CHAOS_WAYPOINTS[1][1]
  ),
  Math.hypot(
    CHAOS_WAYPOINTS[3][0] - CHAOS_WAYPOINTS[2][0],
    CHAOS_WAYPOINTS[3][1] - CHAOS_WAYPOINTS[2][1]
  ),
  Math.hypot(
    CHAOS_WAYPOINTS[4][0] - CHAOS_WAYPOINTS[3][0],
    CHAOS_WAYPOINTS[4][1] - CHAOS_WAYPOINTS[3][1]
  ),
  Math.hypot(
    CHAOS_WAYPOINTS[5][0] - CHAOS_WAYPOINTS[4][0],
    CHAOS_WAYPOINTS[5][1] - CHAOS_WAYPOINTS[4][1]
  ),
] as const;

const CHAOS_TOTAL_LEN = CHAOS_SEG_LENGTHS.reduce((sum, l) => sum + l, 0);

const CHAOS_PATH_D = `M ${CHAOS_WAYPOINTS[0][0]} ${CHAOS_WAYPOINTS[0][1]} L ${CHAOS_WAYPOINTS[1][0]} ${CHAOS_WAYPOINTS[1][1]} L ${CHAOS_WAYPOINTS[2][0]} ${CHAOS_WAYPOINTS[2][1]} L ${CHAOS_WAYPOINTS[3][0]} ${CHAOS_WAYPOINTS[3][1]} L ${CHAOS_WAYPOINTS[4][0]} ${CHAOS_WAYPOINTS[4][1]} L ${CHAOS_WAYPOINTS[5][0]} ${CHAOS_WAYPOINTS[5][1]}`;

// Smooth C1-continuous S-curve connecting 01 (HOOK) -> 02 (CONTEXT) -> 03 (ACTION)
const GUIDED_P1: Point = [156, 260];
const GUIDED_P2: Point = [466, 492];
const GUIDED_P3: Point = [688, 634];

const GUIDED_SEG1_C1: Point = [156, 404];
const GUIDED_SEG1_C2: Point = [322, 446];
const GUIDED_SEG2_C1: Point = [582, 529];
const GUIDED_SEG2_C2: Point = [688, 558];

const GUIDED_SEG1_D = `M ${GUIDED_P1[0]} ${GUIDED_P1[1]} C ${GUIDED_SEG1_C1[0]} ${GUIDED_SEG1_C1[1]}, ${GUIDED_SEG1_C2[0]} ${GUIDED_SEG1_C2[1]}, ${GUIDED_P2[0]} ${GUIDED_P2[1]}`;
const GUIDED_SEG2_D = `M ${GUIDED_P2[0]} ${GUIDED_P2[1]} C ${GUIDED_SEG2_C1[0]} ${GUIDED_SEG2_C1[1]}, ${GUIDED_SEG2_C2[0]} ${GUIDED_SEG2_C2[1]}, ${GUIDED_P3[0]} ${GUIDED_P3[1]}`;

const GUIDED_SEG1_LEN = cubicArcLength(
  GUIDED_P1,
  GUIDED_SEG1_C1,
  GUIDED_SEG1_C2,
  GUIDED_P2
);
const GUIDED_SEG2_LEN = cubicArcLength(
  GUIDED_P2,
  GUIDED_SEG2_C1,
  GUIDED_SEG2_C2,
  GUIDED_P3
);

type FlatBlockSpec = {
  readonly id: string;
  readonly title: string;
  readonly cta: string;
};

const FLAT_BLOCKS: readonly FlatBlockSpec[] = [
  { id: "b1", title: "Studio Journal", cta: "Read" },
  { id: "b2", title: "Issue 04 Notes", cta: "Info" },
  { id: "b3", title: "Event Schedule", cta: "Open" },
  { id: "b4", title: "Register Seat", cta: "Join" },
];

/**
 * Layer A — Flat / Equal-Weight Wireframe Layout (4 identical blocks, zero hierarchy).
 */
const FlatWireframeLayer: React.FC<{
  readonly width: number;
  readonly height: number;
}> = ({ width, height }) => (
  <div
    style={{
      width,
      height,
      boxSizing: "border-box",
      padding: 44,
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gridTemplateRows: "1fr 1fr",
      gap: 24,
    }}
  >
    {FLAT_BLOCKS.map((block) => (
      <div
        key={block.id}
        style={{
          backgroundColor: WARM_PAPER.surfaceBlock,
          border: "1px solid rgba(20, 20, 20, 0.24)",
          borderRadius: 3,
          padding: "28px 28px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div
            style={{
              width: 38,
              height: 38,
              backgroundColor: "#D8D2C6",
              border: "1px solid rgba(20, 20, 20, 0.18)",
              borderRadius: 2,
              marginBottom: 20,
            }}
          />
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 23,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#33302C",
              marginBottom: 14,
            }}
          >
            {block.title}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            <div
              style={{
                width: "92%",
                height: 8,
                backgroundColor: "rgba(20, 20, 20, 0.20)",
                borderRadius: 2,
              }}
            />
            <div
              style={{
                width: "68%",
                height: 8,
                backgroundColor: "rgba(20, 20, 20, 0.16)",
                borderRadius: 2,
              }}
            />
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.1em",
              color: "#4A4741",
              border: "1px solid rgba(20, 20, 20, 0.24)",
              backgroundColor: WARM_PAPER.surface,
              padding: "7px 16px",
              borderRadius: 2,
            }}
          >
            {block.cta}
          </span>
        </div>
      </div>
    ))}
  </div>
);

/**
 * Layer B — 3-Level Clear Hierarchy Layout:
 * (1) Large high-contrast dark Hero Headline block on top
 * (2) Balanced medium Visual/Text sub-block in the middle
 * (3) Crisp small dark CTA pill at bottom-right
 */
const GuidedHierarchyLayer: React.FC<{
  readonly width: number;
  readonly height: number;
}> = ({ width, height }) => (
  <div
    style={{
      width,
      height,
      boxSizing: "border-box",
      padding: 48,
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }}
  >
    {/* Level 1: Large Dark Hero Headline Block (Visual Anchor) */}
    <div
      style={{
        width: "100%",
        height: 264,
        backgroundColor: WARM_PAPER.ink,
        borderRadius: 4,
        padding: "32px 38px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontSize: 13,
          letterSpacing: "0.18em",
          color: "rgba(247, 245, 240, 0.56)",
          marginBottom: 14,
        }}
      >
        ISSUE 04  ·  EDITORIAL SYSTEM
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 58,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1.02,
          color: WARM_PAPER.surface,
          marginBottom: 12,
        }}
      >
        Form &amp; Focus
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 20,
          fontWeight: 400,
          letterSpacing: "-0.01em",
          color: "rgba(247, 245, 240, 0.68)",
        }}
      >
        Contrast leads the eye before a word is read.
      </div>
    </div>

    {/* Level 2: Medium Visual + Text Sub-Block */}
    <div
      style={{
        width: "100%",
        height: 214,
        display: "flex",
        gap: 32,
        alignItems: "stretch",
      }}
    >
      {/* Quiet Warm Architectural Visual Plate */}
      <div
        style={{
          width: 316,
          backgroundColor: WARM_PAPER.surfaceBlock,
          border: `1px solid ${WARM_PAPER.border}`,
          borderRadius: 3,
          padding: 24,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 11,
              letterSpacing: "0.14em",
              color: WARM_PAPER.muted,
            }}
          >
            FIG. 02
          </span>
          <div
            style={{
              width: 24,
              height: 1,
              backgroundColor: WARM_PAPER.borderStrong,
            }}
          />
        </div>

        {/* Abstract editorial proportion bars */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div
            style={{
              width: "100%",
              height: 44,
              backgroundColor: WARM_PAPER.surfaceBlockInner,
              border: `1px solid ${WARM_PAPER.borderSubtle}`,
              borderRadius: 2,
            }}
          />
          <div style={{ display: "flex", gap: 10 }}>
            <div
              style={{
                flex: 2,
                height: 28,
                backgroundColor: "rgba(20, 20, 20, 0.14)",
                borderRadius: 2,
              }}
            />
            <div
              style={{
                flex: 1,
                height: 28,
                backgroundColor: WARM_PAPER.surface,
                border: `1px solid ${WARM_PAPER.border}`,
                borderRadius: 2,
              }}
            />
          </div>
        </div>
      </div>

      {/* Medium Context Copy Block */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          paddingTop: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "-0.025em",
            lineHeight: 1.25,
            color: WARM_PAPER.ink,
            marginBottom: 16,
          }}
        >
          Scale sets the reading rhythm.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          <div
            style={{
              width: "96%",
              height: 8,
              backgroundColor: "rgba(20, 20, 20, 0.15)",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: "84%",
              height: 8,
              backgroundColor: "rgba(20, 20, 20, 0.12)",
              borderRadius: 2,
            }}
          />
          <div
            style={{
              width: "60%",
              height: 8,
              backgroundColor: "rgba(20, 20, 20, 0.10)",
              borderRadius: 2,
            }}
          />
        </div>
      </div>
    </div>

    {/* Level 3: Quiet Metadata + Crisp Small Dark CTA Pill Bottom-Right */}
    <div
      style={{
        width: "100%",
        height: 102,
        borderTop: `1px solid ${WARM_PAPER.border}`,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        paddingBottom: 4,
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 12,
            letterSpacing: "0.14em",
            color: WARM_PAPER.dim,
          }}
        >
          BANDUNG  ·  STUDIO SERIES
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 18,
            fontWeight: 500,
            color: WARM_PAPER.muted,
          }}
        >
          14 Nov 2026 · 14:00 WIB
        </span>
      </div>

      <div
        style={{
          backgroundColor: WARM_PAPER.ink,
          color: WARM_PAPER.surface,
          borderRadius: 999,
          padding: "14px 30px",
          fontFamily: FONTS.mono,
          fontSize: 14,
          fontWeight: 600,
          letterSpacing: "0.14em",
          whiteSpace: "nowrap",
        }}
      >
        EXPLORE  -&gt;
      </div>
    </div>
  </div>
);

/**
 * Helper: Numbered Guided Node (01 HOOK, 02 CONTEXT, 03 ACTION)
 */
const GuidedNode: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly num: string;
  readonly label: string;
  readonly progress: number;
  readonly labelSide?: "right" | "left";
  readonly labelOffsetY?: number;
}> = ({ x, y, num, label, progress, labelSide = "right", labelOffsetY = 0 }) => {
  const p = clamp01(progress);
  if (p <= 0.002) return null;

  const scale = interpolate(p, [0, 1], [0.84, 1]);
  const ty = (1 - p) * 8;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate3d(-50%, -50%, 0) translate3d(0px, ${ty.toFixed(2)}px, 0px) scale(${scale.toFixed(4)})`,
        opacity: p,
        willChange: "transform, opacity",
        display: "flex",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 24,
      }}
    >
      {/* Numbered Circle Badge with Warm Paper Halo Ring */}
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 999,
          backgroundColor: WARM_PAPER.ink,
          border: `3px solid ${WARM_PAPER.surface}`,
          boxShadow: "0 2px 10px rgba(20, 20, 20, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.02em",
          color: WARM_PAPER.surface,
          boxSizing: "border-box",
        }}
      >
        {num}
      </div>

      {/* Crisp Mono Tag Pill */}
      <div
        style={{
          position: "absolute",
          ...(labelSide === "right" ? { left: 54 } : { right: 54 }),
          ...(labelOffsetY !== 0
            ? { transform: `translate3d(0px, ${labelOffsetY}px, 0px)` }
            : {}),
          backgroundColor: WARM_PAPER.surface,
          border: `1px solid ${WARM_PAPER.borderStrong}`,
          borderRadius: 2,
          padding: "5px 11px",
          fontFamily: FONTS.mono,
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: "0.16em",
          color: WARM_PAPER.ink,
          whiteSpace: "nowrap",
          boxShadow: "0 2px 8px rgba(20, 20, 20, 0.08)",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export type EyeFlowCardProps = {
  readonly frame: number;
  /** 0 = Flat 4-Block Wireframe, 1 = 3-Level Clear Hierarchy (GPU 2-Layer Cross-Morph) */
  readonly pShift: number;
  readonly width?: number;
  readonly height?: number;
};

/**
 * Persistent 850x760 Warm Paper Editorial Canvas for Reel02EyeFlow.
 * Maintains exact pixel-locked dimensions across f0..f660 with GPU-only Cross-Morph
 * and synchronized procedural SVG eye-tracking overlays.
 */
export const EyeFlowCard: React.FC<EyeFlowCardProps> = ({
  frame,
  pShift,
  width = 850,
  height = 760,
}) => {
  const s = clamp01(pShift);

  // Layer A (Flat 4-blocks) -> Layer B (3-level hierarchy) GPU Cross-Morph
  const aOpacity = 1 - s;
  const aTy = -10 * s;
  const aBlur = s > 0 && s < 1 ? s * 3.5 : 0;

  const bOpacity = s;
  const bTy = (1 - s) * 12;
  const bBlur = s > 0 && s < 1 ? (1 - s) * 3.5 : 0;

  // --- Phase 1 (f85-265): Chaotic Red Eye Path + LOST FOCUS Stamp (shifted -45f) ---
  const chaosOverlayOpacity =
    frame >= 85 && frame <= 277
      ? interpolate(frame, [85, 92, 251, 271], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const seg0 = smoothOut(frame, 85, 100);
  const seg1 = smoothOut(frame, 100, 125);
  const seg2 = smoothOut(frame, 125, 150);
  const seg3 = smoothOut(frame, 150, 175);
  const seg4 = smoothOut(frame, 175, 199);

  const chaosDrawnLen =
    seg0 * CHAOS_SEG_LENGTHS[0] +
    seg1 * CHAOS_SEG_LENGTHS[1] +
    seg2 * CHAOS_SEG_LENGTHS[2] +
    seg3 * CHAOS_SEG_LENGTHS[3] +
    seg4 * CHAOS_SEG_LENGTHS[4];

  let dotX = CHAOS_WAYPOINTS[0][0];
  let dotY = CHAOS_WAYPOINTS[0][1];
  if (seg0 < 1) {
    dotX = lerp(CHAOS_WAYPOINTS[0][0], CHAOS_WAYPOINTS[1][0], seg0);
    dotY = lerp(CHAOS_WAYPOINTS[0][1], CHAOS_WAYPOINTS[1][1], seg0);
  } else if (seg1 < 1) {
    dotX = lerp(CHAOS_WAYPOINTS[1][0], CHAOS_WAYPOINTS[2][0], seg1);
    dotY = lerp(CHAOS_WAYPOINTS[1][1], CHAOS_WAYPOINTS[2][1], seg1);
  } else if (seg2 < 1) {
    dotX = lerp(CHAOS_WAYPOINTS[2][0], CHAOS_WAYPOINTS[3][0], seg2);
    dotY = lerp(CHAOS_WAYPOINTS[2][1], CHAOS_WAYPOINTS[3][1], seg2);
  } else if (seg3 < 1) {
    dotX = lerp(CHAOS_WAYPOINTS[3][0], CHAOS_WAYPOINTS[4][0], seg3);
    dotY = lerp(CHAOS_WAYPOINTS[3][1], CHAOS_WAYPOINTS[4][1], seg3);
  } else {
    dotX = lerp(CHAOS_WAYPOINTS[4][0], CHAOS_WAYPOINTS[5][0], seg4);
    dotY = lerp(CHAOS_WAYPOINTS[4][1], CHAOS_WAYPOINTS[5][1], seg4);
  }

  const bounceHitFrames = [100, 125, 150, 175] as const;

  // LOST FOCUS Stamp (f205 -> f221, exits with chaos overlay f251..271)
  const lostStampP = smoothOut(frame, 205, 221);
  const lostStampOpacity = lostStampP * chaosOverlayOpacity;
  const lostStampScale = interpolate(lostStampP, [0, 1], [1.08, 1]);

  // --- Phase 2 (f265-395): Visual Anchor Tilted Charcoal Ribbon ---
  const anchorEnter = smoothOut(frame, 299, 319);
  const anchorExit = smoothOut(frame, 373, 393);
  const anchorOpacity = anchorEnter * (1 - anchorExit);
  const anchorTy = (1 - anchorEnter) * 10 - anchorExit * 8;

  // --- Phase 3 (f395-615): Guided Flow Curve + Nodes 01->02->03 + CLEAR PATH ---
  const guidedOpacity =
    frame >= 415 && frame <= 645
      ? interpolate(frame, [415, 423, 615, 637], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const node01P = smoothOut(frame, 420, 438);
  const curve1P = smoothOut(frame, 429, 470);
  const node02P = smoothOut(frame, 470, 488);
  const curve2P = smoothOut(frame, 479, 520);
  const node03P = smoothOut(frame, 520, 538);

  // Calm flowing dashes along the Bezier path (-0.55px/frame)
  const dashFlowOffset = -Math.max(0, frame - 420) * 0.55;

  // CLEAR PATH Olive Stamp (f575 synced to shutter SFX)
  const clearStampP = smoothOut(frame, 575, 591);
  const clearStampOpacity = clearStampP * guidedOpacity;
  const clearStampScale = interpolate(clearStampP, [0, 1], [1.07, 1]);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: WARM_PAPER.surface,
        border: `1px solid ${WARM_PAPER.border}`,
        borderRadius: 4,
        boxSizing: "border-box",
        boxShadow: "0 12px 34px rgba(20, 20, 20, 0.055)",
      }}
    >
      {/* Inner Clipped Content Area for 2-Layer Cross-Morph */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          borderRadius: 4,
        }}
      >
        {/* Layer A: Flat 4-Block Wireframe */}
        {aOpacity > 0.002 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: aOpacity,
              transform:
                aTy !== 0
                  ? `translate3d(0px, ${aTy.toFixed(2)}px, 0px)`
                  : undefined,
              filter: aBlur > 0.12 ? `blur(${aBlur.toFixed(2)}px)` : undefined,
              willChange: "transform, opacity",
            }}
          >
            <FlatWireframeLayer width={width} height={height} />
          </div>
        )}

        {/* Layer B: 3-Level Clear Hierarchy */}
        {bOpacity > 0.002 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: bOpacity,
              transform:
                bTy !== 0
                  ? `translate3d(0px, ${bTy.toFixed(2)}px, 0px)`
                  : undefined,
              filter: bBlur > 0.12 ? `blur(${bBlur.toFixed(2)}px)` : undefined,
              willChange: "transform, opacity",
            }}
          >
            <GuidedHierarchyLayer width={width} height={height} />
          </div>
        )}
      </div>

      {/* PHASE 1 OVERLAY: Chaotic Red Dashed Eye Path + Tracking Dot + LOST FOCUS Stamp */}
      {chaosOverlayOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: chaosOverlayOpacity,
            pointerEvents: "none",
            zIndex: 18,
            willChange: "opacity",
          }}
        >
          <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <mask id="chaos-path-reveal">
                <path
                  d={CHAOS_PATH_D}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={CHAOS_TOTAL_LEN}
                  strokeDashoffset={Math.max(0, CHAOS_TOTAL_LEN - chaosDrawnLen)}
                />
              </mask>
            </defs>

            {/* Dashed Terracotta Path */}
            <path
              d={CHAOS_PATH_D}
              fill="none"
              stroke={WARM_PAPER.terracotta}
              strokeWidth={3}
              strokeDasharray="10 8"
              strokeLinecap="round"
              strokeLinejoin="round"
              mask="url(#chaos-path-reveal)"
            />

            {/* Hit Marker Rings at Each Bounce Click */}
            {bounceHitFrames.map((hitFrame, idx) => {
              const hitP = smoothOut(frame, hitFrame, hitFrame + 16);
              if (hitP <= 0.005) return null;
              const [wx, wy] = CHAOS_WAYPOINTS[idx + 1];
              const ringR = interpolate(hitP, [0, 1], [6, 18]);
              const ringOpacity = interpolate(hitP, [0, 0.25, 1], [0, 0.55, 0.22]);
              return (
                <g key={`hit-${hitFrame}`}>
                  <circle
                    cx={wx}
                    cy={wy}
                    r={ringR}
                    fill="none"
                    stroke={WARM_PAPER.terracotta}
                    strokeWidth={1.5}
                    opacity={ringOpacity}
                  />
                  <circle
                    cx={wx}
                    cy={wy}
                    r={4}
                    fill={WARM_PAPER.terracotta}
                    opacity={0.75}
                  />
                </g>
              );
            })}

            {/* Active Leading Eye Dot */}
            {chaosDrawnLen > 1 && (
              <g>
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={15}
                  fill={WARM_PAPER.terracotta}
                  opacity={0.18}
                />
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={7}
                  fill={WARM_PAPER.terracotta}
                  stroke={WARM_PAPER.surface}
                  strokeWidth={2.5}
                />
              </g>
            )}
          </svg>

          {/* Red ✕ + Tilted Thin-Line Editorial Stamp: LOST FOCUS */}
          {lostStampOpacity > 0.002 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate3d(-50%, -50%, 0) rotate(-6deg) scale(${lostStampScale.toFixed(4)})`,
                opacity: lostStampOpacity,
                willChange: "transform, opacity",
                backgroundColor: "rgba(247, 245, 240, 0.96)",
                border: `2px solid ${WARM_PAPER.terracotta}`,
                borderRadius: 3,
                padding: "14px 26px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                boxShadow: "0 10px 28px rgba(20, 20, 20, 0.12)",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 26,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: WARM_PAPER.terracotta,
                }}
              >
                ✕
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  color: WARM_PAPER.terracotta,
                  whiteSpace: "nowrap",
                }}
              >
                LOST FOCUS
              </span>
            </div>
          )}
        </div>
      )}

      {/* PHASE 2 OVERLAY: Tilted Charcoal Ribbon — Visual Anchor */}
      {anchorOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            top: 26,
            right: 28,
            opacity: anchorOpacity,
            transform: `translate3d(0px, ${anchorTy.toFixed(2)}px, 0px) rotate(-2deg)`,
            willChange: "transform, opacity",
            backgroundColor: WARM_PAPER.ink,
            border: `1px solid ${WARM_PAPER.highlight}`,
            borderRadius: 2,
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 8px 22px rgba(20, 20, 20, 0.18)",
            pointerEvents: "none",
            zIndex: 22,
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              backgroundColor: WARM_PAPER.highlight,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: WARM_PAPER.surface,
              whiteSpace: "nowrap",
            }}
          >
            Visual Anchor
          </span>
        </div>
      )}

      {/* PHASE 3 OVERLAY: Smooth Flowing Dashed Bezier Curve + 01/02/03 Nodes + CLEAR PATH */}
      {guidedOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: guidedOpacity,
            pointerEvents: "none",
            zIndex: 20,
            willChange: "opacity",
          }}
        >
          <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <mask id="guided-seg1-mask">
                <path
                  d={GUIDED_SEG1_D}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={10}
                  strokeLinecap="round"
                  strokeDasharray={GUIDED_SEG1_LEN}
                  strokeDashoffset={GUIDED_SEG1_LEN * (1 - curve1P)}
                />
              </mask>
              <mask id="guided-seg2-mask">
                <path
                  d={GUIDED_SEG2_D}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={10}
                  strokeLinecap="round"
                  strokeDasharray={GUIDED_SEG2_LEN}
                  strokeDashoffset={GUIDED_SEG2_LEN * (1 - curve2P)}
                />
              </mask>
            </defs>

            {/* Subtle warm-paper backing halo under curve so dark dashes stay crisp over any edge */}
            <path
              d={GUIDED_SEG1_D}
              fill="none"
              stroke={WARM_PAPER.surface}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={0.85}
              mask="url(#guided-seg1-mask)"
            />
            <path
              d={GUIDED_SEG2_D}
              fill="none"
              stroke={WARM_PAPER.surface}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={0.85}
              mask="url(#guided-seg2-mask)"
            />

            {/* Flowing Dashed Bezier Curve (#141414) */}
            <path
              d={GUIDED_SEG1_D}
              fill="none"
              stroke={WARM_PAPER.ink}
              strokeWidth={2.75}
              strokeDasharray="9 7"
              strokeDashoffset={dashFlowOffset}
              strokeLinecap="round"
              mask="url(#guided-seg1-mask)"
            />
            <path
              d={GUIDED_SEG2_D}
              fill="none"
              stroke={WARM_PAPER.ink}
              strokeWidth={2.75}
              strokeDasharray="9 7"
              strokeDashoffset={dashFlowOffset}
              strokeLinecap="round"
              mask="url(#guided-seg2-mask)"
            />
          </svg>

          {/* 3 Sequential Numbered Nodes */}
          <GuidedNode
            x={GUIDED_P1[0]}
            y={GUIDED_P1[1]}
            num="01"
            label="HOOK"
            progress={node01P}
            labelSide="right"
          />
          <GuidedNode
            x={GUIDED_P2[0]}
            y={GUIDED_P2[1]}
            num="02"
            label="CONTEXT"
            progress={node02P}
            labelSide="right"
            labelOffsetY={-14}
          />
          <GuidedNode
            x={GUIDED_P3[0]}
            y={GUIDED_P3[1]}
            num="03"
            label="ACTION"
            progress={node03P}
            labelSide="left"
          />

          {/* Olive Green ✓ + Tilted Thin-Line Editorial Stamp: CLEAR PATH */}
          {clearStampOpacity > 0.002 && (
            <div
              style={{
                position: "absolute",
                top: 24,
                right: 26,
                transform: `rotate(-5deg) scale(${clearStampScale.toFixed(4)})`,
                opacity: clearStampOpacity,
                willChange: "transform, opacity",
                backgroundColor: "rgba(247, 245, 240, 0.97)",
                border: `2px solid ${WARM_PAPER.olive}`,
                borderRadius: 3,
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 8px 24px rgba(20, 20, 20, 0.12)",
                zIndex: 30,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 700,
                  lineHeight: 1,
                  color: WARM_PAPER.olive,
                }}
              >
                ✓
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: WARM_PAPER.olive,
                  whiteSpace: "nowrap",
                }}
              >
                CLEAR PATH
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Side-by-Side Clean Compare View (f660–780):
 * Two pixel-identical fixed-height mini-canvases (413 x 560 card + label bar).
 * Left: Flat wireframe + chaotic terracotta path + "✕ Acak"
 * Right: Hierarchy layout + clean 01 -> 02 -> 03 curve + "✓ Terarah"
 */
export const EyeFlowCompare: React.FC<{
  readonly frame: number;
  readonly width?: number;
}> = ({ frame, width = 850 }) => {
  const gap = 24;
  const colW = (width - gap) / 2; // 413px exact
  const cardH = 540; // EXACT FIXED HEIGHT for both left and right mini-canvases

  const leftEnter = smoothOut(frame, 621, 647);
  const rightEnter = smoothOut(frame, 631, 657);
  const flowOffset = -Math.max(0, frame - 615) * 0.45;

  return (
    <div
      style={{
        width,
        display: "flex",
        gap,
        alignItems: "flex-start",
      }}
    >
      {/* LEFT MINI-CANVAS: FLAT + CHAOTIC RED PATH */}
      <div
        style={{
          width: colW,
          opacity: leftEnter,
          transform: `translate3d(0px, ${((1 - leftEnter) * 18).toFixed(2)}px, 0px)`,
          willChange: "transform, opacity",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            position: "relative",
            width: colW,
            height: cardH,
            backgroundColor: WARM_PAPER.surface,
            border: `1px solid ${WARM_PAPER.border}`,
            borderRadius: 4,
            padding: 24,
            boxSizing: "border-box",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 14,
            boxShadow: "0 8px 24px rgba(20, 20, 20, 0.045)",
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={`mini-flat-${i}`}
              style={{
                backgroundColor: WARM_PAPER.surfaceBlock,
                border: "1px solid rgba(20, 20, 20, 0.22)",
                borderRadius: 3,
                padding: 16,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <div>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    backgroundColor: "#D8D2C6",
                    border: "1px solid rgba(20, 20, 20, 0.14)",
                    borderRadius: 2,
                    marginBottom: 14,
                  }}
                />
                <div
                  style={{
                    width: "82%",
                    height: 9,
                    backgroundColor: "rgba(20, 20, 20, 0.34)",
                    borderRadius: 2,
                    marginBottom: 9,
                  }}
                />
                <div
                  style={{
                    width: "66%",
                    height: 6,
                    backgroundColor: "rgba(20, 20, 20, 0.18)",
                    borderRadius: 2,
                    marginBottom: 6,
                  }}
                />
                <div
                  style={{
                    width: "54%",
                    height: 6,
                    backgroundColor: "rgba(20, 20, 20, 0.15)",
                    borderRadius: 2,
                  }}
                />
              </div>
              <div
                style={{
                  width: 48,
                  height: 18,
                  backgroundColor: WARM_PAPER.surface,
                  border: "1px solid rgba(20, 20, 20, 0.22)",
                  borderRadius: 2,
                }}
              />
            </div>
          ))}

          {/* Tangled Chaotic Terracotta Overlay */}
          <svg
            width={colW}
            height={cardH}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <path
              d="M 92 126 L 306 144 L 106 392 L 136 164 L 314 388 L 234 218"
              fill="none"
              stroke={WARM_PAPER.terracotta}
              strokeWidth={2.5}
              strokeDasharray="7 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [306, 144],
              [106, 392],
              [136, 164],
              [314, 388],
            ].map(([cx, cy], idx) => (
              <circle
                key={`mc-${idx}`}
                cx={cx}
                cy={cy}
                r={4.5}
                fill={WARM_PAPER.terracotta}
              />
            ))}
            <circle
              cx={234}
              cy={218}
              r={6}
              fill={WARM_PAPER.terracotta}
              stroke={WARM_PAPER.surface}
              strokeWidth={2}
            />
          </svg>
        </div>

        {/* Clean Footer Label: ✕ Acak */}
        <div
          style={{
            height: 52,
            border: `1px solid rgba(200, 75, 49, 0.34)`,
            backgroundColor: WARM_PAPER.surface,
            borderRadius: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 20,
              fontWeight: 700,
              color: WARM_PAPER.terracotta,
            }}
          >
            ✕
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: WARM_PAPER.terracotta,
            }}
          >
            Acak
          </span>
        </div>
      </div>

      {/* RIGHT MINI-CANVAS: HIERARCHY + GUIDED 01 -> 02 -> 03 */}
      <div
        style={{
          width: colW,
          opacity: rightEnter,
          transform: `translate3d(0px, ${((1 - rightEnter) * 18).toFixed(2)}px, 0px)`,
          willChange: "transform, opacity",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div
          style={{
            position: "relative",
            width: colW,
            height: cardH,
            backgroundColor: WARM_PAPER.surface,
            border: `1px solid ${WARM_PAPER.borderStrong}`,
            borderRadius: 4,
            padding: 24,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 8px 24px rgba(20, 20, 20, 0.06)",
          }}
        >
          {/* Mini Level 1: Dark Hero */}
          <div
            style={{
              width: "100%",
              height: 186,
              backgroundColor: WARM_PAPER.ink,
              borderRadius: 3,
              padding: "20px 22px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
            }}
          >
            <div
              style={{
                width: 78,
                height: 6,
                backgroundColor: "rgba(247, 245, 240, 0.36)",
                borderRadius: 2,
                marginBottom: 14,
              }}
            />
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: "-0.035em",
                lineHeight: 1.05,
                color: WARM_PAPER.surface,
                marginBottom: 10,
              }}
            >
              Form &amp; Focus
            </div>
            <div
              style={{
                width: "76%",
                height: 7,
                backgroundColor: "rgba(247, 245, 240, 0.44)",
                borderRadius: 2,
              }}
            />
          </div>

          {/* Mini Level 2: Visual + Text Sub-Block */}
          <div
            style={{
              width: "100%",
              height: 158,
              display: "flex",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 144,
                backgroundColor: WARM_PAPER.surfaceBlock,
                border: `1px solid ${WARM_PAPER.border}`,
                borderRadius: 3,
                padding: 12,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 6,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 36,
                  backgroundColor: WARM_PAPER.surfaceBlockInner,
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  width: "68%",
                  height: 16,
                  backgroundColor: "rgba(20, 20, 20, 0.14)",
                  borderRadius: 2,
                }}
              />
            </div>

            <div
              style={{
                flex: 1,
                paddingTop: 8,
                display: "flex",
                flexDirection: "column",
                gap: 9,
              }}
            >
              <div
                style={{
                  width: "90%",
                  height: 11,
                  backgroundColor: WARM_PAPER.ink,
                  borderRadius: 2,
                  marginBottom: 4,
                }}
              />
              <div
                style={{
                  width: "94%",
                  height: 7,
                  backgroundColor: "rgba(20, 20, 20, 0.16)",
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  width: "78%",
                  height: 7,
                  backgroundColor: "rgba(20, 20, 20, 0.13)",
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  width: "56%",
                  height: 7,
                  backgroundColor: "rgba(20, 20, 20, 0.10)",
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          {/* Mini Level 3: CTA Pill Bottom-Right */}
          <div
            style={{
              width: "100%",
              height: 72,
              borderTop: `1px solid ${WARM_PAPER.border}`,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                width: 90,
                height: 7,
                backgroundColor: "rgba(20, 20, 20, 0.16)",
                borderRadius: 2,
                marginBottom: 14,
              }}
            />
            <div
              style={{
                backgroundColor: WARM_PAPER.ink,
                color: WARM_PAPER.surface,
                borderRadius: 999,
                padding: "9px 18px",
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.12em",
              }}
            >
              EXPLORE -&gt;
            </div>
          </div>

          {/* Clean Guided Bezier Curve + 01 -> 02 -> 03 Nodes */}
          <svg
            width={colW}
            height={cardH}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <path
              d="M 88 176 C 88 286, 168 312, 232 346 C 284 374, 326 394, 326 460"
              fill="none"
              stroke={WARM_PAPER.surface}
              strokeWidth={5}
              opacity={0.9}
            />
            <path
              d="M 88 176 C 88 286, 168 312, 232 346 C 284 374, 326 394, 326 460"
              fill="none"
              stroke={WARM_PAPER.ink}
              strokeWidth={2.25}
              strokeDasharray="7 6"
              strokeDashoffset={flowOffset}
              strokeLinecap="round"
            />
          </svg>

          {(
            [
              [88, 176, "01"],
              [232, 346, "02"],
              [326, 460, "03"],
            ] as const
          ).map(([nx, ny, num]) => (
            <div
              key={`mini-node-${num}`}
              style={{
                position: "absolute",
                left: nx,
                top: ny,
                transform: "translate3d(-50%, -50%, 0)",
                width: 34,
                height: 34,
                borderRadius: 999,
                backgroundColor: WARM_PAPER.ink,
                border: `2.5px solid ${WARM_PAPER.surface}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 700,
                color: WARM_PAPER.surface,
                boxSizing: "border-box",
              }}
            >
              {num}
            </div>
          ))}
        </div>

        {/* Clean Footer Label: ✓ Terarah */}
        <div
          style={{
            height: 52,
            border: `1px solid rgba(46, 94, 78, 0.36)`,
            backgroundColor: WARM_PAPER.surface,
            borderRadius: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 20,
              fontWeight: 700,
              color: WARM_PAPER.olive,
            }}
          >
            ✓
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: WARM_PAPER.olive,
            }}
          >
            Terarah
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Static Centerpiece Diagram for Reel02Cover4x5 (900 x 696 framed preview).
 * Shows the 3-level Warm Paper editorial hierarchy with the curved 01 -> 02 -> 03 path.
 */
export const EyeFlowCoverArtwork: React.FC<{
  readonly width?: number;
  readonly height?: number;
}> = ({ width = 900, height = 690 }) => {
  // Scale the exact 850x760 guided card cleanly into the framed cover box without distortion
  // Better: render natively at exact width x height for 100% razor-sharp 1px hairlines.
  const p1: Point = [164, 242];
  const p2: Point = [488, 456];
  const p3: Point = [748, 578];
  const curveD = `M ${p1[0]} ${p1[1]} C 164 374, 336 410, ${p2[0]} ${p2[1]} C 618 492, ${p3[0]} 512, ${p3[0]} ${p3[1]}`;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: WARM_PAPER.surface,
        border: `1px solid ${WARM_PAPER.border}`,
        borderRadius: 4,
        padding: 44,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 14px 36px rgba(20, 20, 20, 0.055)",
      }}
    >
      {/* Level 1: Dark Hero Block */}
      <div
        style={{
          width: "100%",
          height: 242,
          backgroundColor: WARM_PAPER.ink,
          borderRadius: 4,
          padding: "30px 36px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.18em",
            color: "rgba(247, 245, 240, 0.56)",
            marginBottom: 12,
          }}
        >
          ISSUE 04  ·  VISUAL ANCHOR
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.02,
            color: WARM_PAPER.surface,
            marginBottom: 10,
          }}
        >
          Form &amp; Focus
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 19,
            fontWeight: 400,
            color: "rgba(247, 245, 240, 0.68)",
          }}
        >
          Contrast leads the eye before a word is read.
        </div>
      </div>

      {/* Level 2: Medium Visual + Context Block */}
      <div
        style={{
          width: "100%",
          height: 194,
          display: "flex",
          gap: 30,
        }}
      >
        <div
          style={{
            width: 332,
            backgroundColor: WARM_PAPER.surfaceBlock,
            border: `1px solid ${WARM_PAPER.border}`,
            borderRadius: 3,
            padding: 22,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 11,
              letterSpacing: "0.14em",
              color: WARM_PAPER.muted,
            }}
          >
            FIG. 02
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            <div
              style={{
                width: "100%",
                height: 40,
                backgroundColor: WARM_PAPER.surfaceBlockInner,
                borderRadius: 2,
              }}
            />
            <div style={{ display: "flex", gap: 9 }}>
              <div
                style={{
                  flex: 2,
                  height: 24,
                  backgroundColor: "rgba(20, 20, 20, 0.14)",
                  borderRadius: 2,
                }}
              />
              <div
                style={{
                  flex: 1,
                  height: 24,
                  backgroundColor: WARM_PAPER.surface,
                  border: `1px solid ${WARM_PAPER.border}`,
                  borderRadius: 2,
                }}
              />
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            paddingTop: 8,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: "-0.025em",
              color: WARM_PAPER.ink,
              marginBottom: 14,
            }}
          >
            Scale sets the reading rhythm.
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                width: "94%",
                height: 8,
                backgroundColor: "rgba(20, 20, 20, 0.15)",
                borderRadius: 2,
              }}
            />
            <div
              style={{
                width: "80%",
                height: 8,
                backgroundColor: "rgba(20, 20, 20, 0.12)",
                borderRadius: 2,
              }}
            />
            <div
              style={{
                width: "56%",
                height: 8,
                backgroundColor: "rgba(20, 20, 20, 0.10)",
                borderRadius: 2,
              }}
            />
          </div>
        </div>
      </div>

      {/* Level 3: Bottom Metadata + Dark CTA Pill */}
      <div
        style={{
          width: "100%",
          height: 92,
          borderTop: `1px solid ${WARM_PAPER.border}`,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          paddingBottom: 2,
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12,
              letterSpacing: "0.14em",
              color: WARM_PAPER.dim,
            }}
          >
            GUIDED HIERARCHY
          </span>
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 18,
              fontWeight: 500,
              color: WARM_PAPER.muted,
            }}
          >
            Hook · Context · Action
          </span>
        </div>

        <div
          style={{
            backgroundColor: WARM_PAPER.ink,
            color: WARM_PAPER.surface,
            borderRadius: 999,
            padding: "13px 28px",
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: "0.14em",
          }}
        >
          EXPLORE  -&gt;
        </div>
      </div>

      {/* Guided Curve SVG Overlay */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <path
          d={curveD}
          fill="none"
          stroke={WARM_PAPER.surface}
          strokeWidth={6}
          opacity={0.85}
        />
        <path
          d={curveD}
          fill="none"
          stroke={WARM_PAPER.ink}
          strokeWidth={2.75}
          strokeDasharray="9 7"
          strokeLinecap="round"
        />
      </svg>

      {/* 3 Numbered Nodes */}
      <GuidedNode
        x={p1[0]}
        y={p1[1]}
        num="01"
        label="HOOK"
        progress={1}
        labelSide="right"
      />
      <GuidedNode
        x={p2[0]}
        y={p2[1]}
        num="02"
        label="CONTEXT"
        progress={1}
        labelSide="right"
        labelOffsetY={-14}
      />
      <GuidedNode
        x={p3[0]}
        y={p3[1]}
        num="03"
        label="ACTION"
        progress={1}
        labelSide="left"
      />

      {/* Quiet Olive CLEAR PATH Stamp */}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 26,
          transform: "rotate(-4deg)",
          backgroundColor: "rgba(247, 245, 240, 0.97)",
          border: `1.5px solid ${WARM_PAPER.olive}`,
          borderRadius: 3,
          padding: "8px 16px",
          display: "flex",
          alignItems: "center",
          gap: 8,
          boxShadow: "0 6px 18px rgba(20, 20, 20, 0.10)",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 18,
            fontWeight: 700,
            color: WARM_PAPER.olive,
            lineHeight: 1,
          }}
        >
          ✓
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: WARM_PAPER.olive,
          }}
        >
          CLEAR PATH
        </span>
      </div>
    </div>
  );
};
