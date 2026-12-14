import React from "react";
import { AbsoluteFill } from "remotion";
import { COVER_SAFE } from "./theme";
import { LIGHT_EDITORIAL, LightPaperGrainOverlay } from "./components";
import { Reel04Cover4x5 } from "./Reel04Cover4x5";

const FRAME_HEIGHT = 1920;
const PAD_Y = (FRAME_HEIGHT - COVER_SAFE.height) / 2; // 285px top & 285px bottom
const COVER_MARGIN_Y = 80;
const GRID_TOP_JOIN = PAD_Y + COVER_MARGIN_Y; // 365px
const GRID_BOTTOM_JOIN = PAD_Y + COVER_SAFE.height - COVER_MARGIN_Y; // 1555px

/**
 * 1080x1920 (9:16) Instagram Reels Custom Cover wrapper for Reel 04:
 * Centers the unmodified 1080x1350 Reel04Cover4x5 with 285px top & bottom #F4F4F2 padding
 * and seamless 1px vertical editorial hairlines + paper grain continuations.
 */
export const Reel04Cover9x16: React.FC = () => {
  const columns = 4;
  const colWidth = COVER_SAFE.contentWidth / columns; // 225px
  const verticalLines = Array.from({ length: columns + 1 }, (_, i) =>
    Math.round(COVER_SAFE.marginX + i * colWidth)
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: LIGHT_EDITORIAL.canvas,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Centered unmodified 1080x1350 Reel04Cover4x5 (y = 285..1635) */}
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
        <Reel04Cover4x5 noiseId="cover04-9x16-mid-grain" />
      </div>

      {/* Seamless 1px vertical editorial grid continuations across top & bottom padding */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.72,
          zIndex: 10,
        }}
      >
        {verticalLines.map((x) => (
          <React.Fragment key={`r4-ext-${x}`}>
            <div
              style={{
                position: "absolute",
                left: x,
                top: 0,
                width: 1,
                height: GRID_TOP_JOIN,
                backgroundColor: LIGHT_EDITORIAL.gridLine,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: x,
                top: GRID_BOTTOM_JOIN,
                width: 1,
                height: FRAME_HEIGHT - GRID_BOTTOM_JOIN,
                backgroundColor: LIGHT_EDITORIAL.gridLine,
              }}
            />
          </React.Fragment>
        ))}
      </div>

      {/* Matching ultra-fine paper grain on top & bottom 285px padding strips */}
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
        <LightPaperGrainOverlay noiseId="cover04-9x16-top-grain" opacity={0.02} />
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
        <LightPaperGrainOverlay noiseId="cover04-9x16-bot-grain" opacity={0.02} />
      </div>
    </AbsoluteFill>
  );
};
