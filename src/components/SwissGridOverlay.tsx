import React from "react";
import { COLORS, REEL_SAFE } from "../theme";
import { FONTS } from "../fonts";

type Props = {
  readonly opacity: number;
  readonly drawProgress: number;
  readonly showLabels?: boolean;
  readonly highlightLeftRail?: number;
};

export const SwissGridOverlay: React.FC<Props> = ({
  opacity,
  drawProgress,
  showLabels = true,
  highlightLeftRail = 0,
}) => {
  if (opacity <= 0.001) return null;

  const colCount = 4;
  const colWidth = REEL_SAFE.contentWidth / colCount;
  const verticalLines = Array.from({ length: colCount + 1 }, (_, i) =>
    Math.round(REEL_SAFE.left + i * colWidth)
  );
  const horizontalLines = [
    REEL_SAFE.top,
    REEL_SAFE.top + 220,
    REEL_SAFE.top + 610,
    REEL_SAFE.top + 1010,
    REEL_SAFE.height - REEL_SAFE.bottom,
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      {/* Vertical Swiss Grid Columns */}
      {verticalLines.map((x, idx) => {
        const isLeftRail = idx === 0;
        const lineHeight = REEL_SAFE.contentHeight * drawProgress;
        return (
          <div
            key={`v-${x}`}
            style={{
              position: "absolute",
              left: x,
              top: REEL_SAFE.top,
              width: 1,
              height: lineHeight,
              backgroundColor:
                isLeftRail && highlightLeftRail > 0
                  ? `rgba(244, 244, 242, ${0.08 + highlightLeftRail * 0.24})`
                  : COLORS.gridLine,
            }}
          />
        );
      })}

      {/* Horizontal Editorial Guides */}
      {horizontalLines.map((y) => (
        <div
          key={`h-${y}`}
          style={{
            position: "absolute",
            left: REEL_SAFE.left,
            top: y,
            width: REEL_SAFE.contentWidth * drawProgress,
            height: 1,
            backgroundColor: COLORS.gridLine,
          }}
        />
      ))}

      {/* Subtle Column Index Markers inside safe zone */}
      {showLabels &&
        Array.from({ length: colCount }, (_, i) => {
          const x = REEL_SAFE.left + i * colWidth + 10;
          return (
            <div
              key={`lbl-${i}`}
              style={{
                position: "absolute",
                left: x,
                top: REEL_SAFE.height - REEL_SAFE.bottom - 26,
                fontFamily: FONTS.mono,
                fontSize: 13,
                letterSpacing: "0.14em",
                color: COLORS.dim,
                opacity: drawProgress,
              }}
            >
              {`C0${i + 1}`}
            </div>
          );
        })}
    </div>
  );
};
