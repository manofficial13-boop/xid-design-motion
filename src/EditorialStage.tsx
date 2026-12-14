import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "./fonts";
import { MicroGrainOverlay } from "./components/MicroGrainOverlay";

export type EditorialStageProps = {
  /** Duration of the spoken voiceover in frames (excluding outro buffer). */
  readonly audioDurationFrames: number;
  /** Monospace index label shown at top of the 3:4 safe stage. */
  readonly indexLabel?: string;
};

/**
 * Strict Dark Matte Editorial Palette (Zero Neon / Zero Flashy Gradients)
 */
const PALETTE = {
  canvas: "#0E0E10",
  card: "#141414",
  cardBefore: "#17171A",
  cardBeforeInset: "#1C1C20",
  grid: "#1E1E22",
  borderStrong: "rgba(244, 244, 242, 0.22)",
  ink: "#F4F4F2",
  muted: "#8A8A8E",
  dim: "#5C5C62",
} as const;

/**
 * 3:4 / 4:5 Instagram Profile Grid Safe Zone centered inside 1080x1920:
 * Vertical span: y = 285..1635 (1350px tall), Horizontal margins >= 90px (900px wide).
 */
const SAFE_STAGE = {
  top: 285,
  bottom: 285,
  left: 90,
  right: 90,
  width: 900,
  height: 1350,
} as const;

const CARD_WIDTH = 900;
const CARD_HEIGHT = 600;

const smoothRange = (
  value: number,
  inputStart: number,
  inputEnd: number
): number => {
  return interpolate(value, [inputStart, inputEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
};

/**
 * Realistic amateur BEFORE layout:
 * Dense, crowded, flat typographic sizing, competing boxes, minimal breathing room.
 * Strictly matte grayscale — never cartoonish neon.
 */
const BeforeLayoutSpecimen: React.FC = () => (
  <div
    style={{
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      boxSizing: "border-box",
      backgroundColor: PALETTE.cardBefore,
      border: `1px solid ${PALETTE.grid}`,
      borderRadius: 2,
      padding: "24px 26px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      fontFamily: FONTS.sans,
      color: PALETTE.ink,
    }}
  >
    {/* Crowded header strip */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 14px",
        backgroundColor: PALETTE.cardBeforeInset,
        border: `1px solid ${PALETTE.grid}`,
      }}
    >
      <span style={{ fontSize: 20, fontWeight: 600, color: PALETTE.ink }}>
        XID DESIGN WORKSHOP 2026
      </span>
      <span style={{ fontSize: 18, fontWeight: 500, color: PALETTE.muted }}>
        LIMITED SEATS!!
      </span>
    </div>

    {/* Flat hierarchy text wall — all nearly identical size & tight leading */}
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: "14px 16px",
        backgroundColor: PALETTE.cardBeforeInset,
        border: `1px solid ${PALETTE.grid}`,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.2 }}>
        BELAJAR TIPOGRAFI &amp; LAYOUT EDITORIAL MODERN
      </div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 500,
          lineHeight: 1.28,
          color: PALETTE.ink,
        }}
      >
        Materi Lengkap: Grid System, Font Pairing, Hierarchy, Spacing, Dark Mode,
        dan Studi Kasus Redesign Brand Lokal.
      </div>
      <div style={{ fontSize: 21, fontWeight: 500, color: PALETTE.muted }}>
        Sabtu, 21 Nov 2026 | Pukul 14.00 - 17.00 WIB | Bandung &amp; Online Zoom
      </div>
    </div>

    {/* Competing cluttered info boxes */}
    <div style={{ display: "flex", gap: 10 }}>
      {[
        "EARLY BIRD Rp 249.000",
        "FREE E-BOOK + FILE FIGMA",
        "SERTIFIKAT + REKAMAN",
      ].map((label) => (
        <div
          key={label}
          style={{
            flex: 1,
            padding: "14px 10px",
            backgroundColor: PALETTE.cardBeforeInset,
            border: `1px solid ${PALETTE.grid}`,
            fontSize: 18,
            fontWeight: 600,
            textAlign: "center",
            lineHeight: 1.25,
            color: PALETTE.ink,
          }}
        >
          {label}
        </div>
      ))}
    </div>

    {/* Cramped crowded footer */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 16px",
        backgroundColor: PALETTE.cardBeforeInset,
        border: `1px solid ${PALETTE.grid}`,
      }}
    >
      <span style={{ fontSize: 19, fontWeight: 500, color: PALETTE.muted }}>
        Info: @xid.design | Link di Bio | Daftar Sekarang
      </span>
      <span
        style={{
          fontSize: 19,
          fontWeight: 700,
          color: PALETTE.canvas,
          backgroundColor: PALETTE.muted,
          padding: "8px 18px",
        }}
      >
        DAFTAR
      </span>
    </div>
  </div>
);

/**
 * Refined Dark Matte Editorial AFTER layout:
 * #141414 card surface, sharp typographic scale contrast, generous whitespace,
 * calm JetBrains Mono metadata index.
 */
const AfterLayoutSpecimen: React.FC = () => (
  <div
    style={{
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      boxSizing: "border-box",
      backgroundColor: PALETTE.card,
      border: `1px solid ${PALETTE.grid}`,
      borderRadius: 2,
      padding: "52px 54px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      fontFamily: FONTS.sans,
      color: PALETTE.ink,
    }}
  >
    {/* Quiet editorial top meta */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 22,
        borderBottom: `1px solid ${PALETTE.grid}`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 500,
          letterSpacing: "0.16em",
          color: PALETTE.muted,
        }}
      >
        XID WORKSHOP / SERIES 01
      </span>
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          letterSpacing: "0.14em",
          color: PALETTE.dim,
        }}
      >
        21 NOV 2026
      </span>
    </div>

    {/* Clear typographic focal point + generous negative space */}
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div
        style={{
          fontSize: 64,
          fontWeight: 600,
          lineHeight: 1.0,
          letterSpacing: "-0.035em",
          color: PALETTE.ink,
        }}
      >
        Editorial
        <br />
        Type Systems.
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 400,
          lineHeight: 1.45,
          letterSpacing: "-0.01em",
          color: PALETTE.muted,
          maxWidth: 620,
        }}
      >
        Hierarchy, Swiss grid discipline, and intentional whitespace for quiet
        interfaces.
      </div>
    </div>

    {/* Minimal structured footer */}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        paddingTop: 24,
        borderTop: `1px solid ${PALETTE.grid}`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          letterSpacing: "0.14em",
          color: PALETTE.muted,
        }}
      >
        BANDUNG · 14:00 WIB
      </span>
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: PALETTE.ink,
          border: `1px solid ${PALETTE.borderStrong}`,
          padding: "10px 20px",
          borderRadius: 2,
        }}
      >
        RESERVE -&gt;
      </span>
    </div>
  </div>
);

/**
 * EditorialStage:
 * - Animated 2D Swiss grid lines (1px #1E1E22) drawn smoothly via GPU scaleX/scaleY
 * - Monospace index header ("001 / 2026 — DESIGN NOTE")
 * - Persistent Before -> After comparison card cross-morphed along audio progress
 * - Strictly inside 1080x1350 center safe zone with >= 90px horizontal margins
 */
export const EditorialStage: React.FC<EditorialStageProps> = ({
  audioDurationFrames,
  indexLabel = "001 / 2026 — DESIGN NOTE",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const safeAudioFrames = Math.max(1, audioDurationFrames);
  const audioProgress = Math.min(1, Math.max(0, frame / safeAudioFrames));

  // Entrance timings (GPU-only)
  const gridDraw = smoothRange(frame, 0, Math.round(fps * 0.85));
  const headerIn = smoothRange(frame, 4, Math.round(fps * 0.65));
  const headlineIn = smoothRange(frame, 10, Math.round(fps * 0.85));
  const cardIn = smoothRange(frame, 14, Math.round(fps * 0.95));

  // Before -> After Cross-Morph driven by audio progress (around 58%..70% of VO)
  // Aligns cleanly with "...Begitu ukuran, bobot, dan ruang kosongnya diatur..."
  const morph = smoothRange(audioProgress, 0.56, 0.70);

  // Subtle architectural spacing rule overlay briefly highlights right after AFTER settles
  const spaceGuideIn = smoothRange(audioProgress, 0.70, 0.78);
  const spaceGuideOut = 1 - smoothRange(audioProgress, 0.90, 0.97);
  const spaceGuideOpacity = spaceGuideIn * spaceGuideOut;

  // Swiss 4-column grid coordinates inside the 900x1350 safe frame
  const columns = 4;
  const colWidth = SAFE_STAGE.width / columns;
  const verticalLines = Array.from({ length: columns + 1 }, (_, i) =>
    Math.round(SAFE_STAGE.left + i * colWidth)
  );
  const horizontalLines = [
    SAFE_STAGE.top,
    SAFE_STAGE.top + 86,
    SAFE_STAGE.top + 230,
    SAFE_STAGE.top + 850,
    SAFE_STAGE.top + SAFE_STAGE.height,
  ];

  // GPU-only cross-morph values for Before vs After layers
  const beforeOpacity = 1 - morph;
  const beforeTy = -10 * morph;
  const beforeBlur = morph > 0.01 && morph < 0.99 ? morph * 3.5 : 0;

  const afterOpacity = morph;
  const afterTy = (1 - morph) * 10;
  const afterBlur = morph > 0.01 && morph < 0.99 ? (1 - morph) * 3.5 : 0;

  // Subtle hairline wipe marker traveling left -> right across card during morph
  const wipeOpacity =
    morph > 0.02 && morph < 0.98
      ? Math.sin(morph * Math.PI) * 0.65
      : 0;
  const wipeTx = morph * CARD_WIDTH;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.canvas }}>
      {/* 1. Smoothly Drawn 2D Swiss Grid Lines (GPU scaleX/scaleY, zero layout jitter) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        {verticalLines.map((x, idx) => {
          const lineProgress = smoothRange(
            gridDraw,
            idx * 0.08,
            Math.min(1, idx * 0.08 + 0.68)
          );
          return (
            <div
              key={`grid-v-${x}`}
              style={{
                position: "absolute",
                left: x,
                top: SAFE_STAGE.top,
                width: 1,
                height: SAFE_STAGE.height,
                backgroundColor: PALETTE.grid,
                transformOrigin: "top center",
                transform: `scaleY(${lineProgress.toFixed(4)})`,
                willChange: "transform",
              }}
            />
          );
        })}

        {horizontalLines.map((y, idx) => {
          const lineProgress = smoothRange(
            gridDraw,
            idx * 0.08,
            Math.min(1, idx * 0.08 + 0.68)
          );
          return (
            <div
              key={`grid-h-${y}`}
              style={{
                position: "absolute",
                left: SAFE_STAGE.left,
                top: y,
                width: SAFE_STAGE.width,
                height: 1,
                backgroundColor: PALETTE.grid,
                transformOrigin: "left center",
                transform: `scaleX(${lineProgress.toFixed(4)})`,
                willChange: "transform",
              }}
            />
          );
        })}
      </div>

      {/* 2. Top Monospace Index Header (inside 3:4 safe zone) */}
      <div
        style={{
          position: "absolute",
          left: SAFE_STAGE.left,
          top: SAFE_STAGE.top + 28,
          width: SAFE_STAGE.width,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: headerIn,
          transform: `translate3d(0px, ${((1 - headerIn) * 8).toFixed(2)}px, 0px)`,
          willChange: "transform, opacity",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 500,
            letterSpacing: "0.16em",
            color: PALETTE.muted,
          }}
        >
          {indexLabel}
        </span>

        {/* Cross-morphed phase tag (BEFORE -> AFTER) */}
        <div
          style={{
            position: "relative",
            width: 240,
            height: 24,
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: "0.16em",
            textAlign: "right",
          }}
        >
          <span
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              color: PALETTE.muted,
              opacity: beforeOpacity,
              transform: `translate3d(0px, ${(-6 * morph).toFixed(2)}px, 0px)`,
              willChange: "transform, opacity",
            }}
          >
            01 / BEFORE
          </span>
          <span
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              color: PALETTE.ink,
              opacity: afterOpacity,
              transform: `translate3d(0px, ${((1 - morph) * 6).toFixed(2)}px, 0px)`,
              willChange: "transform, opacity",
            }}
          >
            02 / AFTER
          </span>
        </div>
      </div>

      {/* 3. Concise Editorial Headline (2-layer cross-morph, zero layout shift) */}
      <div
        style={{
          position: "absolute",
          left: SAFE_STAGE.left,
          top: SAFE_STAGE.top + 114,
          width: SAFE_STAGE.width,
          height: 100,
          opacity: headlineIn,
          transform: `translate3d(0px, ${((1 - headlineIn) * 10).toFixed(2)}px, 0px)`,
          willChange: "transform, opacity",
        }}
      >
        {/* Before headline state */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            fontFamily: FONTS.sans,
            fontSize: 44,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
            opacity: beforeOpacity,
            transform: `translate3d(0px, ${(-8 * morph).toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
          }}
        >
          Tanpa hierarki,{" "}
          <span style={{ color: PALETTE.muted }}>semua berebut fokus.</span>
        </div>

        {/* After headline state */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            fontFamily: FONTS.sans,
            fontSize: 44,
            fontWeight: 600,
            lineHeight: 1.12,
            letterSpacing: "-0.03em",
            color: PALETTE.ink,
            opacity: afterOpacity,
            transform: `translate3d(0px, ${((1 - morph) * 8).toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
          }}
        >
          Hierarki tegas,{" "}
          <span style={{ color: PALETTE.muted }}>ruang lega bernapas.</span>
        </div>
      </div>

      {/* 4. Persistent Pixel-Locked Comparison Card (Before -> After Cross-Morph) */}
      <div
        style={{
          position: "absolute",
          left: SAFE_STAGE.left,
          top: SAFE_STAGE.top + 230,
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          opacity: cardIn,
          transform: `translate3d(0px, ${((1 - cardIn) * 14).toFixed(2)}px, 0px)`,
          willChange: "transform, opacity",
          overflow: "hidden",
          borderRadius: 2,
        }}
      >
        {/* Layer A: BEFORE (dense / cluttered) */}
        {beforeOpacity > 0.002 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: beforeOpacity,
              transform:
                beforeTy !== 0
                  ? `translate3d(0px, ${beforeTy.toFixed(2)}px, 0px)`
                  : undefined,
              filter:
                beforeBlur > 0.1
                  ? `blur(${beforeBlur.toFixed(2)}px)`
                  : undefined,
              willChange: "transform, opacity",
            }}
          >
            <BeforeLayoutSpecimen />
          </div>
        )}

        {/* Layer B: AFTER (Dark Matte Editorial #141414 + clear hierarchy & whitespace) */}
        {afterOpacity > 0.002 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: afterOpacity,
              transform:
                afterTy !== 0
                  ? `translate3d(0px, ${afterTy.toFixed(2)}px, 0px)`
                  : undefined,
              filter:
                afterBlur > 0.1 ? `blur(${afterBlur.toFixed(2)}px)` : undefined,
              willChange: "transform, opacity",
            }}
          >
            <AfterLayoutSpecimen />
          </div>
        )}

        {/* Subtle 1px hairline sweep during morph (zero glow) */}
        {wipeOpacity > 0.005 && (
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: 1,
              backgroundColor: PALETTE.ink,
              opacity: wipeOpacity,
              transform: `translate3d(${wipeTx.toFixed(2)}px, 0px, 0px)`,
              willChange: "transform, opacity",
              pointerEvents: "none",
            }}
          />
        )}

        {/* Quiet architectural padding annotation (enters briefly after AFTER locks) */}
        {spaceGuideOpacity > 0.005 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: spaceGuideOpacity,
              pointerEvents: "none",
              willChange: "opacity",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 54,
                top: 0,
                bottom: 0,
                width: 1,
                backgroundColor: "rgba(244, 244, 242, 0.14)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 14,
                top: 24,
                fontFamily: FONTS.mono,
                fontSize: 12,
                letterSpacing: "0.12em",
                color: PALETTE.muted,
              }}
            >
              54PX
            </div>
          </div>
        )}
      </div>

      {/* 5. Quiet Audio Progress Hairline under Comparison Card */}
      <div
        style={{
          position: "absolute",
          left: SAFE_STAGE.left,
          top: SAFE_STAGE.top + 862,
          width: SAFE_STAGE.width,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          opacity: cardIn,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 1,
            backgroundColor: PALETTE.grid,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: PALETTE.ink,
              transformOrigin: "left center",
              transform: `scaleX(${audioProgress.toFixed(4)})`,
              willChange: "transform",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: PALETTE.dim,
          }}
        >
          <span>XID DESIGN — EDITORIAL SYSTEM</span>
          <span>{`${String(Math.round(audioProgress * 100)).padStart(3, "0")}%`}</span>
        </div>
      </div>

      {/* Ultra-light static matte texture (<= 0.04 opacity, H.264 friendly) */}
      <MicroGrainOverlay opacity={0.025} />
    </AbsoluteFill>
  );
};
