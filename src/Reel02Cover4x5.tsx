import React from "react";
import { AbsoluteFill } from "remotion";
import { COVER_SAFE, WARM_PAPER } from "./theme";
import { FONTS } from "./fonts";
import {
  EyeFlowCoverArtwork,
  MonogramXD,
  WarmPaperBackground,
} from "./components";

type Props = {
  /** Optional unique SVG noise filter ID when embedded inside Reel02Cover9x16. */
  readonly noiseId?: string;
};

/**
 * 1080x1350 (4:5) Warm Paper Editorial static cover for IG Feed & 3:4 profile grid.
 * Margins left/right >= 90px (contentWidth = 900px).
 */
export const Reel02Cover4x5: React.FC<Props> = ({
  noiseId = "cover02-4x5-grain",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: WARM_PAPER.canvas,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Warm Paper #EFECE6 + 4-panel subtle folds + static fractalNoise */}
      <WarmPaperBackground noiseId={noiseId} grainOpacity={0.026} />

      {/* Main Editorial Column (left/right margin = 90px) */}
      <div
        style={{
          position: "absolute",
          left: COVER_SAFE.marginX,
          right: COVER_SAFE.marginX,
          top: COVER_SAFE.marginY,
          bottom: COVER_SAFE.marginY,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 5,
        }}
      >
        {/* Top Metadata + Editorial Title Row */}
        <div>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: WARM_PAPER.border,
              marginBottom: 20,
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 26,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: WARM_PAPER.ink,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: WARM_PAPER.muted,
                }}
              >
                REEL 002 / 2026
              </span>
            </div>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.16em",
                color: WARM_PAPER.dim,
              }}
            >
              VISUAL HIERARCHY
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: 24,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 56,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                color: WARM_PAPER.ink,
              }}
            >
              <div>Eye Flow</div>
              <div style={{ marginTop: 4 }}>
                <span
                  style={{
                    position: "relative",
                    display: "inline-block",
                    padding: "0 8px",
                    margin: "0 -4px",
                    fontFamily: FONTS.mono,
                    fontSize: 44,
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: WARM_PAPER.ink,
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: "12%",
                      bottom: "4%",
                      backgroundColor: WARM_PAPER.highlight,
                      opacity: 0.78,
                      borderRadius: 2,
                      zIndex: 0,
                    }}
                  />
                  <span style={{ position: "relative", zIndex: 1 }}>
                    01 → 02 → 03.
                  </span>
                </span>
              </div>
            </div>

            <MonogramXD size={60} variant="paper" />
          </div>
        </div>

        {/* Centerpiece: Warm Paper Guided Curve Diagram */}
        <EyeFlowCoverArtwork width={COVER_SAFE.contentWidth} height={690} />

        {/* Bottom Editorial Index Bar */}
        <div>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: WARM_PAPER.border,
              marginBottom: 16,
            }}
          />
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
                fontSize: 15,
                letterSpacing: "0.16em",
                color: WARM_PAPER.muted,
              }}
            >
              XID DESIGN
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.14em",
                color: WARM_PAPER.dim,
              }}
            >
              02 / GUIDED FLOW
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
