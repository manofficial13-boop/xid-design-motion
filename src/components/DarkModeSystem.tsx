import React from "react";
import { interpolate } from "remotion";
import { COLORS, smoothOut } from "../theme";
import { FONTS } from "../fonts";

/**
 * Reel 03 — Dark Matte Editorial palette & specimen tokens.
 * Strictly separates matte editorial surfaces from the intentional BAD (#000000) specimen.
 */
export const DARK_MODE_TOKENS = {
  canvas: "#0E0E10",
  cardMatte: "#16161A",
  panelMatte: "#1E1E22",
  hairline: "rgba(244, 244, 242, 0.10)",
  hairlineStrong: "rgba(244, 244, 242, 0.22)",
  ink: "#F4F4F2",
  muted: "#8A8A8E",
  dim: "#5C5C62",
  // Diagnostic restrained accents
  red: "#D9534F",
  redTint: "rgba(217, 83, 79, 0.14)",
  redBorder: "rgba(217, 83, 79, 0.42)",
  green: "#4E9F76",
  greenTint: "rgba(78, 159, 118, 0.13)",
  greenBorder: "rgba(78, 159, 118, 0.48)",
  // Intentional BAD specimen colors (ONLY inside the bad UI card example)
  badBg: "#000000",
  badInk: "#FFFFFF",
  badBorder: "#FFFFFF",
  badNeonBtn: "#0066FF",
  badNeonEdge: "#00E5FF",
} as const;

/**
 * Ultra-subtle static SVG fractalNoise matte grain (opacity strictly capped <= 0.025).
 * Deterministic across frames — zero per-frame noise shimmer.
 */
export const DarkMatteGrainOverlay: React.FC<{
  readonly noiseId?: string;
  readonly opacity?: number;
}> = ({ noiseId = "reel03-dark-grain", opacity = 0.022 }) => {
  const safeOpacity = Math.max(0, Math.min(0.025, opacity));
  if (safeOpacity <= 0.001) return null;

  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: safeOpacity,
        zIndex: 40,
      }}
    >
      <defs>
        <filter id={noiseId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={3}
            seed={11}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
    </svg>
  );
};

export type CardStage = 0 | 1 | 2 | 3;

type DarkModeCardLayerProps = {
  /**
   * 0 = BAD (#000000 bg, 2px #FFFFFF border, #FFFFFF text, neon blue CTA)
   * 1 = BASE CANVAS FIXED (#16161A bg, still harsh border/text/CTA)
   * 2 = TEXT CONTRAST FIXED (#16161A bg, #F4F4F2/#8A8A8E text, still harsh border/CTA)
   * 3 = MATTE FINAL (#16161A bg, #1E1E22 panel, 10% hairline, #F4F4F2 pill CTA)
   */
  readonly stage: CardStage;
  readonly width?: number;
  readonly height?: number;
  readonly compact?: boolean;
};

/**
 * Stateless, pixel-locked UI Studio Membership / Access Card.
 * Every stage shares identical bounding coordinates so 2-layer GPU Cross-Morph
 * produces ZERO layout shift, ZERO font-size jitter, and ZERO subpixel jump.
 */
export const DarkModeCardLayer: React.FC<DarkModeCardLayerProps> = ({
  stage,
  width = 850,
  height = 610,
  compact = false,
}) => {
  const hasMatteBase = stage >= 1;
  const hasMatteText = stage >= 2;
  const hasMatteSurface = stage >= 3;

  const cardBg = hasMatteBase
    ? DARK_MODE_TOKENS.cardMatte
    : DARK_MODE_TOKENS.badBg;
  const primaryInk = hasMatteText
    ? DARK_MODE_TOKENS.ink
    : DARK_MODE_TOKENS.badInk;
  const secondaryInk = hasMatteText
    ? DARK_MODE_TOKENS.muted
    : DARK_MODE_TOKENS.badInk;
  const panelBg = hasMatteSurface
    ? DARK_MODE_TOKENS.panelMatte
    : hasMatteBase
    ? DARK_MODE_TOKENS.cardMatte
    : DARK_MODE_TOKENS.badBg;

  const padX = compact ? 26 : 52;
  const padY = compact ? 26 : 46;
  const radius = compact ? 12 : 16;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        backgroundColor: cardBg,
        borderRadius: radius,
        boxSizing: "border-box",
        padding: `${padY}px ${padX}px`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        boxShadow: hasMatteSurface
          ? "0 20px 54px rgba(0, 0, 0, 0.44)"
          : "none",
      }}
    >
      {/* Absolute border overlay keeps inner layout 100% pixel-identical between 2px and 1px states */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          border: hasMatteSurface
            ? `1px solid ${DARK_MODE_TOKENS.hairline}`
            : `2px solid ${DARK_MODE_TOKENS.badBorder}`,
          pointerEvents: "none",
          boxSizing: "border-box",
        }}
      />

      {/* TOP ROW: Studio Access Header + Active Status Pill */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: compact ? 8 : 12 }}>
          <div
            style={{
              width: compact ? 8 : 10,
              height: compact ? 8 : 10,
              borderRadius: 999,
              backgroundColor: hasMatteSurface
                ? DARK_MODE_TOKENS.green
                : DARK_MODE_TOKENS.badNeonEdge,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: compact ? 12 : 15,
              fontWeight: 600,
              letterSpacing: "0.16em",
              color: secondaryInk,
              whiteSpace: "nowrap",
            }}
          >
            STUDIO ACCESS
          </span>
        </div>

        <div
          style={{
            position: "relative",
            padding: compact ? "4px 10px" : "6px 14px",
            borderRadius: hasMatteSurface ? 999 : 4,
            backgroundColor: hasMatteSurface
              ? DARK_MODE_TOKENS.panelMatte
              : "transparent",
            border: hasMatteSurface
              ? `1px solid ${DARK_MODE_TOKENS.hairline}`
              : `2px solid ${DARK_MODE_TOKENS.badBorder}`,
            fontFamily: FONTS.mono,
            fontSize: compact ? 11 : 13,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: primaryInk,
            lineHeight: 1.1,
            boxSizing: "border-box",
          }}
        >
          PRO PASS
        </div>
      </div>

      {/* MIDDLE BLOCK: Card Title + Single-Line Editorial Description */}
      <div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: compact ? 30 : 48,
            fontWeight: 600,
            letterSpacing: "-0.035em",
            lineHeight: 1.08,
            color: primaryInk,
            marginBottom: compact ? 10 : 14,
          }}
        >
          Xid Studio Pass
        </div>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: compact ? 15 : 22,
            fontWeight: 400,
            letterSpacing: "-0.01em",
            lineHeight: 1.4,
            color: secondaryInk,
          }}
        >
          {compact
            ? "Library sistem desain & file produksi."
            : "Akses penuh ke library sistem desain & file produksi."}
        </div>
      </div>

      {/* ELEVATED SUB-PANEL: Tonal Surface (#1E1E22) vs Harsh 2px Box */}
      <div
        style={{
          position: "relative",
          backgroundColor: panelBg,
          borderRadius: compact ? 8 : 12,
          padding: compact ? "16px 18px" : "24px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: compact ? 14 : 24,
          boxSizing: "border-box",
        }}
      >
        {/* Pixel-locked border overlay on sub-panel */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: compact ? 8 : 12,
            border: hasMatteSurface
              ? `1px solid ${DARK_MODE_TOKENS.hairline}`
              : `2px solid ${DARK_MODE_TOKENS.badBorder}`,
            pointerEvents: "none",
            boxSizing: "border-box",
          }}
        />

        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: compact ? 10 : 13,
              fontWeight: 500,
              letterSpacing: "0.14em",
              color: secondaryInk,
              marginBottom: compact ? 6 : 8,
            }}
          >
            MEMBERSHIP
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: compact ? 17 : 26,
              fontWeight: 600,
              letterSpacing: "-0.025em",
              color: primaryInk,
              whiteSpace: "nowrap",
            }}
          >
            Rp 249k / bln
          </div>
        </div>

        <div
          style={{
            width: hasMatteSurface ? 1 : 2,
            height: compact ? 36 : 48,
            backgroundColor: hasMatteSurface
              ? DARK_MODE_TOKENS.hairline
              : DARK_MODE_TOKENS.badBorder,
          }}
        />

        <div style={{ flex: 1 }}>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: compact ? 10 : 13,
              fontWeight: 500,
              letterSpacing: "0.14em",
              color: secondaryInk,
              marginBottom: compact ? 6 : 8,
            }}
          >
            NEXT RENEWAL
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: compact ? 15 : 22,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              color: primaryInk,
              whiteSpace: "nowrap",
            }}
          >
            01 JAN 2027
          </div>
        </div>
      </div>

      {/* FOOTER ROW: Archive Member ID + CTA Button */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: compact ? 11 : 15,
            fontWeight: 500,
            letterSpacing: "0.12em",
            color: secondaryInk,
            whiteSpace: "nowrap",
          }}
        >
          ID · XD-003
        </span>

        {/* Pixel-identical CTA button box across BAD (neon blue) and MATTE (#F4F4F2 pill) */}
        <div
          style={{
            position: "relative",
            width: compact ? 158 : 254,
            height: compact ? 44 : 62,
            borderRadius: hasMatteSurface ? 999 : 6,
            backgroundColor: hasMatteSurface
              ? DARK_MODE_TOKENS.ink
              : DARK_MODE_TOKENS.badNeonBtn,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "border-box",
          }}
        >
          {!hasMatteSurface && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 6,
                border: `2px solid ${DARK_MODE_TOKENS.badNeonEdge}`,
                pointerEvents: "none",
                boxSizing: "border-box",
              }}
            />
          )}
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: compact ? 14 : 20,
              fontWeight: 600,
              letterSpacing: "-0.015em",
              color: hasMatteSurface
                ? DARK_MODE_TOKENS.canvas
                : DARK_MODE_TOKENS.badInk,
              whiteSpace: "nowrap",
            }}
          >
            Kelola Akses →
          </span>
        </div>
      </div>
    </div>
  );
};

type DarkModePersistentCardProps = {
  readonly frame: number;
  readonly width?: number;
  readonly height?: number;
};

/**
 * Persistent Hero Card for Reel03DarkMode (f0–540):
 * - f0–95: BAD (#000000) base with f20–75 GPU clipPath wiper peeking 70% MATTE then retreating.
 * - f95–240: 2-layer GPU Cross-Morph stage 0 -> stage 1 (Base Canvas #000000 -> #16161A).
 * - f240–390: 2-layer GPU Cross-Morph stage 1 -> stage 2 (Text Contrast #FFFFFF -> #F4F4F2/#8A8A8E).
 * - f390–540: 2-layer GPU Cross-Morph stage 2 -> stage 3 (Surface #1E1E22 + Hairline + Pill CTA)
 *             + tilted ✓ BALANCED stamp lock at f475.
 */
export const DarkModePersistentCard: React.FC<DarkModePersistentCardProps> = ({
  frame,
  width = 850,
  height = 610,
}) => {
  // --- Hook Wiper Peek (f20–75): sweeps left -> 70% at f45 (click sync), holds f45..f50, sweeps back to 0% at f75 ---
  const isWiperActive = frame >= 18 && frame <= 78;
  const peekPct = !isWiperActive
    ? 0
    : frame <= 45
    ? smoothOut(frame, 20, 45) * 70
    : frame <= 50
    ? 70
    : (1 - smoothOut(frame, 50, 75)) * 70;

  const wiperLineOpacity = isWiperActive
    ? interpolate(frame, [19, 23, 71, 76], [0, 1, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // --- Progressive 2-Layer GPU Cross-Morph weights ---
  const pBase = smoothOut(frame, 132, 178); // Phase 01: stage 0 -> 1
  const pText = smoothOut(frame, 286, 332); // Phase 02: stage 1 -> 2
  const pSurface = smoothOut(frame, 412, 466); // Phase 03: stage 2 -> 3

  let lowerStage: CardStage = 0;
  let upperStage: CardStage | null = null;
  let upperOpacity = 0;

  if (frame < 130) {
    lowerStage = 0;
  } else if (frame < 284) {
    lowerStage = 0;
    upperStage = 1;
    upperOpacity = pBase;
  } else if (frame < 410) {
    lowerStage = 1;
    upperStage = 2;
    upperOpacity = pText;
  } else {
    lowerStage = 2;
    upperStage = 3;
    upperOpacity = pSurface;
  }

  // --- Phase 03 Stamp: ✓ BALANCED tilted -4deg at f475 (exact shutter SFX sync) ---
  const stampP = smoothOut(frame, 475, 491);
  const stampExit = smoothOut(frame, 534, 550);
  const stampOpacity = stampP * (1 - stampExit);
  const stampScale = interpolate(stampP, [0, 1], [1.08, 1]);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
      }}
    >
      {/* Lower static layout layer */}
      {upperOpacity < 0.999 && (
        <div style={{ position: "absolute", inset: 0 }}>
          <DarkModeCardLayer stage={lowerStage} width={width} height={height} />
        </div>
      )}

      {/* Upper GPU cross-morph layer */}
      {upperStage !== null && upperOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: upperOpacity,
            willChange: "opacity",
          }}
        >
          <DarkModeCardLayer stage={upperStage} width={width} height={height} />
        </div>
      )}

      {/* HOOK ONLY (f20–75): GPU clipPath peek of finished MATTE card */}
      {peekPct > 0.05 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${(100 - peekPct).toFixed(3)}% 0 0)`,
            willChange: "clip-path",
            zIndex: 12,
          }}
        >
          <DarkModeCardLayer stage={3} width={width} height={height} />
        </div>
      )}

      {/* HOOK ONLY (f20–75): Thin 1px vertical #F4F4F2 wiper line + micro tags */}
      {wiperLineOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            top: -22,
            bottom: -22,
            left: 0,
            width: 1.5,
            backgroundColor: DARK_MODE_TOKENS.ink,
            opacity: wiperLineOpacity,
            transform: `translate3d(${((peekPct / 100) * width).toFixed(2)}px, 0px, 0px)`,
            willChange: "transform, opacity",
            zIndex: 20,
            pointerEvents: "none",
          }}
        >
          {peekPct > 14 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 10,
                fontFamily: FONTS.mono,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.15em",
                color: DARK_MODE_TOKENS.green,
                backgroundColor: DARK_MODE_TOKENS.canvas,
                border: `1px solid ${DARK_MODE_TOKENS.greenBorder}`,
                padding: "3px 8px",
                borderRadius: 3,
                whiteSpace: "nowrap",
              }}
            >
              MATTE
            </div>
          )}
          {peekPct < 84 && (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 10,
                fontFamily: FONTS.mono,
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.15em",
                color: DARK_MODE_TOKENS.red,
                backgroundColor: DARK_MODE_TOKENS.canvas,
                border: `1px solid ${DARK_MODE_TOKENS.redBorder}`,
                padding: "3px 8px",
                borderRadius: 3,
                whiteSpace: "nowrap",
              }}
            >
              #000000
            </div>
          )}
        </div>
      )}

      {/* STEP 03 ONLY (f475): Tilted Matte Green Stamp ✓ BALANCED at top-right corner */}
      {stampOpacity > 0.002 && (
        <div
          style={{
            position: "absolute",
            top: -22,
            right: -10,
            opacity: stampOpacity,
            transform: `rotate(-4deg) scale(${stampScale.toFixed(4)})`,
            willChange: "transform, opacity",
            backgroundColor: "rgba(14, 14, 16, 0.96)",
            border: `1.5px solid ${DARK_MODE_TOKENS.green}`,
            borderRadius: 4,
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            boxShadow: "0 12px 28px rgba(0, 0, 0, 0.55)",
            zIndex: 25,
            pointerEvents: "none",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 20,
              fontWeight: 700,
              lineHeight: 1,
              color: DARK_MODE_TOKENS.green,
            }}
          >
            ✓
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: DARK_MODE_TOKENS.green,
              whiteSpace: "nowrap",
            }}
          >
            BALANCED
          </span>
        </div>
      )}
    </div>
  );
};

type SwatchRowItemProps = {
  readonly morphProgress: number;
  readonly badLabel: string;
  readonly badSwatches: readonly string[];
  readonly goodLabel: string;
  readonly goodSwatches: readonly string[];
  readonly opacity: number;
  readonly ty: number;
};

const SwatchRowItem: React.FC<SwatchRowItemProps> = ({
  morphProgress,
  badLabel,
  badSwatches,
  goodLabel,
  goodSwatches,
  opacity,
  ty,
}) => {
  if (opacity <= 0.002) return null;

  const badPillOpacity = interpolate(morphProgress, [0, 1], [1, 0.42]);
  const strikeScale = interpolate(morphProgress, [0.15, 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const goodPillOpacity = interpolate(morphProgress, [0, 1], [0.35, 1]);
  const goodBorderActive = morphProgress > 0.5;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        gap: 16,
        opacity,
        transform:
          ty !== 0 ? `translate3d(0px, ${ty.toFixed(2)}px, 0px)` : undefined,
        willChange: "transform, opacity",
      }}
    >
      {/* Pill 1: BAD swatch (dims + red strike as morph completes) */}
      <div
        style={{
          position: "relative",
          height: 58,
          padding: "0 20px",
          borderRadius: 10,
          backgroundColor: DARK_MODE_TOKENS.cardMatte,
          border: `1px solid ${DARK_MODE_TOKENS.redBorder}`,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: badPillOpacity,
          willChange: "opacity",
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 16,
            fontWeight: 700,
            color: DARK_MODE_TOKENS.red,
            lineHeight: 1,
          }}
        >
          ✕
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {badSwatches.map((hex) => (
            <div
              key={hex}
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                backgroundColor: hex,
                border: "1px solid rgba(244, 244, 242, 0.28)",
                boxSizing: "border-box",
              }}
            />
          ))}
        </div>
        <span
          style={{
            position: "relative",
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: DARK_MODE_TOKENS.ink,
            whiteSpace: "nowrap",
          }}
        >
          {badLabel}
          {/* Thin red strikethrough sweeping via GPU scaleX */}
          <span
            style={{
              position: "absolute",
              left: -2,
              right: -2,
              top: "52%",
              height: 2,
              backgroundColor: DARK_MODE_TOKENS.red,
              transformOrigin: "left center",
              transform: `scaleX(${strikeScale.toFixed(4)})`,
              willChange: "transform",
            }}
          />
        </span>
      </div>

      {/* Minimal Arrow */}
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 18,
          color: goodBorderActive ? DARK_MODE_TOKENS.ink : DARK_MODE_TOKENS.dim,
        }}
      >
        →
      </span>

      {/* Pill 2: GOOD Matte swatch (lights up precisely) */}
      <div
        style={{
          height: 58,
          padding: "0 20px",
          borderRadius: 10,
          backgroundColor: goodBorderActive
            ? DARK_MODE_TOKENS.panelMatte
            : DARK_MODE_TOKENS.cardMatte,
          border: `1px solid ${
            goodBorderActive
              ? DARK_MODE_TOKENS.greenBorder
              : DARK_MODE_TOKENS.hairline
          }`,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: goodPillOpacity,
          willChange: "opacity",
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 17,
            fontWeight: 700,
            color: DARK_MODE_TOKENS.green,
            lineHeight: 1,
          }}
        >
          ✓
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {goodSwatches.map((hex) => (
            <div
              key={hex}
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                backgroundColor: hex,
                border: "1px solid rgba(244, 244, 242, 0.28)",
                boxSizing: "border-box",
              }}
            />
          ))}
        </div>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.05em",
            color: DARK_MODE_TOKENS.ink,
            whiteSpace: "nowrap",
          }}
        >
          {goodLabel}
        </span>
      </div>
    </div>
  );
};

/**
 * Compact 1-row Diagnostic Swatch Helper below card (max 2 pills per beat).
 * Phase 01 (f95–240): [✕ #000000] -> [✓ #0E0E10 · #16161A]
 * Phase 02 (f240–390): [✕ 100% #FFFFFF] -> [✓ #F4F4F2 / #8A8A8E]
 * Fades out cleanly before Phase 03 so ✓ BALANCED owns the spotlight.
 */
export const DarkModeSwatchBar: React.FC<{
  readonly frame: number;
  readonly width?: number;
}> = ({ frame, width = 850 }) => {
  // Phase 01 swatch timing
  const s1Enter = smoothOut(frame, 100, 120);
  const s1Exit = smoothOut(frame, 230, 248);
  const s1Opacity = s1Enter * (1 - s1Exit);
  const s1Ty = (1 - s1Enter) * 10 - s1Exit * 8;
  const pBase = smoothOut(frame, 138, 178);

  // Phase 02 swatch timing
  const s2Enter = smoothOut(frame, 244, 264);
  const s2Exit = smoothOut(frame, 380, 398);
  const s2Opacity = s2Enter * (1 - s2Exit);
  const s2Ty = (1 - s2Enter) * 10 - s2Exit * 8;
  const pText = smoothOut(frame, 290, 330);

  if (s1Opacity <= 0.002 && s2Opacity <= 0.002) return null;

  return (
    <div style={{ position: "relative", width, height: 64 }}>
      <SwatchRowItem
        morphProgress={pBase}
        badLabel="#000000"
        badSwatches={["#000000"]}
        goodLabel="#0E0E10 · #16161A"
        goodSwatches={["#0E0E10", "#16161A"]}
        opacity={s1Opacity}
        ty={s1Ty}
      />
      <SwatchRowItem
        morphProgress={pText}
        badLabel="100% #FFFFFF"
        badSwatches={["#FFFFFF"]}
        goodLabel="#F4F4F2 / #8A8A8E"
        goodSwatches={["#F4F4F2", "#8A8A8E"]}
        opacity={s2Opacity}
        ty={s2Ty}
      />
    </div>
  );
};

const CHEAT_SHEET_SWATCHES = [
  { hex: "#0E0E10", role: "CANVAS", border: "rgba(244,244,242,0.18)" },
  { hex: "#1E1E22", role: "PANEL", border: "rgba(244,244,242,0.18)" },
  { hex: "#F4F4F2", role: "INK", border: "rgba(244,244,242,0.24)" },
] as const;

/**
 * Phase 4 (f540–690): Side-by-Side Compare + Save-Worthy Hex Code Cheat Sheet.
 * Exact pixel-locked height on both left (✕ #000000) and right (✓ MATTE) columns.
 */
export const DarkModeCompare: React.FC<{
  readonly frame: number;
  readonly width?: number;
}> = ({ frame, width = 850 }) => {
  const gap = 24;
  const colW = (width - gap) / 2; // 413px exact
  const cardH = 420; // EXACT FIXED HEIGHT for both mini-cards
  const footerH = 122; // EXACT FIXED HEIGHT for both bottom strips

  const leftEnter = smoothOut(frame, 545, 571);
  const rightEnter = smoothOut(frame, 555, 581);
  const cheatSheetP = smoothOut(frame, 586, 608); // synced with ui-click-digital-04 at f590

  return (
    <div
      style={{
        width,
        display: "flex",
        gap,
        alignItems: "flex-start",
      }}
    >
      {/* LEFT COLUMN: ✕ #000000 */}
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
        {/* Top Column Badge */}
        <div
          style={{
            height: 38,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 14px",
            borderRadius: 6,
            backgroundColor: DARK_MODE_TOKENS.redTint,
            border: `1px solid ${DARK_MODE_TOKENS.redBorder}`,
            alignSelf: "flex-start",
            boxSizing: "border-box",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 15,
              fontWeight: 700,
              color: DARK_MODE_TOKENS.red,
              lineHeight: 1,
            }}
          >
            ✕
          </span>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: DARK_MODE_TOKENS.red,
            }}
          >
            #000000
          </span>
        </div>

        {/* Mini-Card BAD (Exact 413x420) */}
        <DarkModeCardLayer stage={0} width={colW} height={cardH} compact />

        {/* Bottom Struck-Through Mono Strip (Exact 122px height) */}
        <div
          style={{
            height: footerH,
            borderRadius: 10,
            backgroundColor: DARK_MODE_TOKENS.cardMatte,
            border: `1px solid ${DARK_MODE_TOKENS.hairline}`,
            padding: "16px 18px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.16em",
              color: DARK_MODE_TOKENS.dim,
            }}
          >
            AVOID PURE CONTRAST
          </span>
          <div
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "4px 8px",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 19,
                fontWeight: 600,
                letterSpacing: "0.06em",
                color: DARK_MODE_TOKENS.muted,
                whiteSpace: "nowrap",
              }}
            >
              #000000 · #FFFFFF
            </span>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: "52%",
                height: 2,
                backgroundColor: DARK_MODE_TOKENS.red,
              }}
            />
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: ✓ MATTE + 3 SAVE-READY SWATCH BOXES */}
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
        {/* Top Column Badge */}
        <div
          style={{
            height: 38,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 14px",
            borderRadius: 6,
            backgroundColor: DARK_MODE_TOKENS.greenTint,
            border: `1px solid ${DARK_MODE_TOKENS.greenBorder}`,
            alignSelf: "flex-start",
            boxSizing: "border-box",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 16,
              fontWeight: 700,
              color: DARK_MODE_TOKENS.green,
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
              letterSpacing: "0.14em",
              color: DARK_MODE_TOKENS.green,
            }}
          >
            MATTE
          </span>
        </div>

        {/* Mini-Card MATTE (Exact 413x420) */}
        <DarkModeCardLayer stage={3} width={colW} height={cardH} compact />

        {/* 3 Save-Ready Mini Swatch Boxes (Exact 122px height, synced to f590 click) */}
        <div
          style={{
            height: footerH,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 10,
            opacity: cheatSheetP,
            transform: `translate3d(0px, ${((1 - cheatSheetP) * 10).toFixed(2)}px, 0px)`,
            willChange: "transform, opacity",
          }}
        >
          {CHEAT_SHEET_SWATCHES.map((item) => (
            <div
              key={item.hex}
              style={{
                borderRadius: 10,
                backgroundColor: DARK_MODE_TOKENS.cardMatte,
                border: `1px solid ${DARK_MODE_TOKENS.hairlineStrong}`,
                padding: 10,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 46,
                  borderRadius: 6,
                  backgroundColor: item.hex,
                  border: `1px solid ${item.border}`,
                  boxSizing: "border-box",
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    color: DARK_MODE_TOKENS.ink,
                    lineHeight: 1.2,
                  }}
                >
                  {item.hex}
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 10,
                    fontWeight: 500,
                    letterSpacing: "0.14em",
                    color: DARK_MODE_TOKENS.muted,
                    marginTop: 2,
                  }}
                >
                  {item.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Centerpiece Artwork for Reel03Cover4x5 (width = 900px):
 * Clean Matte UI Card + 3 crisp save-ready Hex Code Swatch cards underneath.
 */
export const DarkModeCoverArtwork: React.FC<{
  readonly width?: number;
}> = ({ width = 900 }) => {
  return (
    <div
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        gap: 20,
      }}
    >
      {/* Framed Clean Matte UI Card */}
      <div
        style={{
          position: "relative",
          border: `1px solid ${COLORS.border}`,
          backgroundColor: COLORS.surfaceSubtle,
          borderRadius: 20,
          padding: 18,
          boxSizing: "border-box",
        }}
      >
        <DarkModeCardLayer stage={3} width={width - 38} height={516} />

        {/* Subtle Tilted ✓ BALANCED Stamp */}
        <div
          style={{
            position: "absolute",
            top: 4,
            right: 26,
            transform: "rotate(-4deg)",
            backgroundColor: "rgba(14, 14, 16, 0.96)",
            border: `1.5px solid ${DARK_MODE_TOKENS.green}`,
            borderRadius: 4,
            padding: "8px 16px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            boxShadow: "0 10px 24px rgba(0, 0, 0, 0.5)",
          }}
        >
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 17,
              fontWeight: 700,
              color: DARK_MODE_TOKENS.green,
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
              letterSpacing: "0.16em",
              color: DARK_MODE_TOKENS.green,
            }}
          >
            BALANCED
          </span>
        </div>
      </div>

      {/* 3 Save-Ready Hex Code Swatches */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
        }}
      >
        {CHEAT_SHEET_SWATCHES.map((item) => (
          <div
            key={`cover-sw-${item.hex}`}
            style={{
              borderRadius: 12,
              backgroundColor: DARK_MODE_TOKENS.cardMatte,
              border: `1px solid ${DARK_MODE_TOKENS.hairlineStrong}`,
              padding: "16px 18px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 8,
                backgroundColor: item.hex,
                border: `1px solid ${item.border}`,
                flexShrink: 0,
                boxSizing: "border-box",
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: DARK_MODE_TOKENS.ink,
                  lineHeight: 1.15,
                }}
              >
                {item.hex}
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 500,
                  letterSpacing: "0.16em",
                  color: DARK_MODE_TOKENS.muted,
                  marginTop: 4,
                }}
              >
                {item.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
