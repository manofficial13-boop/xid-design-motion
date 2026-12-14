import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, COVER_SAFE } from "./theme";
import { FONTS } from "./fonts";
import {
  DARK_MODE_TOKENS,
  DarkMatteGrainOverlay,
  DarkModeCoverArtwork,
  GeistEditorialGrid,
  MonogramXD,
} from "./components";

type Props = {
  /** Unique SVG filter ID when embedded inside Reel03Cover9x16. */
  readonly noiseId?: string;
};

/**
 * 1080x1350 (4:5) Dark Matte Editorial static cover for IG Feed & 3:4 profile grid.
 * Margins left/right >= 90px (contentWidth = 900px) to stay safe on 3:4 grid crops.
 */
export const Reel03Cover4x5: React.FC<Props> = ({
  noiseId = "cover03-4x5-grain",
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ultra-subtle 1px Geist architectural grid + '+' crosshairs */}
      <GeistEditorialGrid
        opacity={0.75}
        columns={4}
        horizontalOffsets={[0, 290, 620, 960, 1158]}
        safeBox={{
          left: COVER_SAFE.marginX,
          top: COVER_SAFE.marginY,
          contentWidth: COVER_SAFE.contentWidth,
          contentHeight: COVER_SAFE.height - COVER_SAFE.marginY * 2,
        }}
      />

      {/* Main Editorial Column (left/right margin = 90px >= 90px) */}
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
        {/* Top Metadata + Big Editorial Title */}
        <div>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: COLORS.border,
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
                  backgroundColor: DARK_MODE_TOKENS.ink,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: "#B4B4B8",
                }}
              >
                REEL 003 / 2026
              </span>
            </div>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.16em",
                color: COLORS.dim,
              }}
            >
              DARK MATTE SYSTEM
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
                color: DARK_MODE_TOKENS.ink,
              }}
            >
              <div>Dark Mode</div>
              <div
                style={{
                  marginTop: 6,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  color: DARK_MODE_TOKENS.muted,
                  fontWeight: 500,
                }}
              >
                <span>Not</span>
                <span
                  style={{
                    position: "relative",
                    display: "inline-flex",
                    alignItems: "center",
                    fontFamily: FONTS.mono,
                    fontSize: 46,
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    color: DARK_MODE_TOKENS.ink,
                    backgroundColor: DARK_MODE_TOKENS.badBg,
                    border: `1px solid ${DARK_MODE_TOKENS.hairlineStrong}`,
                    borderRadius: 8,
                    padding: "2px 14px",
                    lineHeight: 1.12,
                  }}
                >
                  #000000
                  {/* Subtle matte red strikethrough */}
                  <span
                    style={{
                      position: "absolute",
                      left: 6,
                      right: 6,
                      top: "52%",
                      height: 3.5,
                      borderRadius: 2,
                      backgroundColor: DARK_MODE_TOKENS.red,
                    }}
                  />
                </span>
                <span style={{ color: DARK_MODE_TOKENS.ink, marginLeft: -8 }}>.</span>
              </div>
            </div>

            <MonogramXD size={60} variant="dark" />
          </div>
        </div>

        {/* Centerpiece: Clean Matte UI Card + 3 Hex Code Swatches */}
        <DarkModeCoverArtwork width={COVER_SAFE.contentWidth} />

        {/* Bottom Editorial Index Bar */}
        <div>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: COLORS.border,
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
                color: COLORS.muted,
              }}
            >
              XID DESIGN
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.14em",
                color: COLORS.dim,
              }}
            >
              03 / DARK MATTE
            </span>
          </div>
        </div>
      </div>

      {/* Subtle static SVG fractalNoise matte grain (opacity <= 0.025) */}
      <DarkMatteGrainOverlay noiseId={noiseId} opacity={0.022} />
    </AbsoluteFill>
  );
};
