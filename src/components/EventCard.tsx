import React from "react";
import { COLORS } from "../theme";
import { FONTS } from "../fonts";

export type EventCardProps = {
  /** 0 -> 1: BEFORE (centered amateur) cross-morphs horizontally to GRID (flush-left) */
  readonly pGrid: number;
  /** 0 -> 1: GRID (flat generic type) cross-morphs vertically to HIERARCHY (Inter + JetBrains Mono) */
  readonly pType: number;
  /** 0 -> 1: HIERARCHY (dull light gray) cross-morphs cleanly to AFTER (Dark Matte #141416 + 48px padding) */
  readonly pSpace: number;
  /** Exact fixed outer width shared across all 4 states */
  readonly width?: number;
  /** Exact fixed outer height shared across all 4 states */
  readonly height?: number;
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const GENERIC_SANS = 'Arial, "Helvetica Neue", Helvetica, sans-serif';

/**
 * State 0 — Realistic amateur BEFORE card content (dull pale gray surface,
 * centered text, flat generic sizing where title/date/venue nearly match, cramped button).
 */
const BeforeContent: React.FC<{
  readonly width: number;
  readonly height: number;
}> = ({ width, height }) => (
  <div
    style={{
      width,
      height,
      boxSizing: "border-box",
      padding: "40px 36px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      textAlign: "center",
      fontFamily: GENERIC_SANS,
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        marginTop: 14,
      }}
    >
      <div
        style={{
          fontSize: 21,
          fontWeight: 400,
          color: COLORS.beforeMuted,
          letterSpacing: "0.02em",
        }}
      >
        Form BDG Presents
      </div>

      <div
        style={{
          fontSize: 34,
          fontWeight: 700,
          color: COLORS.beforeInk,
          lineHeight: 1.25,
        }}
      >
        DESIGN TALK 26
      </div>

      <div
        style={{
          fontSize: 22,
          fontWeight: 400,
          color: COLORS.beforeMuted,
          lineHeight: 1.4,
          maxWidth: 580,
        }}
      >
        Systems, Typography &amp; Quiet Interfaces
      </div>
    </div>

    <div
      style={{
        width: "100%",
        backgroundColor: COLORS.beforeSurfaceAlt,
        border: `1px solid ${COLORS.beforeBorder}`,
        borderRadius: 4,
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div style={{ fontSize: 21, fontWeight: 500, color: COLORS.beforeInk }}>
        Date: 14 Nov 2026 · 14:00 WIB
      </div>
      <div style={{ fontSize: 21, fontWeight: 400, color: COLORS.beforeMuted }}>
        Venue: Creative Hub Bandung, Hall B
      </div>
      <div style={{ fontSize: 19, fontWeight: 400, color: COLORS.beforeSubtle }}>
        Open Registration · Limited 120 Seats
      </div>
    </div>

    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          backgroundColor: COLORS.beforeButton,
          color: "#F2F2EE",
          fontSize: 19,
          fontWeight: 500,
          padding: "14px 34px",
          borderRadius: 4,
        }}
      >
        Register Now (120 Seats)
      </div>
    </div>
  </div>
);

/**
 * State 1 — GRID aligned (01 / GRID): flush-left on Swiss axis, same flat type & dull card.
 */
const GridAlignedContent: React.FC<{
  readonly width: number;
  readonly height: number;
}> = ({ width, height }) => (
  <div
    style={{
      width,
      height,
      boxSizing: "border-box",
      padding: "40px 40px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "space-between",
      textAlign: "left",
      fontFamily: GENERIC_SANS,
    }}
  >
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 14,
        marginTop: 14,
        width: "100%",
      }}
    >
      <div
        style={{
          fontSize: 21,
          fontWeight: 400,
          color: COLORS.beforeMuted,
          letterSpacing: "0.02em",
        }}
      >
        Form BDG Presents
      </div>

      <div
        style={{
          fontSize: 34,
          fontWeight: 700,
          color: COLORS.beforeInk,
          lineHeight: 1.25,
        }}
      >
        DESIGN TALK 26
      </div>

      <div
        style={{
          fontSize: 22,
          fontWeight: 400,
          color: COLORS.beforeMuted,
          lineHeight: 1.4,
          maxWidth: 620,
        }}
      >
        Systems, Typography &amp; Quiet Interfaces
      </div>
    </div>

    <div
      style={{
        width: "100%",
        backgroundColor: COLORS.beforeSurfaceAlt,
        border: `1px solid ${COLORS.beforeBorder}`,
        borderRadius: 4,
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <div style={{ fontSize: 21, fontWeight: 500, color: COLORS.beforeInk }}>
        Date: 14 Nov 2026 · 14:00 WIB
      </div>
      <div style={{ fontSize: 21, fontWeight: 400, color: COLORS.beforeMuted }}>
        Venue: Creative Hub Bandung, Hall B
      </div>
      <div style={{ fontSize: 19, fontWeight: 400, color: COLORS.beforeSubtle }}>
        Open Registration · Limited 120 Seats
      </div>
    </div>

    <div style={{ marginBottom: 14 }}>
      <div
        style={{
          backgroundColor: COLORS.beforeButton,
          color: "#F2F2EE",
          fontSize: 19,
          fontWeight: 500,
          padding: "14px 34px",
          borderRadius: 4,
        }}
      >
        Register Now (120 Seats)
      </div>
    </div>
  </div>
);

/**
 * State 2 — TYPE HIERARCHY (02 / HIERARCHY): Inter Display + JetBrains Mono on light surface.
 */
const HierarchyContent: React.FC<{
  readonly width: number;
  readonly height: number;
}> = ({ width, height }) => (
  <div
    style={{
      width,
      height,
      boxSizing: "border-box",
      padding: "40px 40px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }}
  >
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 18,
          borderBottom: `1px solid ${COLORS.beforeBorder}`,
          marginBottom: 28,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: "0.18em",
            color: COLORS.beforeMuted,
          }}
        >
          FORM BDG  /  SERIES 04
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            letterSpacing: "0.14em",
            color: COLORS.beforeSubtle,
          }}
        >
          ED. 2026
        </span>
      </div>

      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 84,
          fontWeight: 600,
          lineHeight: 0.96,
          letterSpacing: "-0.04em",
          color: COLORS.beforeInk,
          marginBottom: 20,
        }}
      >
        <div>DESIGN</div>
        <div>TALK 26</div>
      </div>

      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 24,
          fontWeight: 400,
          letterSpacing: "-0.01em",
          color: COLORS.beforeMuted,
        }}
      >
        Systems, Typography &amp; Quiet Interfaces
      </div>
    </div>

    <div
      style={{
        display: "flex",
        gap: 36,
        padding: "22px 0",
        borderTop: `1px solid ${COLORS.beforeBorder}`,
        borderBottom: `1px solid ${COLORS.beforeBorder}`,
      }}
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: COLORS.beforeSubtle,
          }}
        >
          DATE / TIME
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: COLORS.beforeInk,
          }}
        >
          14 NOV 2026 · 14:00 WIB
        </span>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: COLORS.beforeSubtle,
          }}
        >
          LOCATION
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: COLORS.beforeInk,
          }}
        >
          Creative Hub Bandung, Hall B
        </span>
      </div>
    </div>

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
          fontSize: 14,
          letterSpacing: "0.12em",
          color: COLORS.beforeMuted,
        }}
      >
        OPEN REGISTRATION · 120 SEATS
      </span>

      <div
        style={{
          border: `1px solid ${COLORS.beforeInk}`,
          padding: "11px 22px",
          fontFamily: FONTS.mono,
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: "0.14em",
          color: COLORS.beforeInk,
        }}
      >
        RESERVE SEAT  -&gt;
      </div>
    </div>
  </div>
);

/**
 * State 3 — AFTER / DARK MATTE EDITORIAL (#141416 / #F4F4F2, 48px breathing room).
 */
const AfterMatteLayer: React.FC<{
  readonly width: number;
  readonly height: number;
}> = ({ width, height }) => (
  <div
    style={{
      width,
      height,
      backgroundColor: COLORS.cardMatte,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 2,
      boxSizing: "border-box",
      padding: "48px 48px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
    }}
  >
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 22,
          borderBottom: `1px solid ${COLORS.border}`,
          marginBottom: 34,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 15,
            fontWeight: 500,
            letterSpacing: "0.18em",
            color: COLORS.muted,
          }}
        >
          FORM BDG  /  SERIES 04
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 14,
            letterSpacing: "0.14em",
            color: COLORS.dim,
          }}
        >
          ED. 2026
        </span>
      </div>

      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 84,
          fontWeight: 600,
          lineHeight: 0.96,
          letterSpacing: "-0.04em",
          color: COLORS.ink,
          marginBottom: 22,
        }}
      >
        <div>DESIGN</div>
        <div>TALK 26</div>
      </div>

      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 24,
          fontWeight: 400,
          letterSpacing: "-0.01em",
          color: COLORS.muted,
        }}
      >
        Systems, Typography &amp; Quiet Interfaces
      </div>
    </div>

    <div
      style={{
        display: "flex",
        gap: 40,
        padding: "28px 0",
        borderTop: `1px solid ${COLORS.border}`,
        borderBottom: `1px solid ${COLORS.border}`,
      }}
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: COLORS.dim,
          }}
        >
          DATE / TIME
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: COLORS.ink,
          }}
        >
          14 NOV 2026 · 14:00 WIB
        </span>
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            letterSpacing: "0.14em",
            color: COLORS.dim,
          }}
        >
          LOCATION
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: COLORS.ink,
          }}
        >
          Creative Hub Bandung, Hall B
        </span>
      </div>
    </div>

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
          fontSize: 14,
          letterSpacing: "0.12em",
          color: COLORS.muted,
        }}
      >
        OPEN REGISTRATION · 120 SEATS
      </span>

      <div
        style={{
          border: `1px solid ${COLORS.borderStrong}`,
          borderRadius: 2,
          padding: "12px 22px",
          fontFamily: FONTS.mono,
          fontSize: 14,
          fontWeight: 500,
          letterSpacing: "0.14em",
          color: COLORS.ink,
          whiteSpace: "nowrap",
        }}
      >
        RESERVE SEAT  -&gt;
      </div>
    </div>
  </div>
);

/**
 * 100% GPU-Composited 4-State Cross-Morph EventCard.
 * - Outer card frame stays pixel-locked (exact width x height across BEFORE & AFTER).
 * - ZERO animated CSS layout properties (no fontSize/padding/margin/flexGrow jitter).
 * - All transitions use translate3d + opacity + subtle 0..4px blur only.
 */
export const EventCard: React.FC<EventCardProps> = ({
  pGrid,
  pType,
  pSpace,
  width = 850,
  height = 760,
}) => {
  const g = clamp01(pGrid);
  const t = clamp01(pType);
  const s = clamp01(pSpace);

  const showLightBase = s < 0.998;
  const w0 = 1 - g;
  const w1 = g * (1 - t);
  const w2 = t;

  // Transition 0 -> 1: Horizontal cross-morph inside stationary light frame
  const s0Tx = -18 * g;
  const s0Blur = g > 0 && g < 1 ? g * 3.5 : 0;
  const s1Tx = (1 - g) * 20;

  // Transition 1 -> 2: Vertical 2-layer cross-morph for DESIGN TALK 26 (zero jump/jitter)
  const s1Ty = -10 * t;
  const s1Blur =
    g > 0 && g < 1
      ? (1 - g) * 3.5
      : t > 0 && t < 1
      ? t * 4
      : 0;

  const s2Ty = (1 - t) * 12;
  const s2Blur = t > 0 && t < 1 ? (1 - t) * 4 : 0;

  // Transition 2 -> 3: Smooth Dark Matte (#141416) overlay dissolve + gentle settle
  const s3Ty = (1 - s) * 8;
  const s3Blur = s > 0 && s < 1 ? (1 - s) * 2.5 : 0;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        borderRadius: 2,
      }}
    >
      {/* Stationary light card backing for States 0, 1, 2 (prevents any alpha dip during cross-morph) */}
      {showLightBase && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: COLORS.beforeSurface,
            border: `1px solid ${COLORS.beforeBorder}`,
            borderRadius: 2,
            boxSizing: "border-box",
          }}
        >
          {w0 > 0.002 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: w0,
                transform:
                  s0Tx !== 0
                    ? `translate3d(${s0Tx.toFixed(2)}px, 0px, 0px)`
                    : undefined,
                filter:
                  s0Blur > 0.12 ? `blur(${s0Blur.toFixed(2)}px)` : undefined,
                willChange: "transform, opacity",
              }}
            >
              <BeforeContent width={width} height={height} />
            </div>
          )}

          {w1 > 0.002 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: w1,
                transform:
                  s1Tx !== 0 || s1Ty !== 0
                    ? `translate3d(${s1Tx.toFixed(2)}px, ${s1Ty.toFixed(2)}px, 0px)`
                    : undefined,
                filter:
                  s1Blur > 0.12 ? `blur(${s1Blur.toFixed(2)}px)` : undefined,
                willChange: "transform, opacity",
              }}
            >
              <GridAlignedContent width={width} height={height} />
            </div>
          )}

          {w2 > 0.002 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: w2,
                transform:
                  s2Ty !== 0
                    ? `translate3d(0px, ${s2Ty.toFixed(2)}px, 0px)`
                    : undefined,
                filter:
                  s2Blur > 0.12 ? `blur(${s2Blur.toFixed(2)}px)` : undefined,
                willChange: "transform, opacity",
              }}
            >
              <HierarchyContent width={width} height={height} />
            </div>
          )}
        </div>
      )}

      {/* State 3: Dark Matte Editorial (#141416 / #F4F4F2, 48px padding) */}
      {s > 0.002 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: s,
            transform:
              s3Ty !== 0
                ? `translate3d(0px, ${s3Ty.toFixed(2)}px, 0px)`
                : undefined,
            filter: s3Blur > 0.12 ? `blur(${s3Blur.toFixed(2)}px)` : undefined,
            willChange: "transform, opacity",
          }}
        >
          <AfterMatteLayer width={width} height={height} />
        </div>
      )}
    </div>
  );
};
