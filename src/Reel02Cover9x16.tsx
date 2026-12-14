import React from "react";
import { AbsoluteFill } from "remotion";
import { COVER_SAFE, WARM_PAPER } from "./theme";
import { WarmPaperBackground } from "./components";
import { Reel02Cover4x5 } from "./Reel02Cover4x5";

const FRAME_HEIGHT = 1920;
const PAD_Y = (FRAME_HEIGHT - COVER_SAFE.height) / 2; // 285px top & 285px bottom

/**
 * 1080x1920 (9:16) Instagram Reels Custom Cover wrapper for Reel 02:
 * Centers the unmodified 1080x1350 Reel02Cover4x5 with 285px top & 285px bottom
 * Warm Paper (#EFECE6) padding + seamless vertical center paper fold & grain
 * so IG profile grid never zoom-crops left/right margins.
 */
export const Reel02Cover9x16: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: WARM_PAPER.canvas,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top 285px Seamless Warm Paper Strip + Continuous Vertical Fold */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: COVER_SAFE.width,
          height: PAD_Y,
          overflow: "hidden",
        }}
      >
        <WarmPaperBackground
          noiseId="cover02-9x16-top-grain"
          grainOpacity={0.026}
          showHorizontalFold={false}
          showVerticalFold
        />
      </div>

      {/* Centered unmodified 1080x1350 Reel02Cover4x5 (y = 285..1635; horizontal fold lands at exact y=960) */}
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
        <Reel02Cover4x5 noiseId="cover02-9x16-mid-grain" />
      </div>

      {/* Bottom 285px Seamless Warm Paper Strip + Continuous Vertical Fold */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: COVER_SAFE.width,
          height: PAD_Y,
          overflow: "hidden",
        }}
      >
        <WarmPaperBackground
          noiseId="cover02-9x16-bot-grain"
          grainOpacity={0.026}
          showHorizontalFold={false}
          showVerticalFold
        />
      </div>
    </AbsoluteFill>
  );
};
