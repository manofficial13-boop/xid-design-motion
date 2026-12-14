import React from "react";
import { AbsoluteFill } from "remotion";
import { COVER_SAFE } from "./theme";
import { FONTS } from "./fonts";
import {
  FeedCoverArtwork,
  LIGHT_EDITORIAL,
  LightEditorialGrid,
  LightPaperGrainOverlay,
  MonogramXD,
} from "./components";

type Props = {
  /** Unique SVG filter ID when embedded inside Reel04Cover9x16. */
  readonly noiseId?: string;
};

/**
 * 1080x1350 (4:5) Light Editorial static cover for IG Feed & 3:4 profile grid.
 * Margins left/right = 90px (>= 90px) to stay 100% safe on 3:4 profile crops.
 */
export const Reel04Cover4x5: React.FC<Props> = ({
  noiseId = "cover04-4x5-grain",
}) => {
  const marginY = 80;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT_EDITORIAL.canvas,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ultra-subtle 1px Light Editorial architectural grid + '+' crosshairs */}
      <LightEditorialGrid
        opacity={0.72}
        columns={4}
        horizontalOffsets={[0, 250, 600, 960, 1190]}
        safeBox={{
          left: COVER_SAFE.marginX,
          top: marginY,
          contentWidth: COVER_SAFE.contentWidth,
          contentHeight: COVER_SAFE.height - marginY * 2,
        }}
      />

      {/* Main Editorial Column (left/right margin = 90px >= 90px) */}
      <div
        style={{
          position: "absolute",
          left: COVER_SAFE.marginX,
          right: COVER_SAFE.marginX,
          top: marginY,
          bottom: marginY,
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
              backgroundColor: LIGHT_EDITORIAL.border,
              marginBottom: 18,
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 22,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: LIGHT_EDITORIAL.ink,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  color: LIGHT_EDITORIAL.ink,
                }}
              >
                REEL 004 / 2026
              </span>
            </div>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.16em",
                color: LIGHT_EDITORIAL.muted,
              }}
            >
              BRAND FEED SYSTEM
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
                color: LIGHT_EDITORIAL.ink,
              }}
            >
              <div>Feed System</div>
              <div
                style={{
                  marginTop: 4,
                  color: LIGHT_EDITORIAL.muted,
                  fontWeight: 500,
                }}
              >
                Not Random Posts.
              </div>
            </div>

            <MonogramXD size={60} variant="light" />
          </div>
        </div>

        {/* Centerpiece: Clean 3x3 @ruangseduh.bdg RAPI Preview + ✓ COHESIVE + 3 Swatch Pills */}
        <FeedCoverArtwork width={COVER_SAFE.contentWidth} />

        {/* Bottom Editorial Index Bar */}
        <div>
          <div
            style={{
              width: "100%",
              height: 1,
              backgroundColor: LIGHT_EDITORIAL.border,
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
                fontWeight: 500,
                letterSpacing: "0.16em",
                color: LIGHT_EDITORIAL.ink,
              }}
            >
              XID DESIGN
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: "0.14em",
                color: LIGHT_EDITORIAL.muted,
              }}
            >
              04 / FEED SYSTEM
            </span>
          </div>
        </div>
      </div>

      {/* Ultra-fine static paper grain (opacity 0.020 <= 0.022) */}
      <LightPaperGrainOverlay noiseId={noiseId} opacity={0.02} />
    </AbsoluteFill>
  );
};
