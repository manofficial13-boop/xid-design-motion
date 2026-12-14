import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, COVER_SAFE } from "./theme";
import { FONTS } from "./fonts";
import {
  EventCard,
  GeistEditorialGrid,
  MicroGrainOverlay,
  MonogramXD,
} from "./components";

/**
 * 1080x1350 (4:5) static custom cover for IG Feed & 3:4 profile grid.
 * Core elements are strictly kept inside horizontal margins >= 90px
 * and aligned to the Ultra-Clean xid-editorial-motion system.
 */
export const Reel01Cover: React.FC = () => {
  const cardWidth = COVER_SAFE.contentWidth; // 900px (90px left & right safe margin)
  const cardHeight = 720;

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
        opacity={0.85}
        columns={4}
        horizontalOffsets={[0, 290, 620, 960, 1158]}
        safeBox={{
          left: COVER_SAFE.marginX,
          top: COVER_SAFE.marginY,
          contentWidth: COVER_SAFE.contentWidth,
          contentHeight: COVER_SAFE.height - COVER_SAFE.marginY * 2,
        }}
      />

      {/* Main Editorial Column */}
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
        {/* Top Metadata Bar */}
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
              marginBottom: 28,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  backgroundColor: COLORS.ink,
                }}
              />
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 500,
                  letterSpacing: "0.18em",
                  color: COLORS.muted,
                }}
              >
                001 / 2026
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
              BEFORE · AFTER
            </span>
          </div>

          {/* Editorial Cover Title */}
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
                fontSize: 52,
                fontWeight: 600,
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                color: COLORS.ink,
              }}
            >
              Layout Redesign
              <br />
              <span style={{ color: COLORS.muted, fontWeight: 500 }}>
                Grid, Type &amp; Space.
              </span>
            </div>

            <MonogramXD size={58} />
          </div>
        </div>

        {/* Centerpiece: Clean AFTER Card */}
        <div
          style={{
            position: "relative",
            border: `1px solid ${COLORS.border}`,
            padding: 18,
            backgroundColor: COLORS.surfaceSubtle,
          }}
        >
          <EventCard
            pGrid={1}
            pType={1}
            pSpace={1}
            width={cardWidth - 38}
            height={cardHeight}
          />
        </div>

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
              01 / EVENT CARD
            </span>
          </div>
        </div>
      </div>

      {/* Subtle static matte grain */}
      <MicroGrainOverlay opacity={0.02} />
    </AbsoluteFill>
  );
};
