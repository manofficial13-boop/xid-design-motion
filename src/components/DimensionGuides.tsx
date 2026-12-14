import React from "react";
import { COLORS, REEL_SAFE } from "../theme";
import { FONTS } from "../fonts";
import { DrawLine } from "./DrawLine";

type Props = {
  readonly opacity: number;
  readonly drawProgress: number;
  readonly cardTop: number;
  readonly cardHeight: number;
};

/**
 * Minimal architectural 48px breathing-room measurement guide using procedural
 * SVG strokeDashoffset (<DrawLine>). Appears briefly during Step 03 then fades
 * completely out so the finished matte card stays pristine.
 */
export const DimensionGuides: React.FC<Props> = ({
  opacity,
  drawProgress,
  cardTop,
  cardHeight,
}) => {
  if (opacity <= 0.001) return null;

  const p = Math.max(0, Math.min(1, drawProgress));
  const tickColor = "rgba(244, 244, 242, 0.48)";
  const guideStroke = "rgba(244, 244, 242, 0.16)";
  const cardLeft = REEL_SAFE.left; // 90px
  const cardRight = cardLeft + REEL_SAFE.contentWidth; // 940px
  const cardBottom = cardTop + cardHeight;
  const pad = 48;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        willChange: "opacity",
        zIndex: 15,
      }}
    >
      {/* Procedural SVG strokeDashoffset 48px inner breathing-room lines & bracket */}
      <svg
        width={REEL_SAFE.width}
        height={REEL_SAFE.height}
        style={{ position: "absolute", inset: 0 }}
      >
        <DrawLine
          x1={cardLeft + pad}
          y1={cardTop}
          x2={cardLeft + pad}
          y2={cardBottom}
          progress={p}
          color={guideStroke}
          strokeWidth={1}
          dashed
        />
        <DrawLine
          x1={cardRight - pad}
          y1={cardTop}
          x2={cardRight - pad}
          y2={cardBottom}
          progress={p}
          color={guideStroke}
          strokeWidth={1}
          dashed
        />
        <DrawLine
          x1={cardLeft}
          y1={cardTop + pad}
          x2={cardRight}
          y2={cardTop + pad}
          progress={p}
          color={guideStroke}
          strokeWidth={1}
          dashed
        />
        <DrawLine
          x1={cardLeft}
          y1={cardBottom - pad}
          x2={cardRight}
          y2={cardBottom - pad}
          progress={p}
          color={guideStroke}
          strokeWidth={1}
          dashed
        />

        {/* Crisp 48px vertical bracket inside top-right corner */}
        <DrawLine
          x1={cardRight - 96}
          y1={cardTop + 1}
          x2={cardRight - 96}
          y2={cardTop + pad - 1}
          progress={p}
          color={tickColor}
          strokeWidth={1.25}
          tickEnds
          tickSize={6}
        />

        {/* Crisp 48px horizontal bracket inside top-left corner */}
        <DrawLine
          x1={cardLeft + 1}
          y1={cardTop + 24}
          x2={cardLeft + pad - 1}
          y2={cardTop + 24}
          progress={p}
          color={tickColor}
          strokeWidth={1.25}
          tickEnds
          tickSize={6}
        />
      </svg>

      {/* Single quiet 48px mono callout beside top-right bracket */}
      <div
        style={{
          position: "absolute",
          left: cardRight - 84,
          top: cardTop + 14,
          fontFamily: FONTS.mono,
          fontSize: 13,
          letterSpacing: "0.1em",
          color: COLORS.ink,
          backgroundColor: COLORS.cardMatte,
          padding: "2px 6px",
          opacity: p,
        }}
      >
        48px
      </div>
    </div>
  );
};
