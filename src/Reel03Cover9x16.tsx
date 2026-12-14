import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, COVER_SAFE } from "./theme";
import { DarkMatteGrainOverlay } from "./components";
import { Reel03Cover4x5 } from "./Reel03Cover4x5";

const FRAME_HEIGHT = 1920;
const PAD_Y = (FRAME_HEIGHT - COVER_SAFE.height) / 2; // 285px top & 285px bottom
const GRID_TOP_JOIN = PAD_Y + COVER_SAFE.marginY; // 285 + 96 = 381px
const GRID_BOTTOM_JOIN = PAD_Y + COVER_SAFE.height - COVER_SAFE.marginY; // 285 + 1254 = 1539px

/**
 * 1080x1920 (9:16) Instagram Reels Custom Cover wrapper for Reel 03:
 * Centers the unmodified 1080x1350 Reel03Cover4x5 with 285px top & bottom #0E0E10 padding
 * and seamless 1px vertical Geist grid + matte grain continuations.
 */
export const Reel03Cover9x16: React.FC = () => {
  const columns = 4;
  const colWidth = COVER_SAFE.contentWidth / columns; // 225px
  const verticalLines = Array.from({ length: columns + 1 }, (_, i) =>
    Math.round(COVER_SAFE.marginX + i * colWidth)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.canvas,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Centered unmodified 1080x1350 Reel03Cover4x5 (y = 285..1635) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: PAD_Y,
          width: COVER_SAFE.width,
          height: COVER_SAFE.height,
          overflow: "hidden",
        }}
      >
        <Reel03Cover4x5 noiseId="cover03-9x16-mid-grain" />
      </div>

      {/* Seamless 1px vertical Geist grid continuations across top & bottom padding */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.75,
          zIndex: 10,
        }}
      >
        {verticalLines.map((x) => (
          <React.Fragment key={`r3-ext-${x}`}>
            <div
              style={{
                position: "absolute",
                left: x,
                top: 0,
                width: 1,
                height: GRID_TOP_JOIN,
                backgroundColor: COLORS.gridLine,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: x,
                top: GRID_BOTTOM_JOIN,
                width: 1,
                height: FRAME_HEIGHT - GRID_BOTTOM_JOIN,
                backgroundColor: COLORS.gridLine,
              }}
            />
          </React.Fragment>
        ))}
      </div>

      {/* Matching matte fractalNoise grain on top & bottom 285px padding strips */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: COVER_SAFE.width,
          height: PAD_Y,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <DarkMatteGrainOverlay noiseId="cover03-9x16-top-grain" opacity={0.022} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: COVER_SAFE.width,
          height: PAD_Y,
          pointerEvents: "none",
          zIndex: 20,
        }}
      >
        <DarkMatteGrainOverlay noiseId="cover03-9x16-bot-grain" opacity={0.022} />
      </div>
    </AbsoluteFill>
  );
};
